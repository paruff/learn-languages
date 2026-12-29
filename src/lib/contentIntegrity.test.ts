import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { pairRealisations } from './pairing';
import {
  checkRealisationReferences,
  checkVocabularyParity,
  checkConcepts,
  checkPairAlignment,
  checkGlossMatchesConcept,
  checkImageCredits,
  checkTranslatedExamples,
  glossOf,
  normaliseGloss,
  type ConceptRef,
} from './contentIntegrity';

describe('checkRealisationReferences', () => {
  it('passes when every realisation references an existing cefr-node', () => {
    const cefrNodeIds = new Set(['A1-GREET-001', 'A1-INTRO-001']);
    const realisations = [
      { file: 'realisations/en-GB/a1-greet-001.yaml', nodeId: 'A1-GREET-001' },
      { file: 'realisations/pt-PT/a1-greet-001.yaml', nodeId: 'A1-GREET-001' },
      { file: 'realisations/en-GB/a1-intro-001.yaml', nodeId: 'A1-INTRO-001' },
    ];

    const result = checkRealisationReferences(cefrNodeIds, realisations);

    expect(result.valid).toBe(true);
    expect(result.missingReferences).toEqual([]);
  });

  it('flags a realisation referencing a nodeId with no cefr-node (spec invariant I1)', () => {
    const cefrNodeIds = new Set(['A1-GREET-001']);
    const realisations = [
      { file: 'realisations/en-GB/a1-greet-001.yaml', nodeId: 'A1-GREET-001' },
      { file: 'realisations/en-GB/a1-typo-999.yaml', nodeId: 'A1-TYPO-999' },
    ];

    const result = checkRealisationReferences(cefrNodeIds, realisations);

    expect(result.valid).toBe(false);
    expect(result.missingReferences).toEqual([
      { file: 'realisations/en-GB/a1-typo-999.yaml', nodeId: 'A1-TYPO-999' },
    ]);
  });

  it('passes trivially with no realisations at all', () => {
    const result = checkRealisationReferences(new Set(['A1-GREET-001']), []);
    expect(result.valid).toBe(true);
  });

  it('reports every offending file, not just the first', () => {
    const cefrNodeIds = new Set<string>();
    const realisations = [
      { file: 'a.yaml', nodeId: 'X-1' },
      { file: 'b.yaml', nodeId: 'X-2' },
    ];

    const result = checkRealisationReferences(cefrNodeIds, realisations);

    expect(result.missingReferences).toHaveLength(2);
  });
});

describe('checkVocabularyParity', () => {
  it('flags a nodeId whose realisations have different vocabulary counts', () => {
    const refs = [
      {
        file: 'en-GB/a1-greet-001.yaml',
        nodeId: 'A1-GREET-001',
        lang: 'en-GB',
        vocabularyCount: 2,
      },
      {
        file: 'de-DE/a1-greet-001.yaml',
        nodeId: 'A1-GREET-001',
        lang: 'de-DE',
        vocabularyCount: 6,
      },
    ];

    const warnings = checkVocabularyParity(refs);

    expect(warnings).toEqual([
      {
        nodeId: 'A1-GREET-001',
        counts: [
          { lang: 'en-GB', file: 'en-GB/a1-greet-001.yaml', count: 2 },
          { lang: 'de-DE', file: 'de-DE/a1-greet-001.yaml', count: 6 },
        ],
      },
    ]);
  });

  it('does not flag a nodeId whose realisations all agree on vocabulary count', () => {
    const refs = [
      { file: 'en-GB/a1-numb-001.yaml', nodeId: 'A1-NUMB-001', lang: 'en-GB', vocabularyCount: 3 },
      { file: 'es-ES/a1-numb-001.yaml', nodeId: 'A1-NUMB-001', lang: 'es-ES', vocabularyCount: 3 },
    ];

    expect(checkVocabularyParity(refs)).toEqual([]);
  });

  it('does not flag a nodeId with only one realisation (nothing to compare against yet)', () => {
    const refs = [
      { file: 'en-GB/a1-food-001.yaml', nodeId: 'A1-FOOD-001', lang: 'en-GB', vocabularyCount: 5 },
    ];

    expect(checkVocabularyParity(refs)).toEqual([]);
  });

  it('returns an empty list for no realisations at all', () => {
    expect(checkVocabularyParity([])).toEqual([]);
  });
});

