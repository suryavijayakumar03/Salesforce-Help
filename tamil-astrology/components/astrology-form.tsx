'use client'

import { useState, FormEvent, ChangeEvent } from 'react'
import { PredictionType } from '@/lib/types'
import { getTimezoneOptions, isValidDate, isValidTime } from '@/lib/utils'

interface FormData {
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

interface AstrologyFormProps {
  onSubmit: (data: FormData) => Promise<void>
  isLoading?: boolean
}

export function AstrologyForm({ onSubmit, isLoading = false }: AstrologyFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    dateOfBirth: '',
    timeOfBirth: '',
    timezone: 'Asia/Kolkata',
    predictionType: 'daily',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const timezoneOptions = getTimezoneOptions()

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!isValidDate(formData.dateOfBirth)) {
      newErrors.dateOfBirth = 'Valid date (YYYY-MM-DD) is required'
    }

    if (!isValidTime(formData.timeOfBirth)) {
      newErrors.timeOfBirth = 'Valid time (HH:mm) is required'
    }

    // Compatibility specific validation
    if (formData.predictionType === 'compatibility') {
      if (!formData.partnerName?.trim()) {
        newErrors.partnerName = "Partner's name is required"
      }
      if (!isValidDate(formData.partnerDateOfBirth || '')) {
        newErrors.partnerDateOfBirth = "Partner's date of birth (YYYY-MM-DD) is required"
      }
      if (!isValidTime(formData.partnerTimeOfBirth || '')) {
        newErrors.partnerTimeOfBirth = "Partner's time of birth (HH:mm) is required"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    try {
      await onSubmit(formData)
    } catch (error) {
      console.error('Form submission error:', error)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Information Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Your Information</h2>

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-200 mb-1">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            className={`w-full px-4 py-2 rounded-lg border-2 bg-gray-900 text-white placeholder-gray-500 transition ${
              errors.name
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-700 focus:border-purple-500'
            } focus:outline-none`}
            disabled={isLoading}
          />
          {errors.name && <p className="text-sm text-red-400 mt-1">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-200 mb-1">
              Date of Birth (YYYY-MM-DD)
            </label>
            <input
              type="date"
              id="dateOfBirth"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 rounded-lg border-2 bg-gray-900 text-white transition ${
                errors.dateOfBirth
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-700 focus:border-purple-500'
              } focus:outline-none`}
              disabled={isLoading}
            />
            {errors.dateOfBirth && <p className="text-sm text-red-400 mt-1">{errors.dateOfBirth}</p>}
          </div>

          <div>
            <label htmlFor="timeOfBirth" className="block text-sm font-medium text-gray-200 mb-1">
              Time of Birth (HH:mm)
            </label>
            <input
              type="time"
              id="timeOfBirth"
              name="timeOfBirth"
              value={formData.timeOfBirth}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 rounded-lg border-2 bg-gray-900 text-white transition ${
                errors.timeOfBirth
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-700 focus:border-purple-500'
              } focus:outline-none`}
              disabled={isLoading}
            />
            {errors.timeOfBirth && <p className="text-sm text-red-400 mt-1">{errors.timeOfBirth}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="timezone" className="block text-sm font-medium text-gray-200 mb-1">
            Timezone
          </label>
          <select
            id="timezone"
            name="timezone"
            value={formData.timezone}
            onChange={handleInputChange}
            className="w-full px-4 py-2 rounded-lg border-2 border-gray-700 bg-gray-900 text-white focus:border-purple-500 focus:outline-none transition"
            disabled={isLoading}
          >
            {timezoneOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Prediction Type Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Select Reading Type</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { value: 'daily' as PredictionType, label: 'Daily Horoscope', icon: '☀️' },
            { value: 'weekly' as PredictionType, label: 'Weekly Horoscope', icon: '📅' },
            { value: 'monthly' as PredictionType, label: 'Monthly Horoscope', icon: '🌙' },
            { value: 'birthChart' as PredictionType, label: 'Birth Chart Analysis', icon: '📊' },
            { value: 'compatibility' as PredictionType, label: 'Compatibility Reading', icon: '💑' },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setFormData((prev) => ({ ...prev, predictionType: option.value }))}
              className={`px-4 py-3 rounded-lg border-2 transition font-medium ${
                formData.predictionType === option.value
                  ? 'border-purple-500 bg-purple-500/20 text-white'
                  : 'border-gray-700 bg-gray-800 text-gray-300 hover:border-purple-400'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
              disabled={isLoading}
            >
              <span className="mr-2">{option.icon}</span>
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Partner Information Section (for Compatibility) */}
      {formData.predictionType === 'compatibility' && (
        <div className="space-y-4 border-t-2 border-gray-700 pt-6">
          <h2 className="text-2xl font-semibold text-white">Partner Information</h2>

          <div>
            <label htmlFor="partnerName" className="block text-sm font-medium text-gray-200 mb-1">
              Partner's Name
            </label>
            <input
              type="text"
              id="partnerName"
              name="partnerName"
              value={formData.partnerName || ''}
              onChange={handleInputChange}
              placeholder="Enter partner's full name"
              className={`w-full px-4 py-2 rounded-lg border-2 bg-gray-900 text-white placeholder-gray-500 transition ${
                errors.partnerName
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-700 focus:border-purple-500'
              } focus:outline-none`}
              disabled={isLoading}
            />
            {errors.partnerName && <p className="text-sm text-red-400 mt-1">{errors.partnerName}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="partnerDateOfBirth" className="block text-sm font-medium text-gray-200 mb-1">
                Partner's Date of Birth (YYYY-MM-DD)
              </label>
              <input
                type="date"
                id="partnerDateOfBirth"
                name="partnerDateOfBirth"
                value={formData.partnerDateOfBirth || ''}
                onChange={handleInputChange}
                className={`w-full px-4 py-2 rounded-lg border-2 bg-gray-900 text-white transition ${
                  errors.partnerDateOfBirth
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-gray-700 focus:border-purple-500'
                } focus:outline-none`}
                disabled={isLoading}
              />
              {errors.partnerDateOfBirth && (
                <p className="text-sm text-red-400 mt-1">{errors.partnerDateOfBirth}</p>
              )}
            </div>

            <div>
              <label htmlFor="partnerTimeOfBirth" className="block text-sm font-medium text-gray-200 mb-1">
                Partner's Time of Birth (HH:mm)
              </label>
              <input
                type="time"
                id="partnerTimeOfBirth"
                name="partnerTimeOfBirth"
                value={formData.partnerTimeOfBirth || ''}
                onChange={handleInputChange}
                className={`w-full px-4 py-2 rounded-lg border-2 bg-gray-900 text-white transition ${
                  errors.partnerTimeOfBirth
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-gray-700 focus:border-purple-500'
                } focus:outline-none`}
                disabled={isLoading}
              />
              {errors.partnerTimeOfBirth && (
                <p className="text-sm text-red-400 mt-1">{errors.partnerTimeOfBirth}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="partnerTimezone" className="block text-sm font-medium text-gray-200 mb-1">
              Partner's Timezone
            </label>
            <select
              id="partnerTimezone"
              name="partnerTimezone"
              value={formData.partnerTimezone || ''}
              onChange={handleInputChange}
              className="w-full px-4 py-2 rounded-lg border-2 border-gray-700 bg-gray-900 text-white focus:border-purple-500 focus:outline-none transition"
              disabled={isLoading}
            >
              <option value="">Select timezone</option>
              {timezoneOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 px-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Generating Your Reading...' : 'Generate Astrology Reading'}
      </button>
    </form>
  )
}
