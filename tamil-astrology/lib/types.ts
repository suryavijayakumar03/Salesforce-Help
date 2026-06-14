// Astrological input from user
export interface AstrologyInput {
  name: string
  dateOfBirth: string // YYYY-MM-DD format
  timeOfBirth: string // HH:mm format (24-hour)
  timezone: string // e.g., "Asia/Kolkata", "UTC+05:30"
  predictionType: PredictionType
}

// Prediction types
export type PredictionType = 'daily' | 'weekly' | 'monthly' | 'birthChart' | 'compatibility'

// Astrology response structure
export interface AstrologyResponse {
  name: string
  dateOfBirth: string
  zodiacSign: string
  vedanicSign: string
  prediction: string
  predictionType: PredictionType
  generatedAt: string
}

// Compatibility reading (when comparing two people)
export interface CompatibilityInput extends Omit<AstrologyInput, 'predictionType'> {
  partner: {
    name: string
    dateOfBirth: string
    timeOfBirth: string
    timezone: string
  }
}

export interface CompatibilityResponse {
  person1: string
  person2: string
  compatibilityScore: number
  reading: string
  generatedAt: string
}

// API request/response types
export interface GenerateAstrologyRequest {
  name: string
  dateOfBirth: string
  timeOfBirth: string
  timezone: string
  predictionType: PredictionType
  partnerName?: string
  partnerDateOfBirth?: string
  partnerTimeOfBirth?: string
  partnerTimezone?: string
}

export interface GenerateAstrologyResponse {
  success: boolean
  data?: AstrologyResponse | CompatibilityResponse
  error?: string
}
