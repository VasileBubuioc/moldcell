import type { Device } from '~/shared/schema'
import { loadDevices } from '~/server/utils/devices'

export default defineEventHandler((event): Device => {
  const id = getRouterParam(event, 'id')
  const device = loadDevices().find((d) => d.id === id)

  if (!device) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Device not found',
    })
  }

  return device
})
