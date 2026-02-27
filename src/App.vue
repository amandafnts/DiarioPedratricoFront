<template>
  <div id="app" class="min-h-screen bg-gray-100">
    <RouterView v-slot="{ Component, route }">
      <component :is="Component" :key="route.path" />
    </RouterView>
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
</script>
