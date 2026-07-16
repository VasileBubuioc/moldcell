<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.statusCode === 404)

const title = computed(() =>
  isNotFound.value ? 'Device not found' : 'Something went wrong',
)
const message = computed(() =>
  isNotFound.value
    ? 'The device you are looking for does not exist or may have been removed.'
    : props.error.statusMessage || 'An unexpected error occurred.',
)

useHead({ title: title.value })

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <NuxtLayout>
    <div class="container">
      <section class="error" role="alert" aria-labelledby="error-title">
        <p class="error__code">{{ error.statusCode }}</p>
        <h1 id="error-title" class="error__title">{{ title }}</h1>
        <p class="error__message">{{ message }}</p>
        <button type="button" class="btn btn--primary" @click="goHome">
          Back to catalog
        </button>
      </section>
    </div>
  </NuxtLayout>
</template>

<style scoped lang="scss">
.error {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-3);
  padding-block: var(--space-7);

  &__code {
    font-size: var(--text-2xl);
    font-weight: 800;
    color: var(--color-primary);
  }

  &__title {
    font-size: var(--text-xl);
    color: var(--color-text);
  }

  &__message {
    color: var(--color-text-muted);
    max-width: 42ch;
  }
}
</style>
