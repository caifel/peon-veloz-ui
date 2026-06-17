<script setup lang="ts">
// ---------------------------------------------------------------------------
// LoadingBar — subtle indeterminate progress bar.
// Uses Vue <Transition> for smooth enter/leave without artificial delays.
// ---------------------------------------------------------------------------

defineProps<{
  active: boolean;
}>();
</script>

<template>
  <Transition name="loading-bar">
    <progress v-if="active" />
  </Transition>
</template>

<style scoped>
progress {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  border-radius: 0;
  margin-bottom: 0;
  z-index: 2;
}

.loading-bar-enter-active,
.loading-bar-leave-active {
  transition: opacity 0.2s ease;
}

.loading-bar-enter-from,
.loading-bar-leave-to {
  opacity: 0;
}

progress:indeterminate {
  animation: progress-indeterminate 1.5s ease-in-out infinite;
}

@keyframes progress-indeterminate {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
