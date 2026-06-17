<script setup lang="ts" generic="T extends string | number | boolean | null">
// ---------------------------------------------------------------------------
// FilterChips — a row of pill-shaped toggle buttons for filtering.
// Each chip is independently focusable with Tab and toggleable with Space.
// Multiple FilterChips groups can coexist for multi-dimensional filters.
// ---------------------------------------------------------------------------

defineProps<{
  /** Currently selected value (supports v-model). */
  modelValue: T;
  /** Available filter options. */
  options: { label: string; value: T }[];
  /** Accessible label for the filter group. */
  label: string;
  /** Disable all chips (e.g. during loading or refetch). */
  disabled?: boolean;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: T];
}>();
</script>

<template>
  <fieldset class="filter-chips" :aria-label="label">
    <button
      v-for="opt in options"
      :key="String(opt.value)"
      type="button"
      class="chip"
      :class="{ selected: modelValue === opt.value }"
      :aria-pressed="modelValue === opt.value"
      :disabled="disabled"
      @click="disabled || emit('update:modelValue', opt.value as T)"
    >
      <span>{{ opt.label }}</span>
    </button>
  </fieldset>
</template>

<style scoped>
.filter-chips {
  display: flex;
  flex-wrap: nowrap;
  gap: 0.5rem;
  border: none;
  padding: 0;
  margin: 0;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: var(--size-control);
  box-sizing: border-box;
  padding: 0.35rem 0.9rem;
  border-radius: var(--radius-sm);
  font-size: var(--text-sm);
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  user-select: none;
  transition:
    background-color 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease;

  color: var(--foreground);
  background: var(--muted);
  border: 1px solid var(--border);
}

.chip:hover {
  background: var(--muted-hover);
}

.chip:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}

/* Override browser default disabled styling — looks identical to normal state. */
.chip:disabled {
  opacity: 1;
  color: var(--foreground);
  background: var(--muted);
}

.chip.selected {
  color: var(--primary-foreground);
  background: var(--primary);
  border-color: var(--primary);
  box-shadow: 0 0 0 2px rgba(122, 162, 247, 0.25);
}

@media (max-width: 767px) {
  .filter-chips {
    width: 100%;
    min-width: 0;
  }

  .chip {
    flex: 1;
    justify-content: center;
  }
}
</style>
