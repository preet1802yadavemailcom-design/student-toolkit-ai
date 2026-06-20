export function daysUntil(dateString) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const target = new Date(dateString)
  target.setHours(0, 0, 0, 0)
  const diffMs = target.getTime() - today.getTime()
  return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

export function formatDate(dateString) {
  const d = new Date(dateString)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
}

export function urgencyTone(days) {
  if (days < 0) return 'past'
  if (days <= 3) return 'critical'
  if (days <= 7) return 'soon'
  if (days <= 21) return 'upcoming'
  return 'distant'
}
