'use client'

import { useState } from 'react'
import { AstrologyForm } from '@/components/astrology-form'
import { AstrologyResponseDisplay } from '@/components/astrology-response'
import { AstrologyResponse } from '@/lib/types'

export default function Home() {
  const [response, setResponse] = useState<AstrologyResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleFormSubmit = async (formData: any) => {
    setIsLoading(true)
    setError(null)
    setResponse(null)

    try {
      const res = await fetch('/api/astrology', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await res.json()

      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Failed to generate reading')
      }

      setResponse(result.data)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred'
      setError(errorMessage)
      console.error('Error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-4">
            ✨ Tamil Astrology Agent
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover your cosmic destiny with personalized horoscope readings and birth chart analysis powered by ancient Tamil astrology wisdom and modern AI
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-gray-800/40 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8">
            <AstrologyForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>

          {/* Response Section */}
          <div className="lg:col-span-1">
            {error && (
              <div className="bg-red-900/30 border-2 border-red-500/50 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-semibold text-red-300 mb-2">⚠️ Error</h3>
                <p className="text-red-200">{error}</p>
              </div>
            )}

            {isLoading && (
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 border-2 border-purple-500/30 rounded-xl p-12 flex flex-col items-center justify-center min-h-96">
                <div className="animate-spin mb-4">
                  <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full"></div>
                </div>
                <p className="text-gray-300 text-lg">Consulting the cosmic forces...</p>
                <p className="text-gray-500 text-sm mt-2">This may take a moment</p>
              </div>
            )}

            {response && !isLoading && (
              <AstrologyResponseDisplay
                data={response}
                onClose={() => setResponse(null)}
              />
            )}

            {!response && !isLoading && !error && (
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 border-2 border-purple-500/30 rounded-xl p-12 flex flex-col items-center justify-center min-h-96">
                <div className="text-6xl mb-4">🌙</div>
                <p className="text-gray-400 text-center">
                  Fill in your birth details and select a reading type to begin your astrological journey
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>
            This astrology agent uses AI to generate personalized readings based on traditional Tamil astrology principles.
          </p>
          <p className="mt-2">
            For entertainment and guidance purposes only.
          </p>
        </div>
      </div>
    </main>
  )
}
