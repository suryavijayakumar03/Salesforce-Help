'use client'

import { AstrologyResponse } from '@/lib/types'
import { formatDate, formatTime } from '@/lib/utils'

interface AstrologyResponseProps {
  data: AstrologyResponse | any
  onClose?: () => void
}

export function AstrologyResponseDisplay({ data, onClose }: AstrologyResponseProps) {
  const isCompatibility = 'person1' in data && 'person2' in data && !data.vedanicSign

  if (isCompatibility) {
    return (
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 border-2 border-purple-500/30 rounded-xl p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Compatibility Reading</h2>
            <p className="text-gray-300">
              <span className="text-pink-400 font-semibold">{data.person1}</span>
              <span className="text-gray-300 mx-1">&amp;</span>
              <span className="text-pink-400 font-semibold">{data.person2}</span>
            </p>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-200 text-2xl transition"
            >
              ✕
            </button>
          )}
        </div>

        {data.zodiacSigns && (
          <div className="bg-gray-800/50 p-4 rounded-lg border border-purple-500/20">
            <p className="text-gray-300">
              <span className="font-semibold text-purple-400">{data.person1}:</span> {data.zodiacSigns.person1}
            </p>
            <p className="text-gray-300 mt-2">
              <span className="font-semibold text-pink-400">{data.person2}:</span> {data.zodiacSigns.person2}
            </p>
          </div>
        )}

        <div className="prose prose-invert max-w-none">
          <div className="text-gray-200 whitespace-pre-wrap leading-relaxed">
            {data.reading}
          </div>
        </div>

        <div className="text-sm text-gray-500 mt-4 border-t border-gray-700 pt-4">
          Generated on {new Date(data.generatedAt).toLocaleString()}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 border-2 border-purple-500/30 rounded-xl p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">
            {data.name}'s {data.predictionType.charAt(0).toUpperCase() + data.predictionType.slice(1)} Reading
          </h2>
          <div className="space-y-1 text-gray-400 text-sm">
            <p>
              <span className="text-purple-400 font-semibold">Date of Birth:</span> {formatDate(data.dateOfBirth)}
            </p>
            <p>
              <span className="text-purple-400 font-semibold">Zodiac Sign:</span> {data.zodiacSign}
            </p>
            <p>
              <span className="text-purple-400 font-semibold">Vedic Sign (Rasi):</span> {data.vedanicSign}
            </p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200 text-2xl transition"
          >
            ✕
          </button>
        )}
      </div>

      {/* Prediction Content */}
      <div className="bg-gray-800/50 p-6 rounded-lg border border-purple-500/20">
        <div className="prose prose-invert max-w-none">
          <div className="text-gray-200 whitespace-pre-wrap leading-relaxed space-y-4">
            {data.prediction}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between text-sm border-t border-gray-700 pt-4">
        <div className="text-gray-500">
          Generated on {new Date(data.generatedAt).toLocaleString()}
        </div>
        <button
          onClick={() => {
            const text = `${data.name}'s ${data.predictionType} Reading:\n\n${data.prediction}`
            navigator.clipboard.writeText(text)
            alert('Reading copied to clipboard!')
          }}
          className="mt-3 sm:mt-0 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition font-medium text-sm"
        >
          📋 Copy to Clipboard
        </button>
      </div>
    </div>
  )
}
