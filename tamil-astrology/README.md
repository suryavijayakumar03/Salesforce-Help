# Tamil Astrology Agent

A modern AI-powered Tamil astrology application that generates personalized horoscope readings, birth chart analysis, and compatibility readings. Built with Next.js and OpenAI.

## Features

- 🌙 **Daily/Weekly/Monthly Horoscope** - Get personalized predictions for any time period
- 📊 **Birth Chart Analysis** - Detailed Vedic astrology birth chart interpretation
- 💑 **Compatibility Matching** - Analyze relationship compatibility between two people
- 🎯 **Vedic Astrology** - Uses traditional Tamil astrology principles and terminology
- ⚡ **AI-Powered** - Leverages OpenAI for intelligent, nuanced readings
- 🎨 **Modern UI** - Beautiful gradient design with responsive layout
- 📱 **Mobile Friendly** - Works seamlessly on all devices

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **AI**: OpenAI API (Claude 3.5 Sonnet)
- **Validation**: Zod
- **Date Handling**: date-fns, date-fns-tz

## Prerequisites

- Node.js 18+ and npm/yarn
- OpenAI API key with access to Claude models

## Installation

1. **Navigate to the app directory:**
   ```bash
   cd tamil-astrology
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   ```
   Then edit `.env.local` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```

## Configuration

### Environment Variables

- `OPENAI_API_KEY` - Your OpenAI API key (required)
- `NEXT_PUBLIC_APP_NAME` - Application name (default: "Tamil Astrology Agent")
- `NEXT_PUBLIC_APP_DESCRIPTION` - App description

## Usage

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Production Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

### Type Checking

```bash
npm run type-check
```

## How to Use the Application

### 1. Basic Information
- Enter your full name
- Select your date of birth (YYYY-MM-DD)
- Specify your time of birth (HH:mm format)
- Choose your timezone

### 2. Select Reading Type
Choose one of five prediction types:
- **Daily Horoscope** ☀️ - Today's cosmic forecast
- **Weekly Horoscope** 📅 - Week-long predictions
- **Monthly Horoscope** 🌙 - Month-long outlook
- **Birth Chart Analysis** 📊 - Detailed natal chart interpretation
- **Compatibility Reading** 💑 - Relationship compatibility analysis

### 3. Generate Reading
Click "Generate Astrology Reading" and wait for the AI to process your request.

### 4. View Results
The reading will display with:
- Your zodiac sign and Vedic sign (Rasi)
- Detailed prediction or analysis
- Copy to clipboard option
- Generation timestamp

## API Documentation

### POST /api/astrology

Generates an astrology reading.

#### Request Body

```json
{
  "name": "string",
  "dateOfBirth": "YYYY-MM-DD",
  "timeOfBirth": "HH:mm",
  "timezone": "string (e.g., 'Asia/Kolkata')",
  "predictionType": "daily | weekly | monthly | birthChart | compatibility",
  "partnerName": "string (required for compatibility)",
  "partnerDateOfBirth": "YYYY-MM-DD (required for compatibility)",
  "partnerTimeOfBirth": "HH:mm (required for compatibility)",
  "partnerTimezone": "string (required for compatibility)"
}
```

#### Response

```json
{
  "success": true,
  "data": {
    "name": "string",
    "dateOfBirth": "YYYY-MM-DD",
    "zodiacSign": "string",
    "vedanicSign": "string",
    "prediction": "string",
    "predictionType": "string",
    "generatedAt": "ISO 8601 timestamp"
  }
}
```

#### Example cURL Request

```bash
curl -X POST http://localhost:3000/api/astrology \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "dateOfBirth": "1990-05-15",
    "timeOfBirth": "14:30",
    "timezone": "Asia/Kolkata",
    "predictionType": "daily"
  }'
