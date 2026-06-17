<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const auth = useAuthStore()

const layout = computed(() => route.matched[0]?.meta.layout ?? DefaultLayout)
const showLoader = computed(() => (auth.isLoading && !auth.isInitialized) || !route.matched[0])
</script>

<template>
  <div v-if="showLoader" class="app-loader">
    <img src="/logo.svg" alt="Logo" class="app-loader-logo" />
  </div>
  <component :is="layout" v-else />
</template>

<style scoped>
.app-loader {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100dvh;
  background: var(--background);
}

.app-loader-logo {
  width: 56px;
  height: 56px;
}
</style>
