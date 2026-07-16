import {
  deviceQuerySchema,
  type Device,
  type DeviceListResponse,
} from '~/shared/schema'
import { allBrands, loadDevices } from '~/server/utils/devices'

export default defineEventHandler((event): DeviceListResponse => {
  const parsed = deviceQuerySchema.safeParse(getQuery(event))

  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid query parameters',
      data: parsed.error.flatten(),
    })
  }

  const { brand, minPrice, maxPrice, sort } = parsed.data
  let devices: Device[] = loadDevices()

  if (brand) {
    const needle = brand.toLowerCase()
    devices = devices.filter((d) => d.brand.toLowerCase() === needle)
  }
  if (minPrice !== undefined) {
    devices = devices.filter((d) => d.priceMDL >= minPrice)
  }
  if (maxPrice !== undefined) {
    devices = devices.filter((d) => d.priceMDL <= maxPrice)
  }

  if (sort === 'price_asc') {
    devices = [...devices].sort((a, b) => a.priceMDL - b.priceMDL)
  } else if (sort === 'price_desc') {
    devices = [...devices].sort((a, b) => b.priceMDL - a.priceMDL)
  }

  return {
    devices,
    total: devices.length,
    brands: allBrands(),
    query: parsed.data,
  }
})
