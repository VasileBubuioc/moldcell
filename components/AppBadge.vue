<script setup lang="ts">
import type { Badge } from '~/shared/schema'

const props = defineProps<{
  variant: Badge
}>()

const LABELS: Record<Badge, string> = {
  new: 'New',
  sale: 'Sale',
  top: 'Top',
}

const label = computed(() => LABELS[props.variant])
</script>

<template>
  <span class="badge" :class="`badge--${variant}`">
    <slot>{{ label }}</slot>
  </span>
</template>

<style scoped lang="scss">
.badge {
  display: inline-flex;
  align-items: center;
  padding: 0.15rem var(--space-2);
  border-radius: var(--radius-pill);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  line-height: 1.4;

  background: var(--badge-bg, var(--color-surface-sunken));
  color: var(--badge-text, var(--color-text));

  &--new {
    --badge-bg: var(--badge-new-bg);
    --badge-text: var(--badge-new-text);
  }

  &--sale {
    --badge-bg: var(--badge-sale-bg);
    --badge-text: var(--badge-sale-text);
  }

  &--top {
    --badge-bg: var(--badge-top-bg);
    --badge-text: var(--badge-top-text);
  }
}
</style>
