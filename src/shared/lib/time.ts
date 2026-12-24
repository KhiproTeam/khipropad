const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']

/** Render a number with Bengali numerals (e.g. 124 → ১২৪). */
export function toBengaliNumber(value: number | string): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]!)
}

/** Short, Bengali-first "time since" label for the drafts index. */
export function formatRelative(iso: string): string {
  const date = new Date(iso)
  const diffMins = Math.floor((Date.now() - date.getTime()) / 60000)
  if (diffMins < 1) return 'এইমাত্র'
  if (diffMins < 60) return `${toBengaliNumber(diffMins)} মিনিট আগে`
  if (diffMins < 1440) return `${toBengaliNumber(Math.floor(diffMins / 60))} ঘণ্টা আগে`
  return toBengaliNumber(date.toLocaleDateString('bn-BD'))
}

/** Localised clock time (e.g. সংরক্ষিত ৩:২৭). */
export function formatClock(iso: string): string {
  const time = new Date(iso).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
  return toBengaliNumber(time)
}
