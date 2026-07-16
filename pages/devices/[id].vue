<script setup lang="ts">
import type { Device } from '~/shared/schema'

const route = useRoute()
const id = computed(() => String(route.params.id))

const { data: device, error } = await useFetch<Device>(
  () => `/api/devices/${id.value}`,
)

if (!device.value || error.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Device not found',
    fatal: true,
  })
}

const item = computed(() => device.value as Device)

const discount = computed(() =>
  discountPercent(item.value.priceMDL, item.value.oldPriceMDL),
)

const specEntries = computed(() => Object.entries(item.value.specs))

const requestUrl = useRequestURL()
const ogImage = computed(
  () => new URL(item.value.image, requestUrl.origin).href,
)

const seoTitle = computed(() => `${item.value.brand} ${item.value.model}`)
const seoDescription = computed(() => {
  const specs = specEntries.value
    .map(([k, v]) => `${humanizeSpecKey(k)}: ${v}`)
    .join(', ')
  return `${item.value.brand} ${item.value.model} — ${formatPrice(
    item.value.priceMDL,
  )}. ${specs}.`
})

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogImage,
  ogType: 'website',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div class="container">
    <nav class="detail__breadcrumb" aria-label="Breadcrumb">
      <NuxtLink to="/" class="detail__back">← Back to catalog</NuxtLink>
    </nav>

    <article class="detail">
      <div class="detail__media">
        <AppImage
          :src="item.image"
          :alt="`${item.brand} ${item.model}`"
          loading="eager"
          ratio="1 / 1"
        />
        <div class="detail__badges">
          <AppBadge v-if="item.badge" :variant="item.badge" />
          <span v-if="discount" class="detail__discount">−{{ discount }}%</span>
        </div>
      </div>

      <div class="detail__info">
        <p class="detail__brand">{{ item.brand }}</p>
        <h1 class="detail__model">{{ item.model }}</h1>
        <p class="detail__category">{{ item.category }}</p>

        <div class="detail__prices">
          <span class="detail__price">{{ formatPrice(item.priceMDL) }}</span>
          <span v-if="item.oldPriceMDL !== null" class="detail__old-price">
            <span class="visually-hidden">Old price </span>
            {{ formatPrice(item.oldPriceMDL) }}
          </span>
        </div>

        <p
          class="detail__stock"
          :class="item.inStock ? 'detail__stock--in' : 'detail__stock--out'"
        >
          <span class="detail__stock-dot" aria-hidden="true" />
          {{ item.inStock ? 'In stock' : 'Out of stock' }}
        </p>

        <section class="detail__specs" aria-labelledby="specs-heading">
          <h2 id="specs-heading" class="detail__specs-title">Specifications</h2>
          <dl class="detail__specs-list">
            <div
              v-for="[key, value] in specEntries"
              :key="key"
              class="detail__spec-row"
            >
              <dt class="detail__spec-key">{{ humanizeSpecKey(key) }}</dt>
              <dd class="detail__spec-value">{{ value }}</dd>
            </div>
          </dl>
        </section>
      </div>
    </article>
  </div>
</template>

<style scoped lang="scss">
.detail {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
  margin-top: var(--space-4);

  @include desktop {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    align-items: start;
  }

  &__breadcrumb {
    margin-bottom: var(--space-2);
  }

  &__back {
    color: var(--color-primary);
    font-weight: 600;
    font-size: var(--text-sm);

    &:hover {
      text-decoration: underline;
    }

    &:focus-visible {
      outline: var(--focus-ring-width) solid var(--color-focus);
      outline-offset: var(--focus-ring-offset);
      border-radius: var(--radius-sm);
    }
  }

  &__media {
    position: relative;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    padding: var(--space-5);
    box-shadow: var(--shadow-sm);

    @include desktop {
      position: sticky;
      top: calc(var(--space-6) + 3rem);
    }
  }

  &__badges {
    position: absolute;
    top: var(--space-4);
    left: var(--space-4);
    display: flex;
    gap: var(--space-2);
  }

  &__discount {
    display: inline-flex;
    align-items: center;
    padding: 0.15rem var(--space-2);
    border-radius: var(--radius-pill);
    font-size: var(--text-xs);
    font-weight: 700;
    background: var(--color-danger-bg);
    color: var(--color-danger);
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  &__brand {
    color: var(--color-text-muted);
    font-weight: 600;
  }

  &__model {
    font-size: var(--text-2xl);
    color: var(--color-text);
  }

  &__category {
    text-transform: capitalize;
    color: var(--color-text-subtle);
    font-size: var(--text-sm);
  }

  &__prices {
    display: flex;
    align-items: baseline;
    gap: var(--space-3);
    margin-top: var(--space-3);
    flex-wrap: wrap;
  }

  &__price {
    font-size: var(--text-xl);
    font-weight: 800;
    color: var(--color-text);
  }

  &__old-price {
    color: var(--color-text-subtle);
    text-decoration: line-through;
  }

  &__stock {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    font-weight: 600;
    margin-top: var(--space-2);

    &--in {
      color: var(--color-success);
    }

    &--out {
      color: var(--color-danger);
    }
  }

  &__stock-dot {
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: currentColor;
  }

  &__specs {
    margin-top: var(--space-5);
  }

  &__specs-title {
    font-size: var(--text-lg);
    color: var(--color-text);
    margin-bottom: var(--space-3);
  }

  &__specs-list {
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    overflow: hidden;
    background: var(--color-surface);
  }

  &__spec-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-3);
    padding: var(--space-3) var(--space-4);

    &:not(:last-child) {
      border-bottom: 1px solid var(--color-border);
    }
  }

  &__spec-key {
    color: var(--color-text-muted);
    font-weight: 600;
  }

  &__spec-value {
    color: var(--color-text);
    margin: 0;
  }
}
</style>
