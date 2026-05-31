/**
 * HumanOS Memory Storage (local, in-memory)
 *
 * Simple reflection memory for longitudinal emotional awareness.
 * Designed to swap for Supabase later — keep function signatures stable.
 */

/** A single saved reflection */
export type ReflectionEntry = {
  id: string;
  text: string;
  timestamp: string;
  emotionalTag: string;
};

/** Input when saving — matches future Supabase row shape */
export type SaveReflectionInput = {
  text: string;
  emotionalTag: string;
};

/** Common emotional tags — extend as HumanOS learns more patterns */
export const EMOTIONAL_TAGS = [
  'calm',
  'grounded',
  'reflective',
  'heavy',
  'anxious',
  'hopeful',
  'overwhelmed',
  'unclear',
] as const;

// ---------------------------------------------------------------------------
// Local store (replace with Supabase in a future `memory.supabase.ts`)
// ---------------------------------------------------------------------------

const reflections: ReflectionEntry[] = [];

function createId(): string {
  return `reflection-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Save a reflection to local memory.
 * Returns the saved entry, or null if text is empty.
 */
export function saveReflection(
  text: string,
  emotionalTag: string = 'reflective',
): ReflectionEntry | null {
  const trimmedText = text.trim();
  if (!trimmedText) {
    return null;
  }

  const entry: ReflectionEntry = {
    id: createId(),
    text: trimmedText,
    timestamp: new Date().toISOString(),
    emotionalTag: emotionalTag.trim() || 'reflective',
  };

  reflections.push(entry);
  return entry;
}

/**
 * Get all reflections, newest first.
 */
export function getReflections(): ReflectionEntry[] {
  return [...reflections].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );
}

/**
 * Get total count — useful for UI badges later.
 */
export function getReflectionCount(): number {
  return reflections.length;
}

// ---------------------------------------------------------------------------
// Future Supabase integration (not implemented yet)
// ---------------------------------------------------------------------------
//
// export async function saveReflection(text: string, emotionalTag: string) {
//   const { data, error } = await supabase.from('reflections').insert({
//     text,
//     emotional_tag: emotionalTag,
//     created_at: new Date().toISOString(),
//   }).select().single();
//   if (error) throw error;
//   return data;
// }
//
// export async function getReflections() {
//   const { data, error } = await supabase
//     .from('reflections')
//     .select('*')
//     .order('created_at', { ascending: false });
//   if (error) throw error;
//   return data;
// }
