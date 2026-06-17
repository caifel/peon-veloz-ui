<script setup lang="ts" generic="T extends string">
// ---------------------------------------------------------------------------
// SortDropdown — pill-styled <select> with label, visually consistent with
// FilterChips. Options include sort direction (e.g. "Nombre (A-Z)").
// ---------------------------------------------------------------------------

const props = defineProps<{
  modelValue: T;
  options: { label: string; value: T }[];
  /** Optional label rendered before the dropdown (e.g. "Ordenar por"). */
  label?: string;
  /** Disable the select (e.g. during loading or refetch). */
  disabled?: boolean;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: T];
}>();

function onChange(event: Event) {
  if (props.disabled) return;
  const target = event.target as HTMLSelectElement;
  emit("update:modelValue", target.value as T);
}
</script>

<template>
  <div class="sort-dropdown">
    <label v-if="label" class="sort-label">{{ label }}</label>
    <select
      :value="modelValue"
      :disabled="disabled"
      class="sort-select"
      @change="onChange"
    >
      <option
        v-for="opt in options"
        :key="opt.value"
        :value="opt.value"
      >
        {{ opt.label }}
      </option>
    </select>
  </div>
</template>

<style scoped>
/* ---------------------------------------------------------------------------
 * Container
 * --------------------------------------------------------------------------- */

.sort-dropdown {
  display: inline-flex;
  align-items: baseline;
  gap: 0.5rem;
  flex-shrink: 0;
}

.sort-label {
  font-size: var(--text-xs);
  font-weight: 400;
  color: var(--muted-foreground);
  white-space: nowrap;
}

/* ---------------------------------------------------------------------------
 * Select — inherits base styles from base.css, only adds interactions
 * --------------------------------------------------------------------------- */

.sort-select {
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;
}

.sort-select:hover {
  background: var(--muted-hover);
}

/* Keep disabled visually identical to normal state (matches FilterChips). */
.sort-select:disabled {
  opacity: 1;
  color: var(--foreground);
  background: var(--muted);
  cursor: default;
}

@media (max-width: 767px) {
  .sort-dropdown {
    display: flex;
    width: 100%;
  }

  .sort-select {
    width: 100%;
  }
}
</style>