describe('concept integrity checks', () => {
  it('checkConcepts reports an item with no concept', () => {
    const errors = checkConcepts([
      {
        file: 'realisations/pt-PT/a1-body-001.yaml',
        nodeId: 'A1-BODY-001',
        lang: 'pt-PT',
        items: [
          {
            id: 'pt-PT-A1-BODY-001-004',
            concept: undefined,
            term: 'olho',
            translation: 'eye',
          },
        ],
      },
    ]);

    expect(errors.some((line) => line.includes('realisations/pt-PT/a1-body-001.yaml'))).toBe(true);
    expect(errors.some((line) => line.includes('pt-PT-A1-BODY-001-004'))).toBe(true);
  });

  it('checkConcepts rejects a non-kebab concept', () => {
    const errors = checkConcepts([
      {
        file: 'x.yaml',
        nodeId: 'A1-BODY-001',
        lang: 'pt-PT',
        items: [{ id: 'x', concept: 'Eye', term: 'olho', translation: 'eye' }],
      },
    ]);

    expect(errors.some((line) => line.includes('Eye'))).toBe(true);
  });

  it('checkConcepts reports duplicate concepts in one realisation', () => {
    const errors = checkConcepts([
      {
        file: 'realisations/pt-PT/a1-body-001.yaml',
        nodeId: 'A1-BODY-001',
        lang: 'pt-PT',
        items: [
          { id: 'x-001', concept: 'eye', term: 'olho', translation: 'eye' },
          { id: 'x-002', concept: 'eye', term: 'vista', translation: 'eye' },
        ],
      },
    ]);

    expect(errors.some((line) => line.includes('eye'))).toBe(true);
    expect(errors.some((line) => line.includes('realisations/pt-PT/a1-body-001.yaml'))).toBe(true);
  });

  it('checkPairAlignment flags same-concept items whose glosses differ', () => {
    const errors = checkPairAlignment([
      {
        file: 'realisations/pt-PT/a1-body-001.yaml',
        nodeId: 'A1-BODY-001',
        lang: 'pt-PT',
        items: [{ id: 'pt', concept: 'eye', term: 'olho', translation: 'eye' }],
      },
      {
        file: 'realisations/de-DE/a1-body-001.yaml',
        nodeId: 'A1-BODY-001',
        lang: 'de-DE',
        items: [{ id: 'de', concept: 'eye', term: 'Bauch', translation: 'belly' }],
      },
    ]);

    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain('A1-BODY-001');
    expect(errors[0]).toContain('eye');
    expect(errors[0]).toContain('pt-PT');
    expect(errors[0]).toContain('de-DE');
  });

  it('checkPairAlignment accepts overlapping alternatives', () => {
    const errors = checkPairAlignment([
      {
        file: 'realisations/en-GB/a1-shop-001.yaml',
        nodeId: 'A1-SHOP-001',
        lang: 'en-GB',
        items: [{ id: 'en', concept: 'till', term: 'till', translation: 'caixa' }],
      },
      {
        file: 'realisations/de-DE/a1-shop-001.yaml',
        nodeId: 'A1-SHOP-001',
        lang: 'de-DE',
        items: [{ id: 'de', concept: 'till', term: 'Kasse', translation: 'till / cash register' }],
      },
    ]);

    expect(errors).toEqual([]);
  });

  it('checkPairAlignment uses term as the gloss for en-GB', () => {
    const errors = checkPairAlignment([
      {
        file: 'realisations/en-GB/a1-body-001.yaml',
        nodeId: 'A1-BODY-001',
        lang: 'en-GB',
        items: [{ id: 'en', concept: 'eye', term: 'eye', translation: 'olho' }],
      },
      {
        file: 'realisations/pt-PT/a1-body-001.yaml',
        nodeId: 'A1-BODY-001',
        lang: 'pt-PT',
        items: [{ id: 'pt', concept: 'eye', term: 'olho', translation: 'eye' }],
      },
    ]);

    expect(errors).toEqual([]);
  });

  it('normaliseGloss strips punctuation and infinitive marker', () => {
    expect(normaliseGloss('To pay (for)...')).toEqual(['pay']);
  });

  it('glossOf uses term for en-GB and translation for other languages', () => {
    expect(glossOf('en-GB', { term: 'eye', translation: 'olho' })).toBe('eye');
    expect(glossOf('pt-PT', { term: 'olho', translation: 'eye' })).toBe('eye');
  });
});

