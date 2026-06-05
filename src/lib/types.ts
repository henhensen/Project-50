// ── Habit keys ────────────────────────────────────────────────
export const HABIT_KEYS = [
  'wake_up',
  'morning_routine',
  'exercise',
  'reading',
  'skill_learning',
  'healthy_diet',
  'journal',
] as const

export type HabitKey = (typeof HABIT_KEYS)[number]

export const HABIT_LABELS: Record<HabitKey, string> = {
  wake_up:         'Wake up before 8:00 AM',
  morning_routine: '1-hour morning routine (no distractions)',
  exercise:        'Exercise for 1 hour',
  reading:         'Read 10 pages of non-fiction',
  skill_learning:  '1 hour learning / new skill',
  healthy_diet:    'Healthy diet (no junk, no sugary drinks)',
  journal:         'Journal entry written',
}

export type HabitsMap = Partial<Record<HabitKey, boolean>>

// ── Database row types ────────────────────────────────────────
export interface ChallengeDay {
  id: string
  user_id: string
  day_number: number
  date: string
  habits: HabitsMap
  journal_note: string | null
  energy_rating: number | null
  created_at: string
  updated_at: string
}

export interface Milestone {
  id: string
  user_id: string
  day_number: number
  title: string
  description: string | null
  created_at: string
}

// ── Challenge phases ──────────────────────────────────────────
export interface Phase {
  label: string
  startDay: number
  endDay: number
  description: string
  icon: string
}

export const PHASES: Phase[] = [
  {
    label: 'Brainstorming',
    startDay: 1,
    endDay: 10,
    description: 'Explore the idea, build momentum',
    icon: '💡',
  },
  {
    label: 'Writing Plans',
    startDay: 11,
    endDay: 20,
    description: 'Structure your approach, set goals',
    icon: '📋',
  },
  {
    label: 'Building',
    startDay: 21,
    endDay: 35,
    description: 'Execute daily with focus',
    icon: '🔨',
  },
  {
    label: 'Reviewing',
    startDay: 36,
    endDay: 45,
    description: 'Reflect, adjust, refine',
    icon: '🔍',
  },
  {
    label: 'Finishing',
    startDay: 46,
    endDay: 50,
    description: 'Ship it — wrap up and celebrate',
    icon: '🚀',
  },
]

export function getCurrentPhase(dayNumber: number): Phase {
  return (
    PHASES.find((p) => dayNumber >= p.startDay && dayNumber <= p.endDay) ??
    PHASES[PHASES.length - 1]
  )
}

export function completionPercent(habits: HabitsMap): number {
  const total = HABIT_KEYS.length
  const done = HABIT_KEYS.filter((k) => habits[k]).length
  return Math.round((done / total) * 100)
}
