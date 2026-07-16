<script setup lang="ts">
useTheme();

useHead({
  titleTemplate: (title) =>
    title ? `${title} · Device Catalog` : "Device Catalog",
});
</script>

<template>
  <div>
    <a class="skip-link" href="#main">Skip to content</a>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
