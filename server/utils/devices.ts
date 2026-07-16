import { devicesFileSchema, type Device } from '~/shared/schema'
import devicesJson from '~/data/devices.json'

let cache: Device[] | null = null

export function loadDevices(): Device[] {
  if (!cache) {
    cache = devicesFileSchema.parse(devicesJson)
  }
  return cache
}

export function allBrands(): string[] {
  return [...new Set(loadDevices().map((d) => d.brand))].sort((a, b) =>
    a.localeCompare(b),
  )
}
