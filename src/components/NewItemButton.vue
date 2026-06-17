<script setup lang="ts">
// ---------------------------------------------------------------------------
// NewItemButton — pill button on desktop, FAB on mobile.
// ---------------------------------------------------------------------------

defineProps<{
  /** Text shown on desktop (pill). */
  label: string;
  /** Icon shown on mobile (FAB). Defaults to '+' if omitted. */
  icon?: string;
}>();

const emit = defineEmits<{
  click: [];
}>();
</script>

<template>
  <button
    type="button"
    class="btn btn-primary new-btn"
    :aria-label="label"
    @click="emit('click')"
  >
    <span class="new-btn-label">{{ label }}</span>
    <span class="new-btn-icon" aria-hidden="true">{{ icon ?? '+' }}</span>
  </button>
</template>

<style scoped>
.new-btn {
  gap: 0.35rem;
  flex-shrink: 0;
}

.new-btn:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}

.new-btn-icon {
  display: none;
}

@media (max-width: 767px) {
  .new-btn {
    position: fixed;
    bottom: 1.5rem;
    right: 1.5rem;
    z-index: 100;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    padding: 0;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }

  .new-btn-label { display: none; }
  .new-btn-icon {
    display: inline;
    font-size: 1.5rem;
    line-height: 1;
  }
}
</style>