describe('checkImageCredits', () => {
  it('passes when every referenced image has a credit row', () => {
    expect(checkImageCredits(['agua.webp', 'pao.webp'], ['agua.webp', 'pao.webp'])).toEqual([]);
  });

  it('flags referenced images with no credit row, once each and sorted', () => {
    expect(checkImageCredits(['casa.webp', 'agua.webp', 'casa.webp'], ['agua.webp'])).toEqual([
      'missing credit row: casa.webp',
    ]);
  });

  it('ignores credit rows that are not referenced', () => {
    expect(checkImageCredits([], ['agua.webp'])).toEqual([]);
  });
});

describe('sense tagging fixture: ser/estar (spec C13)', () => {
  const ref = (lang: string, a: [string, string, string], b: [string, string, string]) => ({
    file: `realisations/${lang}/a1-be-001.yaml`,
    nodeId: 'A1-BE-001',
    lang,
    items: [a, b].map(([id, term, translation], i) => ({
      id,
      concept: i === 0 ? 'be-permanent' : 'be-state',
      term,
      translation,
    })),
  });
  const refs = [
    ref('en-GB', ['en-1', 'to be (permanent)', 'ser'], ['en-2', 'to be (state)', 'estar']),
    ref('es-ES', ['es-1', 'ser', 'to be (permanent)'], ['es-2', 'estar', 'to be (state)']),
  ];

  it('two senses sharing one English gloss are valid when their slugs carry a sense tag', () => {
    expect(checkConcepts(refs)).toEqual([]);
    expect(checkPairAlignment(refs)).toEqual([]);
  });

  it('pairing matches ser to the permanent sense and estar to the state sense', () => {
    const toLike = (r: (typeof refs)[number]) => ({
      nodeId: r.nodeId,
      lang: r.lang,
      vocabulary: r.items.map((i) => ({
        ...i,
        example: '',
        exampleTranslation: '',
      })),
    });
    const paired = pairRealisations(refs.map(toLike), 'en-GB', 'es-ES');
    const byConcept = Object.fromEntries(paired.map((p) => [p.target.term, p.source.term]));
    expect(byConcept).toEqual({ ser: 'to be (permanent)', estar: 'to be (state)' });
  });
});

