// ── 50 day-mapped motivational quotes ───────────────────────
// Each quote is intentionally matched to where you are in the journey.

export const DAY_QUOTES: Record<number, string> = {
  1:  "Just did it.",
  2:  "One down, more to conquer.",
  3:  "Done beats perfect.",
  4:  "You showed up. That's half the battle.",
  5:  "Momentum built.",
  6:  "Small wins stack.",
  7:  "Proof you can.",
  8:  "Action over intention.",
  9:  "You didn't quit.",
  10: "That's what discipline looks like.",
  11: "Progress, not perfection.",
  12: "Another brick laid.",
  13: "Future you says thanks.",
  14: "Consistency is the skill.",
  15: "You earned this.",
  16: "One step closer.",
  17: "The work speaks.",
  18: "Execution is everything.",
  19: "Keep the streak alive.",
  20: "No excuses needed.",
  21: "Built, not born.",
  22: "Compound that.",
  23: "You did the hard part.",
  24: "Finished > Perfect.",
  25: "That's how habits form.",
  26: "One rep closer.",
  27: "Check. Next.",
  28: "Discipline delivered.",
  29: "You made it happen.",
  30: "Output over overthinking.",
  31: "Task owned.",
  32: "That's the version of you winning.",
  33: "No one can take that back.",
  34: "It counts.",
  35: "Effort logged.",
  36: "Less talk, more done.",
  37: "You chose to.",
  38: "Another day, another W.",
  39: "Consistency compounds.",
  40: "Ship it.",
  41: "Didn't wait. Did it.",
  42: "The gap closes.",
  43: "You're building something real.",
  44: "Done is a decision.",
  45: "That's grit.",
  46: "Reps make champions.",
  47: "Winners finish.",
  48: "Forward only.",
  49: "Now do it again.",
  50: "You're the proof.",
}

/**
 * Returns the quote for a given day number.
 * Falls back to a safe default if day is out of range.
 */
export function getQuoteForDay(dayNumber: number): string {
  return DAY_QUOTES[dayNumber] ?? "Keep going."
}
