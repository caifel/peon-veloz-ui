<script setup lang="ts">
// ---------------------------------------------------------------------------
// ErrorAlert — styled error banner with retry action.
// Uses `role="alert"` so screen readers announce it immediately.
// ---------------------------------------------------------------------------

defineProps<{
  message: string;
}>();

const emit = defineEmits<{
  retry: [];
}>();
</script>

<template>
  <div class="error-alert" role="alert">
    <p class="error-message">{{ message }}</p>
    <button type="button" class="btn error-retry" @click="emit('retry')" aria-label="Reintentar">
      ↻
    </button>
  </div>
</template>

<style scoped>
.error-alert {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem;
  margin-top: 1rem;
  border: 1px solid var(--destructive);
  border-radius: var(--radius-sm);
  background: var(--destructive-bg);
  text-align: center;
}

.error-message {
  margin: 0;
  font-size: 1rem;
  color: var(--destructive);
  line-height: 1.5;
}

.error-retry {
  background: transparent;
  color: var(--destructive);
  border-color: var(--destructive);
  font-size: 1rem;
  padding: 0.4rem 1rem;
  border-radius: 6px;
  transition: background-color 0.2s;
}

.error-retry:hover {
  background: var(--destructive-bg);
}
</style>
