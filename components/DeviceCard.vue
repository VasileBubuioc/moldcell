<script setup lang="ts">
import type { Device } from "~/shared/schema";

const props = withDefaults(
  defineProps<{
    device: Device;
    imageLoading?: "lazy" | "eager";
    headingLevel?: "h2" | "h3";
  }>(),
  {
    imageLoading: "lazy",
    headingLevel: "h3",
  },
);

const to = computed(() => `/devices/${props.device.id}`);
const discount = computed(() =>
  discountPercent(props.device.priceMDL, props.device.oldPriceMDL),
);
const ariaLabel = computed(() => {
  const stock = props.device.inStock ? "in stock" : "out of stock";
  return `${props.device.brand} ${props.device.model}, ${formatPrice(
    props.device.priceMDL,
  )}, ${stock}. View details.`;
});
</script>

<template>
  <article class="device-card">
    <NuxtLink class="device-card__link" :to="to" :aria-label="ariaLabel">
      <div class="device-card__media">
        <slot name="media">
          <AppImage
            :src="device.image"
            :alt="`${device.brand} ${device.model}`"
            :loading="imageLoading"
          />
        </slot>

        <div class="device-card__badges">
          <slot name="badge">
            <AppBadge v-if="device.badge" :variant="device.badge" />
          </slot>
          <span
            v-if="discount"
            class="device-card__discount"
            :aria-label="`${discount} percent off`"
          >
            −{{ discount }}%
          </span>
        </div>
      </div>

      <div class="device-card__body">
        <p class="device-card__brand">{{ device.brand }}</p>

        <component :is="headingLevel" class="device-card__model">
          {{ device.model }}
        </component>

        <p class="device-card__category">{{ device.category }}</p>

        <div class="device-card__prices">
          <span class="device-card__price">
            {{ formatPrice(device.priceMDL) }}
          </span>
          <span
            v-if="device.oldPriceMDL !== null"
            class="device-card__old-price"
          >
            <span class="visually-hidden">Old price </span>
            {{ formatPrice(device.oldPriceMDL) }}
          </span>
        </div>

        <p
          class="device-card__stock"
          :class="{
            'device-card__stock--in': device.inStock,
            'device-card__stock--out': !device.inStock,
          }"
        >
          <span class="device-card__stock-dot" aria-hidden="true" />
          {{ device.inStock ? "In stock" : "Out of stock" }}
        </p>

        <slot name="footer" />
      </div>
    </NuxtLink>
  </article>
</template>

<style scoped lang="scss">
.device-card {
  height: 100%;
  width: 100%;

  &__link {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: var(--shadow-sm);
    transition:
      transform var(--transition-base),
      box-shadow var(--transition-base),
      border-color var(--transition-base);

    &:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-md);
      border-color: var(--color-border-strong);
    }

    &:focus-visible {
      outline: var(--focus-ring-width) solid var(--color-focus);
      outline-offset: var(--focus-ring-offset);
    }
  }

  &__media {
    position: relative;
    padding: var(--space-4);
    background: var(--color-surface-sunken);
  }

  &__badges {
    position: absolute;
    top: var(--space-3);
    left: var(--space-3);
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

  &__body {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    padding: var(--space-4);
    flex: 1;
  }

  &__brand {
    font-size: var(--text-sm);
    color: var(--color-text-muted);
    font-weight: 600;
  }

  &__model {
    font-size: var(--text-lg);
    font-weight: 700;
    color: var(--color-text);
    overflow-wrap: break-word;
  }

  &__category {
    font-size: var(--text-xs);
    text-transform: capitalize;
    color: var(--color-text-subtle);
  }

  &__prices {
    display: flex;
    align-items: baseline;
    gap: var(--space-2);
    margin-top: var(--space-2);
    flex-wrap: wrap;
  }

  &__price {
    font-size: var(--text-lg);
    font-weight: 800;
    color: var(--color-text);
  }

  &__old-price {
    font-size: var(--text-sm);
    color: var(--color-text-subtle);
    text-decoration: line-through;
  }

  &__stock {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    margin-top: var(--space-2);
    font-size: var(--text-sm);
    font-weight: 600;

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
}
</style>
