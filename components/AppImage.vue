<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src: string
    alt: string
    loading?: 'lazy' | 'eager'
    ratio?: string
  }>(),
  {
    loading: 'lazy',
    ratio: '4 / 3',
  },
)

const failed = ref(false)
watch(
  () => props.src,
  () => {
    failed.value = false
  },
)
</script>

<template>
  <div class="app-image" :style="{ aspectRatio: ratio }">
    <img
      v-if="!failed"
      :src="src"
      :alt="alt"
      :loading="loading"
      decoding="async"
      class="app-image__img"
      @error="failed = true"
    />
    <div v-else class="app-image__fallback" role="img" :aria-label="alt">
      <svg
        viewBox="0 0 24 24"
        width="40"
        height="40"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="8.5" cy="9.5" r="1.5" />
        <path d="M21 16l-5-5L5 20" />
      </svg>
    </div>
  </div>
</template>

<style scoped lang="scss">
.app-image {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: var(--color-surface-sunken);

  &__img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  &__fallback {
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--color-text-subtle);
  }
}
</style>
