import { OpenAI } from 'openai'
import { AstrologyInput, GenerateAstrologyResponse, AstrologyResponse } from '../types'
import { ASTROLOGY_PROMPTS } from '../prompts'
import { getZodiacSign, getVedanicSign, parseDateOfBirth } from '../utils'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

/**
 * Generate astrology reading using OpenAI
 */
export async function generateAstrologyReading(
  input: AstrologyInput & { vedanicSign?: string; zodiacSign?: string }
): Promise<AstrologyResponse> {
  // Parse date to get month and day
  const { month, day } = parseDateOfBirth(input.dateOfBirth)

  // Calculate zodiac signs
  const zodiacSign = input.zodiacSign || getZodiacSign(month, day)
  const vedanicSign = input.vedanicSign || getVedanicSign(month, day)

  // Get the appropriate prompt template
  const promptFn = ASTROLOGY_PROMPTS[input.predictionType]
  if (!promptFn) {
    throw new Error(`Unknown prediction type: ${input.predictionType}`)
  }

  // Create the prompt with enriched input
  const prompt = promptFn({
    ...input,
    zodiacSign,
    vedanicSign,
  })

  try {
    // Call OpenAI API
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    })

    // Extract text response
    const firstChoice = response.choices[0]
    if (!firstChoice || !firstChoice.message || !firstChoice.message.content) {
      throw new Error('No text content in response')
    }

    const prediction = firstChoice.message.content

    return {
      name: input.name,
      dateOfBirth: input.dateOfBirth,
      zodiacSign,
      vedanicSign,
      prediction,
      predictionType: input.predictionType,
      generatedAt: new Date().toISOString(),
    }
  } catch (error) {
    console.error('Error generating astrology reading:', error)
    throw error
  }
}

/**
 * Validate OpenAI API key
 */
export function validateOpenAIKey(): boolean {
  return !!process.env.OPENAI_API_KEY
}
