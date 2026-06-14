import { PredictionType } from './types'

// Zodiac sign mappings (Western astrology)
export const ZODIAC_SIGNS = {
  aries: { name: 'Aries', tamil: 'மேஷம்', startDate: [3, 21], endDate: [4, 19] },
  taurus: { name: 'Taurus', tamil: 'ரிஷபம்', startDate: [4, 20], endDate: [5, 20] },
  gemini: { name: 'Gemini', tamil: 'மிதுனம்', startDate: [5, 21], endDate: [6, 20] },
  cancer: { name: 'Cancer', tamil: 'கடகம்', startDate: [6, 21], endDate: [7, 22] },
  leo: { name: 'Leo', tamil: 'சிம்மம்', startDate: [7, 23], endDate: [8, 22] },
  virgo: { name: 'Virgo', tamil: 'கன்னி', startDate: [8, 23], endDate: [9, 22] },
  libra: { name: 'Libra', tamil: 'துலாம்', startDate: [9, 23], endDate: [10, 22] },
  scorpio: { name: 'Scorpio', tamil: 'விருச்சிகம்', startDate: [10, 23], endDate: [11, 21] },
  sagittarius: { name: 'Sagittarius', tamil: 'தனுசு', startDate: [11, 22], endDate: [12, 21] },
  capricorn: { name: 'Capricorn', tamil: 'மகரம்', startDate: [12, 22], endDate: [1, 19] },
  aquarius: { name: 'Aquarius', tamil: 'கும்பம்', startDate: [1, 20], endDate: [2, 18] },
  pisces: { name: 'Pisces', tamil: 'மீனம்', startDate: [2, 19], endDate: [3, 20] },
}

// Vedic zodiac signs (Nakshatras/Rasis)
export const VEDIC_SIGNS = {
  mesha: { name: 'Mesha', tamil: 'மேஷம்', degreeRange: [0, 30] },
  vrishabha: { name: 'Vrishabha', tamil: 'ரிஷபம்', degreeRange: [30, 60] },
  mithuna: { name: 'Mithuna', tamil: 'மிதுனம்', degreeRange: [60, 90] },
  kataka: { name: 'Kataka', tamil: 'கடகம்', degreeRange: [90, 120] },
  simha: { name: 'Simha', tamil: 'சிம்மம்', degreeRange: [120, 150] },
  kanya: { name: 'Kanya', tamil: 'கன்னி', degreeRange: [150, 180] },
  tula: { name: 'Tula', tamil: 'துலாம்', degreeRange: [180, 210] },
  vrischika: { name: 'Vrischika', tamil: 'விருச்சிகம்', degreeRange: [210, 240] },
  dhanu: { name: 'Dhanu', tamil: 'தனுசு', degreeRange: [240, 270] },
  makara: { name: 'Makara', tamil: 'மகரம்', degreeRange: [270, 300] },
  kumbha: { name: 'Kumbha', tamil: 'கும்பம்', degreeRange: [300, 330] },
  meena: { name: 'Meena', tamil: 'மீனம்', degreeRange: [330, 360] },
}

