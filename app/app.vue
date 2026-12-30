<script setup lang="ts">
//import { N } from 'vue-router/dist/index-BQLwgiyK.js';

useHead({
  link: [
    { rel: 'preconnect', href: 'https://googleapis.com' },
    { rel: 'preconnect', href: 'https://gstatic.com', crossorigin: '' },
    {
      rel: 'stylesheet',
      href: 'https://googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap',
    },
  ],
});
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
