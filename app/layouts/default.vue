<script setup>
import SiteHeader from '@/components/layout/SiteHeader.vue'
</script>

<template>
  <div>
    <a class="skip-link" href="#main-content">رفتن به محتوای اصلی</a>
    <SiteHeader />
    <slot />
  </div>
</template>
