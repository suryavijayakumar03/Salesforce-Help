import { NextRequest, NextResponse } from 'next/server'
import { generateAstrologyReading, validateOpenAIKey } from '@/lib/ai/astrology'
import { CompatibilityInputSchema, AstrologyInputSchema } from '@/lib/validation'
import { parseDateOfBirth, getZodiacSign, getVedanicSign } from '@/lib/utils'
import { PredictionType } from '@/lib/types'
import { OpenAI } from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

/**
 * POST /api/astrology
 * Generate astrology reading
 */
export async function POST(request: NextRequest) {
  try {
    // Validate API key
    if (!validateOpenAIKey()) {
      return NextResponse.json(
        { success: false, error: 'OpenAI API key not configured' },
        { status: 500 }
      )
    }

    // Parse request body
    const body = await request.json()

    // Validate input
    let validatedInput
    if (body.predictionType === 'compatibility') {
      validatedInput = CompatibilityInputSchema.parse(body)
    } else {
      validatedInput = AstrologyInputSchema.parse(body)
    }

    // For compatibility, generate reading for both people and then compatibility analysis
    if (validatedInput.predictionType === 'compatibility') {
      return generateCompatibilityReading(validatedInput)
    }

    // Generate regular astrology reading
    const response = await generateAstrologyReading(validatedInput)

    return NextResponse.json(
      { success: true, data: response },
      { status: 200 }
    )
  } catch (error) {
    console.error('API error:', error)

    // Handle validation errors
    if (error instanceof Error && error.message.includes('validation')) {
      return NextResponse.json(
        { success: false, error: 'Invalid input: ' + error.message },
        { status: 400 }
      )
    }

    // Handle OpenAI API errors
    if (error instanceof OpenAI.APIError) {
      return NextResponse.json(
        { success: false, error: `OpenAI API error: ${error.message}` },
        { status: error.status || 500 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to generate astrology reading' },
      { status: 500 }
    )
  }
}

/**
 * Generate compatibility reading between two people
 */
async function generateCompatibilityReading(input: any) {
  try {
    // Extract partner details
    const { month: month1, day: day1 } = parseDateOfBirth(input.dateOfBirth)
    const { month: month2, day: day2 } = parseDateOfBirth(input.partnerDateOfBirth)

    const zodiacSign1 = getZodiacSign(month1, day1)
    const vedanicSign1 = getVedanicSign(month1, day1)
    const zodiacSign2 = getZodiacSign(month2, day2)
    const vedanicSign2 = getVedanicSign(month2, day2)

    const compatibilityPrompt = `
You are an expert Tamil astrologer specializing in relationship compatibility and Kundali matching. Analyze compatibility between ${input.name} and their partner ${input.partnerName}.

Person 1:
- Name: ${input.name}
- Date of Birth: ${input.dateOfBirth}
- Time of Birth: ${input.timeOfBirth}
- Timezone: ${input.timezone}
- Zodiac Sign: ${zodiacSign1}
- Vedic Sign: ${vedanicSign1}

Person 2:
- Name: ${input.partnerName}
- Date of Birth: ${input.partnerDateOfBirth}
- Time of Birth: ${input.partnerTimeOfBirth}
- Timezone: ${input.partnerTimezone}
- Zodiac Sign: ${zodiacSign2}
- Vedic Sign: ${vedanicSign2}

Please provide a detailed compatibility analysis including:
1. Overall compatibility score (out of 100) with explanation
2. Personality compatibility
3. Emotional connection potential
4. Intellectual compatibility
5. Physical/romantic compatibility
6. Financial and life goals alignment
7. Strengths of the relationship
8. Challenges to be aware of
9. Recommendations for a harmonious relationship
10. Timing considerations (when relationship will flourish)
11. Remedies for any incompatibilities

Use Vedic astrology principles including Kundali matching (Ashta Koota method where applicable).
Use Tamil terminology where appropriate (e.g., Navagraha, Bhava, Dasha).
    `

    const message = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      max_tokens: 2500,
      messages: [
        {
          role: 'user',
          content: compatibilityPrompt,
        },
      ],
    })

    const textContent = message.choices[0].message.content
    if (!textContent) {
      throw new Error('No text content in response')
    }

    const compatibilityReading = {
      person1: input.name,
      person2: input.partnerName,
      zodiacSigns: {
        person1: `${zodiacSign1} (${vedanicSign1})`,
        person2: `${zodiacSign2} (${vedanicSign2})`,
      },
      reading: textContent,
      generatedAt: new Date().toISOString(),
    }

    return NextResponse.json(
      { success: true, data: compatibilityReading },
      { status: 200 }
    )
  } catch (error) {
    console.error('Compatibility generation error:', error)
    throw error
  }
}
