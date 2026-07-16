import { z } from 'zod'

export const BADGES = ['new', 'sale', 'top'] as const
export type Badge = (typeof BADGES)[number]

export const CATEGORIES = ['smartphone', 'wearable', 'accessory'] as const
export type Category = (typeof CATEGORIES)[number]

export const deviceSchema = z.object({
  id: z.string(),
  slug: z.string(),
  brand: z.string(),
  model: z.string(),
  category: z.enum(CATEGORIES),
  priceMDL: z.number().nonnegative(),
  oldPriceMDL: z.number().nonnegative().nullable(),
  inStock: z.boolean(),
  badge: z.enum(BADGES).nullable(),
  specs: z.record(z.string(), z.string()),
  image: z.string(),
})

export type Device = z.infer<typeof deviceSchema>

export const devicesFileSchema = z.array(deviceSchema)

export const SORT_OPTIONS = ['price_asc', 'price_desc'] as const
export type SortOption = (typeof SORT_OPTIONS)[number]

export const deviceQuerySchema = z
  .object({
    brand: z
      .string()
      .trim()
      .transform((v) => (v === '' ? undefined : v))
      .optional(),
    minPrice: z.coerce.number().nonnegative().optional(),
    maxPrice: z.coerce.number().nonnegative().optional(),
    sort: z.enum(SORT_OPTIONS).optional(),
  })
  .refine(
    (q) =>
      q.minPrice === undefined ||
      q.maxPrice === undefined ||
      q.minPrice <= q.maxPrice,
    { message: 'minPrice must be less than or equal to maxPrice', path: ['minPrice'] },
  )

export type DeviceQuery = z.infer<typeof deviceQuerySchema>

export interface DeviceListResponse {
  devices: Device[]
  total: number
  brands: string[]
  query: DeviceQuery
}
