<script setup lang="ts">
import type { DeviceListResponse } from '~/shared/schema'
import type { DeviceFilters } from '~/composables/useDeviceFilters'

const { apiQuery, filters, apply, reset } = useDeviceFilters()

const { data, pending, error, refresh } = await useFetch<DeviceListResponse>(
  '/api/devices',
  {
    query: apiQuery,
    watch: [apiQuery],
  },
)

const devices = computed(() => data.value?.devices ?? [])
const brands = computed(() => data.value?.brands ?? [])
const total = computed(() => data.value?.total ?? 0)

function onSubmit(next: DeviceFilters) {
  apply(next)
}

useSeoMeta({
  title: 'Shop Smartphones, Wearables & Accessories | Tech Catalog',
  description:
    'Discover the latest smartphones, smartwatches, and premium accessories. Filter by your favorite brands, compare prices, and find your perfect tech match today.',
})
</script>

<template>
  <div class="container">
    <header class="catalog__intro">
      <h1 class="catalog__title">Device Catalog</h1>
      <p class="catalog__subtitle">
        Smartphones, wearables and accessories — filter, sort and compare.
      </p>
    </header>

    <FilterPanel
      :brands="brands"
      :model-value="filters"
      @submit="onSubmit"
      @reset="reset"
    >
      <template #results>
        <span aria-live="polite">
          <template v-if="!pending">{{ total }} result{{ total === 1 ? '' : 's' }}</template>
        </span>
      </template>
    </FilterPanel>

    <div
      v-if="pending"
      class="catalog__status"
      role="status"
      aria-live="polite"
    >
      <span class="catalog__spinner" aria-hidden="true" />
      <span>Loading devices…</span>
    </div>

    <div
      v-else-if="error"
      class="catalog__status catalog__status--error"
      role="alert"
    >
      <p>We couldn’t load the catalog. Please try again.</p>
      <button type="button" class="btn btn--primary" @click="refresh()">
        Retry
      </button>
    </div>

    <div
      v-else-if="devices.length === 0"
      class="catalog__status"
      role="status"
    >
      <p class="catalog__empty-title">No devices match your filters</p>
      <p class="catalog__empty-hint">Try widening your price range or clearing the brand.</p>
      <button type="button" class="btn" @click="reset">Clear filters</button>
    </div>

    <ul v-else class="catalog__grid" role="list">
      <li v-for="(device, i) in devices" :key="device.id" class="catalog__item">
        <DeviceCard :device="device" :image-loading="i < 4 ? 'eager' : 'lazy'" />
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.catalog {
  &__intro {
    margin-bottom: var(--space-5);
  }

  &__title {
    font-size: var(--text-2xl);
    color: var(--color-text);
  }

  &__subtitle {
    margin-top: var(--space-2);
    color: var(--color-text-muted);
    font-size: var(--text-md);
  }

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-4);
    margin-top: var(--space-5);
    padding: 0;

    @media (min-width: 460px) {
      grid-template-columns: repeat(2, 1fr);
    }

    @include desktop {
      grid-template-columns: repeat(3, 1fr);
    }

    @include wide {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  &__item {
    display: flex;
    min-width: 0;
  }

  &__status {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--space-3);
    text-align: center;
    padding-block: var(--space-7);
    color: var(--color-text-muted);

    &--error {
      color: var(--color-danger);
    }
  }

  &__empty-title {
    font-size: var(--text-lg);
    font-weight: 700;
    color: var(--color-text);
  }

  &__empty-hint {
    color: var(--color-text-muted);
  }

  &__spinner {
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    border: 3px solid var(--color-border-strong);
    border-top-color: var(--color-primary);
    animation: spin 0.8s linear infinite;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
