import type { LocationQueryRaw } from 'vue-router'
import { deviceQuerySchema, type SortOption } from '~/shared/schema'

export interface DeviceFilters {
  brand: string
  minPrice: string
  maxPrice: string
  sort: SortOption | ''
}

export function useDeviceFilters() {
  const route = useRoute()
  const router = useRouter()

  const apiQuery = computed<LocationQueryRaw>(() => {
    const q: LocationQueryRaw = {}
    if (route.query.brand) q.brand = String(route.query.brand)
    if (route.query.minPrice) q.minPrice = String(route.query.minPrice)
    if (route.query.maxPrice) q.maxPrice = String(route.query.maxPrice)
    if (route.query.sort) q.sort = String(route.query.sort)
    return q
  })

  const filters = computed<DeviceFilters>(() => {
    const parsed = deviceQuerySchema.safeParse(route.query)
    const data = parsed.success ? parsed.data : {}
    return {
      brand: data.brand ?? '',
      minPrice: data.minPrice !== undefined ? String(data.minPrice) : '',
      maxPrice: data.maxPrice !== undefined ? String(data.maxPrice) : '',
      sort: data.sort ?? '',
    }
  })

  const hasActiveFilters = computed(() => {
    const f = filters.value
    return Boolean(f.brand || f.minPrice || f.maxPrice || f.sort)
  })

  function apply(next: DeviceFilters) {
    const query: LocationQueryRaw = {}
    if (next.brand) query.brand = next.brand
    if (next.minPrice) query.minPrice = next.minPrice
    if (next.maxPrice) query.maxPrice = next.maxPrice
    if (next.sort) query.sort = next.sort
    router.push({ query })
  }

  function reset() {
    router.push({ query: {} })
  }

  return { apiQuery, filters, hasActiveFilters, apply, reset }
}
