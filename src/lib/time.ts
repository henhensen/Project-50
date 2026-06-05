// ── MYT (Malaysia/Singapore, UTC+8) time utilities ──────────
// Timezone-proof: uses the IANA zone via Intl, so it returns the
// correct MYT wall-clock regardless of the device's local timezone.

const MYT_TZ = 'Asia/Kuala_Lumpur'
const DAY_MS = 24 * 60 * 60 * 1000
const CHECK_IN_OPEN_HOUR = 5 // check-in unlocks at 5:00am MYT

interface MYTParts {
  year: string
  month: string
  day: string
  hour: number
  minute: number
  second: number
  weekday: string
}

/** Break a Date down into MYT wall-clock parts. */
function mytParts(d: Date = new Date()): MYTParts {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: MYT_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    weekday: 'short',
  })
  const parts = fmt.formatToParts(d)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  // Some engines emit "24" for midnight — normalise to 0.
  let hour = parseInt(get('hour'), 10)
  if (hour === 24) hour = 0
  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour,
    minute: parseInt(get('minute'), 10),
    second: parseInt(get('second'), 10),
    weekday: get('weekday'),
  }
}

/** Today's date string in MYT as "YYYY-MM-DD". */
export function getMYTDateString(d: Date = new Date()): string {
  const p = mytParts(d)
  return `${p.year}-${p.month}-${p.day}`
}

/** Current hour in MYT (0–23). */
export function getMYTHour(): number {
  return mytParts().hour
}

/** True if today is Sunday in MYT. */
export function isSundayMYT(): boolean {
  return mytParts().weekday === 'Sun'
}

/** True if it's currently at/after 5:00am MYT (check-in window open). */
export function isCheckInOpen(): boolean {
  return getMYTHour() >= CHECK_IN_OPEN_HOUR
}

/** Seconds until 5:00am MYT. Returns 0 if already past 5am. */
export function secondsUntilCheckInOpen(): number {
  const p = mytParts()
  if (p.hour >= CHECK_IN_OPEN_HOUR) return 0
  const elapsed = p.hour * 3600 + p.minute * 60 + p.second
  return Math.max(0, CHECK_IN_OPEN_HOUR * 3600 - elapsed)
}

/** Whole days from date string `a` to `b` (b − a). Both "YYYY-MM-DD". */
export function daysBetween(a: string, b: string): number {
  const da = Date.parse(`${a}T00:00:00Z`)
  const db = Date.parse(`${b}T00:00:00Z`)
  if (Number.isNaN(da) || Number.isNaN(db)) return 0
  return Math.round((db - da) / DAY_MS)
}

/** Add `n` days to a "YYYY-MM-DD" string, returning a new "YYYY-MM-DD". */
export function addDaysToDateString(s: string, n: number): string {
  const t = Date.parse(`${s}T00:00:00Z`)
  if (Number.isNaN(t)) return s
  return new Date(t + n * DAY_MS).toISOString().slice(0, 10)
}

/** Yesterday's MYT date string. */
export function getMYTYesterdayString(): string {
  return addDaysToDateString(getMYTDateString(), -1)
}

/** Format seconds as "Xh Ym Zs". */
export function formatCountdown(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  if (h > 0) return `${h}h ${m}m ${s}s`
  if (m > 0) return `${m}m ${s}s`
  return `${s}s`
}
