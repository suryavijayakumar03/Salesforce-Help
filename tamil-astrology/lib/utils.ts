import { ZODIAC_SIGNS, VEDIC_SIGNS } from './prompts'

/**
 * Calculate zodiac sign from date of birth
 */
export function getZodiacSign(month: number, day: number): string {
  for (const [key, sign] of Object.entries(ZODIAC_SIGNS)) {
    const [startMonth, startDay] = sign.startDate
    const [endMonth, endDay] = sign.endDate

    if (startMonth === endMonth) {
      if (month === startMonth && day >= startDay && day <= endDay) {
        return sign.name
      }
    } else {
      // For signs that span year boundary (e.g., Capricorn)
      if (
        (month === startMonth && day >= startDay) ||
        (month === endMonth && day <= endDay)
      ) {
        return sign.name
      }
    }
  }

  return 'Unknown'
}

/**
 * Get Vedic sign (Rasi) - approximation based on Western zodiac
 * Note: For accurate Vedic calculations, you'd need ephemeris data
 */
export function getVedanicSign(month: number, day: number): string {
  const zodiacSign = getZodiacSign(month, day)
  
  // Map Western zodiac to Vedic signs
  const vedanicMapping: Record<string, string> = {
    'Aries': 'Mesha',
    'Taurus': 'Vrishabha',
    'Gemini': 'Mithuna',
    'Cancer': 'Kataka',
    'Leo': 'Simha',
    'Virgo': 'Kanya',
    'Libra': 'Tula',
    'Scorpio': 'Vrischika',
    'Sagittarius': 'Dhanu',
    'Capricorn': 'Makara',
    'Aquarius': 'Kumbha',
    'Pisces': 'Meena',
  }

  return vedanicMapping[zodiacSign] || 'Unknown'
}

/**
 * Parse date string (YYYY-MM-DD) to month and day
 */
export function parseDateOfBirth(dateStr: string): { month: number; day: number; year: number } {
  const [year, month, day] = dateStr.split('-').map(Number)
  return { year, month, day }
}

/**
 * Format date for display
 */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

/**
 * Get current date and time in specified timezone
 */
export function getCurrentTimeInTimezone(timezone: string): Date {
  const now = new Date()
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })

  const parts = formatter.formatToParts(now)
  const values: Record<string, string> = {}
  parts.forEach((part) => {
    if (part.type !== 'literal') {
      values[part.type] = part.value
    }
  })

  const localDate = new Date(
    Number(values.year),
    Number(values.month) - 1,
    Number(values.day),
    Number(values.hour),
    Number(values.minute),
    Number(values.second)
  )

  return localDate
}

/**
 * Calculate age from date of birth
 */
export function calculateAge(dateOfBirth: string): number {
  const today = new Date()
  const birthDate = new Date(dateOfBirth)
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }

  return age
}

/**
 * Validate date format (YYYY-MM-DD)
 */
export function isValidDate(dateStr: string): boolean {
  const regex = /^\d{4}-\d{2}-\d{2}$/
  if (!regex.test(dateStr)) return false

  const [year, month, day] = dateStr.split('-').map(Number)
  const date = new Date(year, month - 1, day)

  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
}

/**
 * Validate time format (HH:mm)
 */
export function isValidTime(timeStr: string): boolean {
  const regex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/
  return regex.test(timeStr)
}

/**
 * Format time for display
 */
export function formatTime(timeStr: string): string {
  const [hours, minutes] = timeStr.split(':')
  const hour = parseInt(hours)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour % 12 || 12

  return `${displayHour.toString().padStart(2, '0')}:${minutes} ${ampm}`
}

/**
 * Get common timezone options
 */
export function getTimezoneOptions(): Array<{ label: string; value: string }> {
  return [
    { label: 'Asia/Kolkata (IST) - India', value: 'Asia/Kolkata' },
    { label: 'Asia/Kolkata (UTC+05:30)', value: 'Asia/Kolkata' },
    { label: 'UTC (Coordinated Universal Time)', value: 'UTC' },
    { label: 'Asia/Singapore (UTC+08:00)', value: 'Asia/Singapore' },
    { label: 'Asia/Bangkok (UTC+07:00)', value: 'Asia/Bangkok' },
    { label: 'Asia/Hong_Kong (UTC+08:00)', value: 'Asia/Hong_Kong' },
    { label: 'Europe/London (GMT/BST)', value: 'Europe/London' },
    { label: 'America/New_York (EST/EDT)', value: 'America/New_York' },
    { label: 'America/Los_Angeles (PST/PDT)', value: 'America/Los_Angeles' },
    { label: 'Europe/Paris (CET/CEST)', value: 'Europe/Paris' },
    { label: 'Australia/Sydney (AEDT/AEST)', value: 'Australia/Sydney' },
  ]
}
