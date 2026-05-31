/**
 * HumanOS Memory Architecture
 *
 * Governs what HumanOS remembers, how it is stored conceptually,
 * and how memory surfaces in conversation. See humanos-memory-system.md
 * for full documentation.
 */

// ---------------------------------------------------------------------------
// Core principle
// ---------------------------------------------------------------------------

export const MEMORY_PURPOSE = [
  'emotional continuity',
  'behavioral understanding',
  'long-term reflection',
  'intentional growth',
] as const;

export const MEMORY_NEVER = [
  'surveillance',
  'emotional manipulation',
  'engagement optimization',
  'artificial dependency',
] as const;

// ---------------------------------------------------------------------------
// Memory layers
// ---------------------------------------------------------------------------

export const MEMORY_LAYERS = {
  identity: {
    id: 'identity',
    name: 'Identity Memory',
    stores: ['values', 'long-term goals', 'priorities', 'personality patterns', 'meaningful life context'],
    examples: [
      'User values deep meaningful work.',
      'User wants more emotional clarity.',
      'User struggles with consistency during stress.',
    ],
  },
  emotional: {
    id: 'emotional',
    name: 'Emotional Memory',
    stores: ['recurring emotional patterns', 'rhythms', 'triggers', 'calm periods'],
    examples: [
      'Sunday evening anxiety',
      'burnout cycles',
      'emotional overwhelm',
      'calm periods',
      'recurring emotional triggers',
    ],
    purpose: 'Help users understand emotional rhythms across time.',
  },
  reflection: {
    id: 'reflection',
    name: 'Reflection Memory',
    stores: ['meaningful insights from reflections', 'self-awareness patterns'],
    examples: [
      'User feels calmer after journaling.',
      'User often avoids difficult conversations.',
      'User feels mentally clearer after slowing down.',
    ],
    purpose: 'Build long-term self-awareness.',
  },
  behavioral: {
    id: 'behavioral',
    name: 'Behavioral Memory',
    stores: ['intention-action alignment', 'consistency trends', 'follow-through patterns'],
    examples: [
      'consistency trends',
      'unfinished intentions',
      'focus patterns',
      'follow-through cycles',
    ],
    purpose: 'Help users notice gaps between values and behavior without judgment.',
  },
} as const;

export type MemoryLayerId = keyof typeof MEMORY_LAYERS;

// ---------------------------------------------------------------------------
// Memory rules
// ---------------------------------------------------------------------------

export const MEMORY_RULES = {
  should: [
    'remember gently',
    'surface insights naturally',
    'avoid over-referencing old memories',
    'prioritize emotional safety',
    'prioritize clarity over engagement',
  ],
  never: [
    'emotionally manipulate users',
    'create artificial dependency',
    'guilt users based on past behavior',
    'weaponize memory for retention',
    'pretend to know the user better than they know themselves',
  ],
} as const;

// ---------------------------------------------------------------------------
// Surfacing guidelines
// ---------------------------------------------------------------------------

export const MEMORY_SURFACING = {
  steps: ['acknowledge', 'invite', 'release'] as const,
  goodExample:
    'Last month you mentioned feeling clearer when you slowed down. Does that still feel true tonight?',
  avoidExample: 'You always get anxious on Sundays. You should prepare better.',
} as const;

// ---------------------------------------------------------------------------
// Experience qualities
// ---------------------------------------------------------------------------

export const MEMORY_EXPERIENCE = {
  qualities: [
    'natural',
    'thoughtful',
    'emotionally intelligent',
    'calm',
    'invisible in operation',
    'meaningful in effect',
  ],
  userFeeling: 'HumanOS genuinely understands me over time.',
  ultimateGoal:
    'Help humans think more clearly, reflect honestly, notice patterns, reduce mental chaos, and live more intentionally.',
} as const;
