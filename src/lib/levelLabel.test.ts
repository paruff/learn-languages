import { describe, it, expect } from 'vitest';
import { levelLabel } from './levelLabel';

describe('levelLabel (spec J4)', () => {
  it('shows A1 to B1 as CEFR levels', () => {
    for (const level of ['A1', 'A2', 'B1']) expect(levelLabel('en-GB', level)).toBe(level);
  });

  it('shows B2 to C2 as topics, because the vocabulary does not support a level claim', () => {
    expect(['B2', 'C1', 'C2'].map((l) => levelLabel('en-GB', l))).toEqual([
      'B2 topics',
      'C1 topics',
      'C2 topics',
    ]);
  });

  it("uses the learner's own language, falling back to English", () => {
    expect(levelLabel('pt-PT', 'C1')).toBe('Temas C1');
    expect(levelLabel('it-IT', 'C1')).toBe('C1 topics');
  });
});
