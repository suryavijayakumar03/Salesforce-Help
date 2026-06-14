import { z } from 'zod'

// Validation schemas
export const AstrologyInputSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'),
  timeOfBirth: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Time must be in HH:mm format'),
  timezone: z.string().min(3, 'Timezone is required'),
  predictionType: z.enum(['daily', 'weekly', 'monthly', 'birthChart', 'compatibility']),
})

export const CompatibilityInputSchema = AstrologyInputSchema.extend({
  partnerName: z.string().min(2, 'Partner name must be at least 2 characters').optional(),
  partnerDateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format').optional(),
  partnerTimeOfBirth: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Time must be in HH:mm format').optional(),
  partnerTimezone: z.string().optional(),
}).refine(
  (data) => {
    if (data.predictionType === 'compatibility') {
      return !!(data.partnerName && data.partnerDateOfBirth && data.partnerTimeOfBirth && data.partnerTimezone)
    }
    return true
  },
  {
    message: 'Partner details are required for compatibility reading',
    path: ['partnerName'],
  }
)

export type AstrologyInput = z.infer<typeof AstrologyInputSchema>
export type CompatibilityInput = z.infer<typeof CompatibilityInputSchema>
