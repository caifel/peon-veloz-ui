<script setup lang="ts">
// ---------------------------------------------------------------------------
// SearchInput — search field with debounce, visually consistent with the
// FilterChips / SortDropdown toolbar.
// ---------------------------------------------------------------------------

import { ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    modelValue: string;
    placeholder?: string;
    debounceMs?: number;
    disabled?: boolean;
  }>(),
  { placeholder: "Buscar…", debounceMs: 300, disabled: false },
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const inputValue = ref(props.modelValue);
let timer: ReturnType<typeof setTimeout> | null = null;

watch(inputValue, (val) => {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => emit("update:modelValue", val), props.debounceMs);
});

watch(
  () => props.modelValue,
  (val) => {
    inputValue.value = val;
  },
);

function clear() {
  inputValue.value = "";
  if (timer) clearTimeout(timer);
  emit("update:modelValue", "");
}
</script>

<template>
  <div class="search-wrapper">
    <input
      v-model="inputValue"
      type="text"
      class="search-input"
      :placeholder="placeholder"
      :disabled="disabled"
      aria-label="Buscar estudiantes"
    />
    <button
      v-if="inputValue"
      type="button"
      class="search-clear"
      aria-label="Limpiar búsqueda"
      @click="clear"
    >
      ×
    </button>
  </div>
</template>

<style scoped>
.search-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 100%;
}

.search-input {
  appearance: none;
  box-sizing: border-box;
  height: var(--size-control);
  font-family: inherit;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--foreground);
  background: var(--muted);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 0.35rem 2rem 0.35rem 0.75rem;
  line-height: 1.4;
  width: 100%;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;
}

.search-input::placeholder {
  color: var(--muted-foreground);
  font-weight: 400;
}

.search-input:hover:not(:disabled) {
  background: var(--muted-hover);
}

.search-input:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
  border-color: var(--primary);
}

.search-clear {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  right: 0.6rem;
  background: none;
  border: none;
  padding: 0;
  color: var(--muted-foreground);
  font-size: 1rem;
  line-height: 1;
  cursor: pointer;
}

.search-clear:hover {
  color: var(--foreground);
}

@media (max-width: 767px) {
  .search-wrapper {
    width: 100%;
  }
}
</style>