```

## Supported Timezones

Common timezones include:
- `Asia/Kolkata` - India Standard Time (IST)
- `UTC` - Coordinated Universal Time
- `Asia/Singapore` - Singapore Standard Time
- `Europe/London` - Greenwich Mean Time
- `America/New_York` - Eastern Time
- `America/Los_Angeles` - Pacific Time
- And many more...

See [IANA Timezone Database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) for the complete list.

## Project Structure

```
tamil-astrology/
├── app/
│   ├── api/
│   │   └── astrology/
│   │       └── route.ts          # API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page
├── components/
│   ├── astrology-form.tsx        # Input form component
│   └── astrology-response.tsx    # Response display component
├── lib/
│   ├── ai/
│   │   └── astrology.ts          # OpenAI integration
│   ├── prompts.ts                # Astrology prompts for OpenAI
│   ├── types.ts                  # TypeScript interfaces
│   ├── utils.ts                  # Utility functions
│   └── validation.ts             # Zod schemas
├── public/                       # Static assets
├── .env.local                    # Environment variables
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies
└── README.md                     # This file
```

## Key Files

### `lib/types.ts`
Defines TypeScript interfaces for astrology data structures.

### `lib/prompts.ts`
Contains OpenAI prompt templates for different reading types with Vedic astrology terminology.

### `lib/utils.ts`
Utility functions for:
- Zodiac sign calculation
- Vedic sign (Rasi) mapping
- Date/time formatting
- Age calculation
- Timezone handling

### `lib/validation.ts`
Zod validation schemas for API input validation.

### `lib/ai/astrology.ts`
Core integration with OpenAI API for generating readings.

### `app/api/astrology/route.ts`
POST endpoint handler that orchestrates the reading generation process.

## Astrology Features

### Vedic Astrology Integration

The application incorporates traditional Vedic astrology concepts:
- **Navagraha** (Nine Planets) - Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Rahu, Ketu
- **Rasi** (Zodiac Signs) - Twelve house divisions
- **Bhava** (Houses) - Life areas and their interpretations
- **Dasha** - Planetary period cycles
- **Yoga** - Planetary combinations

### Tamil Astrology Terminology

Readings include Tamil astrology terms:
- மேஷம் (Mesha) - Aries
- ரிஷபம் (Vrishabha) - Taurus
- நவக்கிரகம் (Navagraha) - Nine Planets
- And more...

## Limitations & Disclaimers

1. **Entertainment Purpose**: This application is for entertainment and guidance purposes only, not professional astrology.
2. **AI-Generated**: Readings are generated by AI based on traditional astrology principles and may not match professional astrologer interpretations.
3. **Timezone Sensitivity**: Accurate astrology calculations depend on precise birth time and timezone. Always verify your data.
4. **Limited Calculation**: While the application calculates zodiac signs, true Vedic astrology requires complex ephemeris calculations (not implemented).

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Docker

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

```bash
docker build -t tamil-astrology .
docker run -p 3000:3000 -e OPENAI_API_KEY=your_key tamil-astrology
```

## Troubleshooting

### "OpenAI API key not configured"
- Ensure `OPENAI_API_KEY` is set in `.env.local`
- Verify the API key is valid and has access to Claude models

### "Invalid input" errors
- Check date format: must be `YYYY-MM-DD`
- Check time format: must be `HH:mm` (24-hour)
- Verify timezone is valid (see supported timezones list)

### Slow API responses
- OpenAI API calls may take 10-30 seconds
- Complex readings (Birth Chart, Compatibility) take longer
- Consider implementing request caching

## Performance Optimization

For production deployments:

1. **Add caching** - Cache readings for the same birth details
2. **Rate limiting** - Implement rate limiting to prevent API abuse
3. **Streaming** - Stream OpenAI responses for faster perceived performance
4. **Database** - Optionally store readings and user history

## Future Enhancements

- [ ] Streaming responses for faster UI updates
- [ ] User accounts and reading history
- [ ] Predictive timing (Muhurta) for auspicious activities
- [ ] Advanced chart calculations with ephemeris data
- [ ] Multiple language support
- [ ] Integration with calendar for daily notifications
- [ ] PDF export for readings
- [ ] Detailed house-by-house interpretation
- [ ] Progressed chart calculations
- [ ] Return chart analysis

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions:
- Open an issue on GitHub
- Check existing documentation
- Review API response error messages

## Acknowledgments

- OpenAI for Claude 3.5 Sonnet API
- Next.js team for the framework
- Traditional Tamil astrology wisdom

---

**Made with ✨ and ☀️ (+ 🌙 and ⭐)**
