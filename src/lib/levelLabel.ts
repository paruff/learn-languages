import { format, getString } from './strings';

/**
 * Levels shown as topics, not as levels reached (spec J4, #267): about 800
 * words per language does not support a claim of B2 or above.
 */
const TOPIC_LEVELS = new Set(['B2', 'C1', 'C2']);

/** The text a learner sees for a CEFR level. Stored data keeps the plain code. */
export function levelLabel(sourceLang: string, level: string): string {
  return TOPIC_LEVELS.has(level) ? format(getString(sourceLang, 'levelTopics'), { level }) : level;
}