describe('gloss matches concept (spec C3, C9; #309)', () => {
  const ref = (lang: string, items: [string, string, string, string][]): ConceptRef => ({
    file: `realisations/${lang}/a1-sorry-001.yaml`,
    nodeId: 'A1-SORRY-001',
    lang,
    items: items.map(([id, concept, term, translation]) => ({ id, concept, term, translation })),
  });
  const english = ref('en-GB', [
    ['en-1', 'sorry', 'Sorry', 'Perdón'],
    ['en-2', 'excuse-me', 'Excuse me', 'Con permiso'],
  ]);

  it('passes when every gloss is the en-GB term for its concept', () => {
    const spanish = ref('es-ES', [
      ['es-1', 'sorry', 'Perdón', 'Sorry'],
      ['es-2', 'excuse-me', 'Con permiso', 'Excuse me'],
    ]);
    expect(checkGlossMatchesConcept([english, spanish], new Set())).toEqual([]);
  });

  // The #155 failure: concepts re-keyed by position. The gloss shares one alternative with the
  // wrong concept, so checkPairAlignment lets it through.
  it('fails when a concept is shifted to its neighbour, even if one alternative overlaps', () => {
    const shifted = ref('es-ES', [['es-1', 'excuse-me', 'Perdón', 'Sorry / Excuse me']]);
    expect(checkPairAlignment([english, shifted])).toEqual([]);

    const errors = checkGlossMatchesConcept([english, shifted], new Set());
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain('es-1');
    expect(errors[0]).toContain('excuse-me');
  });

  it('fails on a new "old / new" gloss, and passes once its ID is an exception', () => {
    const refs = [english, ref('es-ES', [['es-1', 'sorry', 'Perdón', 'Sorry / Pardon']])];
    expect(checkGlossMatchesConcept(refs, new Set())).toHaveLength(1);
    expect(checkGlossMatchesConcept(refs, new Set(['es-1']))).toEqual([]);
  });

  it('fails on an exception that is no longer needed, so the list only shrinks', () => {
    const refs = [english, ref('es-ES', [['es-1', 'sorry', 'Perdón', 'Sorry']])];
    expect(checkGlossMatchesConcept(refs, new Set(['es-1', 'gone']))).toEqual([
      expect.stringContaining('es-1'),
      expect.stringContaining('gone'),
    ]);
  });

  it('skips a concept that en-GB does not have in that node', () => {
    const refs = [english, ref('es-ES', [['es-3', 'pardon', 'Disculpe', 'Pardon']])];
    expect(checkGlossMatchesConcept(refs, new Set())).toEqual([]);
  });

  describe('current content', () => {
    const contentDir = join(import.meta.dirname, '../content');
    const realisationsDir = join(contentDir, 'realisations');
    const refs = readdirSync(realisationsDir, { recursive: true, encoding: 'utf-8' })
      .filter((file) => file.endsWith('.yaml'))
      .map((file) => {
        const data = parse(readFileSync(join(realisationsDir, file), 'utf-8')) as {
          nodeId: string;
          lang: string;
          vocabulary?: ConceptRef['items'];
        };
        return { file, nodeId: data.nodeId, lang: data.lang, items: data.vocabulary ?? [] };
      });
    const exceptions = readFileSync(join(contentDir, 'gloss-exceptions.txt'), 'utf-8')
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#'));

    it('has no gloss that differs from its en-GB term outside the exception list', () => {
      expect(refs.length).toBeGreaterThan(100);
      expect(checkGlossMatchesConcept(refs, new Set(exceptions))).toEqual([]);
    });

    // Lower this number when an exception is removed. Never raise it.
    it('has no more than the 17 exceptions counted on 2026-12-25', () => {
      expect(exceptions.length).toBeLessThanOrEqual(17);
    });
  });
});

describe('checkTranslatedExamples (#330)', () => {
  const ref = (lang: string, example: string, nodeId = 'B1-TEST-001') => ({
    file: `realisations/${lang}/b1-test-001.yaml`,
    nodeId,
    lang,
    items: [{ id: `${lang}-B1-TEST-001-001`, example }],
  });

  it('passes when the example is in the item’s own language', () => {
    const refs = [ref('en-GB', 'I took notes.'), ref('it-IT', 'Ho preso appunti.')];
    expect(checkTranslatedExamples(refs)).toEqual([]);
  });

  it('flags a non-English example identical to an en-GB one in the same node', () => {
    const refs = [ref('en-GB', 'I took notes.'), ref('it-IT', 'I took notes. ')];
    expect(checkTranslatedExamples(refs)).toEqual([
      'it-IT-B1-TEST-001-001: example is the en-GB sentence, not it-IT (realisations/it-IT/b1-test-001.yaml)',
    ]);
  });

  it('ignores en-GB sentences from other nodes', () => {
    const refs = [ref('en-GB', 'Taxi!', 'A1-OTHER-001'), ref('it-IT', 'Taxi!')];
    expect(checkTranslatedExamples(refs)).toEqual([]);
  });
});
