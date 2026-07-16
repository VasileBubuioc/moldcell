<script setup lang="ts">
import { SORT_OPTIONS, type SortOption } from '~/shared/schema'
import type { DeviceFilters } from '~/composables/useDeviceFilters'

const props = defineProps<{
  brands: string[]
  modelValue: DeviceFilters
}>()

const emit = defineEmits<{
  (e: 'submit', filters: DeviceFilters): void
  (e: 'reset'): void
}>()

const local = reactive<DeviceFilters>({ ...props.modelValue })
watch(
  () => props.modelValue,
  (next) => Object.assign(local, next),
  { deep: true },
)

const SORT_LABELS: Record<SortOption, string> = {
  price_asc: 'Price: Low to High',
  price_desc: 'Price: High to Low',
}

function onSubmit() {
  emit('submit', { ...local })
}

function onReset() {
  local.brand = ''
  local.minPrice = ''
  local.maxPrice = ''
  local.sort = ''
  emit('reset')
}
</script>

<template>
  <form
    class="filter-panel"
    role="search"
    aria-label="Filter and sort devices"
    @submit.prevent="onSubmit"
  >
    <fieldset class="filter-panel__fieldset">
      <legend class="filter-panel__legend">Filter &amp; sort</legend>

      <div class="filter-panel__grid">
        <div class="filter-panel__field">
          <label class="filter-panel__label" for="filter-brand">Brand</label>
          <select id="filter-brand" v-model="local.brand" class="filter-panel__control">
            <option value="">All brands</option>
            <option v-for="brand in brands" :key="brand" :value="brand">
              {{ brand }}
            </option>
          </select>
        </div>

        <div class="filter-panel__field">
          <label class="filter-panel__label" for="filter-min">
            Min price <span class="filter-panel__unit">(MDL)</span>
          </label>
          <input
            id="filter-min"
            v-model="local.minPrice"
            class="filter-panel__control"
            type="number"
            inputmode="numeric"
            min="0"
            step="1"
            placeholder="0"
          />
        </div>

        <div class="filter-panel__field">
          <label class="filter-panel__label" for="filter-max">
            Max price <span class="filter-panel__unit">(MDL)</span>
          </label>
          <input
            id="filter-max"
            v-model="local.maxPrice"
            class="filter-panel__control"
            type="number"
            inputmode="numeric"
            min="0"
            step="1"
            placeholder="Any"
          />
        </div>

        <div class="filter-panel__field">
          <label class="filter-panel__label" for="filter-sort">Sort by</label>
          <select id="filter-sort" v-model="local.sort" class="filter-panel__control">
            <option value="">Default</option>
            <option v-for="opt in SORT_OPTIONS" :key="opt" :value="opt">
              {{ SORT_LABELS[opt] }}
            </option>
          </select>
        </div>
      </div>

      <div class="filter-panel__actions">
        <button type="submit" class="btn btn--primary">Apply filters</button>
        <button type="button" class="btn" @click="onReset">Reset</button>
        <span class="filter-panel__results">
          <slot name="results" />
        </span>
      </div>
    </fieldset>
  </form>
</template>

<style scoped lang="scss">
.filter-panel {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  padding: var(--space-4);

  &__fieldset {
    border: none;
    padding: 0;
    margin: 0;
  }

  &__legend {
    font-size: var(--text-lg);
    font-weight: 700;
    color: var(--color-text);
    padding: 0;
    margin-bottom: var(--space-3);
  }

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);

    @include tablet {
      grid-template-columns: repeat(2, 1fr);
    }

    @include desktop {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  &__field {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
  }

  &__label {
    font-size: var(--text-sm);
    font-weight: 600;
    color: var(--color-text-muted);
  }

  &__unit {
    color: var(--color-text-subtle);
    font-weight: 400;
  }

  &__control {
    width: 100%;
    padding: var(--space-2) var(--space-3);
    border: 1px solid var(--color-border-strong);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    color: var(--color-text);
    font-size: var(--text-md);
    transition: border-color var(--transition-fast);

    &:hover {
      border-color: var(--color-text-subtle);
    }

    &:focus-visible {
      outline: var(--focus-ring-width) solid var(--color-focus);
      outline-offset: var(--focus-ring-offset);
      border-color: var(--color-focus);
    }
  }

  &__actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--space-3);
    margin-top: var(--space-4);
  }

  &__results {
    color: var(--color-text-muted);
    font-size: var(--text-sm);
    margin-left: auto;
  }
}
</style>
