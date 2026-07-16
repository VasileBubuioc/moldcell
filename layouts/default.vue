<script setup lang="ts"></script>

<template>
  <div class="layout">
    <header class="layout__header">
      <div class="container layout__header-inner">
        <NuxtLink to="/" class="layout__brand">
          <span>Device Catalog</span>
        </NuxtLink>
        <nav class="layout__nav" aria-label="Primary">
          <ThemeToggle />
        </nav>
      </div>
    </header>

    <main id="main" class="layout__main">
      <slot />
    </main>
  </div>
</template>

<style scoped lang="scss">
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  &__header {
    position: sticky;
    top: 0;
    z-index: 20;
    background: color-mix(in srgb, var(--color-surface) 88%, transparent);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--color-border);
  }

  &__header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    padding-block: var(--space-3);
  }

  &__brand {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    font-weight: 800;
    font-size: var(--text-lg);
    color: var(--color-text);

    &:focus-visible {
      outline: var(--focus-ring-width) solid var(--color-focus);
      outline-offset: var(--focus-ring-offset);
      border-radius: var(--radius-sm);
    }
  }

  &__brand-mark {
    color: var(--color-primary);
  }

  &__main {
    flex: 1;
    padding-block: var(--space-6);
  }
}
</style>