// OpenAI Prompts for different prediction types
export const ASTROLOGY_PROMPTS: Record<PredictionType, (input: any) => string> = {
  daily: (input) => `
You are an expert Tamil astrologer with deep knowledge of Vedic astrology. Generate a detailed daily horoscope for ${input.name}.

Person Details:
- Name: ${input.name}
- Date of Birth: ${input.dateOfBirth}
- Time of Birth: ${input.timeOfBirth}
- Timezone: ${input.timezone}
- Zodiac Sign (Western): ${input.zodiacSign}
- Vedic Sign (Rasi): ${input.vedanicSign}

Please provide:
1. Overall daily forecast (2-3 sentences)
2. Career/Work guidance
3. Love & Relationships advice
4. Health & Wellness tips
5. Lucky numbers and colors for today
6. Potential challenges and how to overcome them
7. Best time for important activities

Format the response in clear sections with headers. Use Tamil terminology where appropriate (e.g., Navagraha, Bhava, Dasha).
  `,

  weekly: (input) => `
You are an expert Tamil astrologer with deep knowledge of Vedic astrology. Generate a detailed weekly horoscope for ${input.name}.

Person Details:
- Name: ${input.name}
- Date of Birth: ${input.dateOfBirth}
- Time of Birth: ${input.timeOfBirth}
- Timezone: ${input.timezone}
- Zodiac Sign (Western): ${input.zodiacSign}
- Vedic Sign (Rasi): ${input.vedanicSign}

Please provide a comprehensive weekly forecast covering:
1. Weekly overview (key themes)
2. Day-by-day breakdown (Monday through Sunday)
3. Career opportunities
4. Relationship dynamics
5. Financial prospects
6. Health recommendations
7. Spiritual guidance
8. Lucky periods during the week

Format the response clearly with sections for each day and topic area. Include relevant astrological timing (Muhurta) suggestions.
  `,

  monthly: (input) => `
You are an expert Tamil astrologer with deep knowledge of Vedic astrology. Generate a comprehensive monthly horoscope for ${input.name}.

Person Details:
- Name: ${input.name}
- Date of Birth: ${input.dateOfBirth}
- Time of Birth: ${input.timeOfBirth}
- Timezone: ${input.timezone}
- Zodiac Sign (Western): ${input.zodiacSign}
- Vedic Sign (Rasi): ${input.vedanicSign}

Please provide a detailed monthly forecast including:
1. Overall monthly theme and planetary influences
2. Week-by-week breakdown
3. Career and professional development
4. Financial outlook and opportunities
5. Love and relationship progress
6. Health and wellness considerations
7. Important dates and auspicious timings (Muhurta)
8. Challenges and remedies
9. Personal growth areas to focus on
10. Lucky gemstones or remedies for the month

Use Vedic astrology principles including Dasha cycles and transit analysis where applicable.
  `,

  birthChart: (input) => `
You are an expert Tamil astrologer specializing in Vedic birth chart (Natal chart) analysis. Analyze the birth chart for ${input.name}.

Person Details:
- Name: ${input.name}
- Date of Birth: ${input.dateOfBirth}
- Time of Birth: ${input.timeOfBirth}
- Timezone: ${input.timezone}

Please provide a comprehensive birth chart analysis including:
1. Ascendant (Lagna) sign and its significance
2. Moon sign (Rasi) and emotional nature
3. Sun sign position and personality traits
4. Planetary positions in different houses (Bhavas)
5. Navagraha (Nine planets) analysis:
   - Sun (Surya) - Leadership and ego
   - Moon (Chandra) - Emotions and mind
   - Mercury (Budha) - Communication and intellect
   - Venus (Shukra) - Love and wealth
   - Mars (Mangal) - Energy and courage
   - Jupiter (Guru) - Fortune and expansion
   - Saturn (Shani) - Discipline and karma
   - Rahu - Desires and worldly pursuits
   - Ketu - Spiritual inclination and past karma

6. Yogas (planetary combinations) present in the chart
7. Career potential and talents
8. Relationship compatibility factors
9. Health considerations based on chart
10. Life path and spiritual journey indicators
11. Remedies and strengthening measures

Format as a detailed, structured analysis with clear sections.
  `,

  compatibility: (input) => `
You are an expert Tamil astrologer specializing in relationship compatibility and Kundali matching. Analyze compatibility between ${input.name} and their partner.

Person 1:
- Name: ${input.name}
- Date of Birth: ${input.dateOfBirth}
- Time of Birth: ${input.timeOfBirth}
- Timezone: ${input.timezone}
- Zodiac Sign: ${input.zodiacSign}
- Vedic Sign: ${input.vedanicSign}

Person 2:
- Name: ${input.partnerName}
- Date of Birth: ${input.partnerDateOfBirth}
- Time of Birth: ${input.partnerTimeOfBirth}
- Timezone: ${input.partnerTimezone}

Please provide a detailed compatibility analysis including:
1. Overall compatibility score (out of 100) with explanation
2. Guna Milap (compatibility of qualities)
3. Rasi matching (Moon sign compatibility)
4. Nadi Dosha analysis
5. Personality compatibility
6. Emotional connection potential
7. Intellectual compatibility
8. Physical/romantic compatibility
9. Financial and life goals alignment
10. Challenges to be aware of
11. Strengths of the relationship
12. Recommendations for a harmonious relationship
13. Timing considerations (when relationship will flourish)
14. Remedies for any doshas or incompatibilities

Use Vedic astrology principles including Kundali matching (Ashta Koota method where applicable).
  `,
}
