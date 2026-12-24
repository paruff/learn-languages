import { describe, it, expect } from 'vitest';
import { exampleWithTranslation } from './pairing';

// Real shape of the content: each side's sentence was written separately, so the
// two `example`s are not translations of each other.
const en = {
  example: 'I eat bread for breakfast.',
  exampleTranslation: 'Ich esse Brot zum Frühstück.',
};
const pt = {
  example: 'Quero pão com manteiga.',
  exampleTranslation: 'I want bread with butter.',
};
const fr = {
  example: 'Le pain est chaud.',
  exampleTranslation: 'The bread is warm.',
};

describe('exampleWithTranslation', () => {
  it('forward from en-GB: the target sentence with its own translation', () => {
    expect(exampleWithTranslation({ source: en, target: pt }, 'forward', 'en-GB', 'pt-PT')).toEqual(
      { example: 'Quero pão com manteiga.', translation: 'I want bread with butter.' }
    );
  });

  it('reverse from en-GB: the same sentence pair, answer language first', () => {
    expect(exampleWithTranslation({ source: en, target: pt }, 'reverse', 'en-GB', 'pt-PT')).toEqual(
      { example: 'I want bread with butter.', translation: 'Quero pão com manteiga.' }
    );
  });

  it('forward to en-GB: the learner reads their own language as the translation', () => {
    expect(exampleWithTranslation({ source: pt, target: en }, 'forward', 'pt-PT', 'en-GB')).toEqual(
      { example: 'I want bread with butter.', translation: 'Quero pão com manteiga.' }
    );
  });

  it('reverse to en-GB: the source sentence with its own translation', () => {
    expect(exampleWithTranslation({ source: pt, target: en }, 'reverse', 'pt-PT', 'en-GB')).toEqual(
      { example: 'Quero pão com manteiga.', translation: 'I want bread with butter.' }
    );
  });

  it('without en-GB: uses the other side when both sentences share a gloss', () => {
    const frSame = {
      example: 'Je veux du pain beurré.',
      exampleTranslation: pt.exampleTranslation,
    };
    expect(
      exampleWithTranslation({ source: pt, target: frSame }, 'forward', 'pt-PT', 'fr-FR')
    ).toEqual({ example: 'Je veux du pain beurré.', translation: 'Quero pão com manteiga.' });
  });

  it('without en-GB: falls back to the gloss rather than an unrelated sentence', () => {
    expect(exampleWithTranslation({ source: pt, target: fr }, 'forward', 'pt-PT', 'fr-FR')).toEqual(
      { example: 'Le pain est chaud.', translation: 'The bread is warm.' }
    );
  });
});
