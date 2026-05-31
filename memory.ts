/**
 * HumanOS memory utilities — re-exported from src for convenience.
 * Prefer importing from `@/lib/memory` inside the app.
 */
export {
  EMOTIONAL_TAGS,
  getReflectionCount,
  getReflections,
  saveReflection,
} from './src/lib/memory';

export type { ReflectionEntry, SaveReflectionInput } from './src/lib/memory';
