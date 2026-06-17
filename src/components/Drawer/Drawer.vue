<script setup lang="ts">
// ---------------------------------------------------------------------------
// Drawer — slides in from the right on desktop, fullscreen on mobile.
// ---------------------------------------------------------------------------

import { onBeforeUnmount, watch } from "vue";

const props = defineProps<{
  modelValue: boolean;
  /** Accessible label for the dialog. */
  ariaLabel?: string;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
}>();

// ── Open / close ────────────────────────────────────────────────────────

function open() {
  document.body.style.overflow = "hidden";
  document.addEventListener("keydown", onKeyDown);
}

function close() {
  document.body.style.overflow = "";
  document.removeEventListener("keydown", onKeyDown);
  emit("update:modelValue", false);
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === "Escape") close();
}

watch(
  () => props.modelValue,
  (v) => (v ? open() : close()),
  { immediate: true },
);

onBeforeUnmount(() => close());

// ── Focus trap (basic) ──────────────────────────────────────────────────

function onBackdropClick(e: MouseEvent) {
  if (e.target === e.currentTarget) close();
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="modelValue" class="drawer-backdrop" @click="onBackdropClick">
        <div
          class="drawer-panel"
          role="dialog"
          aria-modal="true"
          :aria-label="ariaLabel ?? 'Drawer'"
        >
          <button type="button" class="drawer-close" aria-label="Cerrar" @click="close">×</button>
          <div class="drawer-body">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* ── Backdrop ─────────────────────────────────────────────────────────── */

.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  justify-content: flex-end;
  background: rgba(0, 0, 0, 0.3);
}

/* ── Panel ────────────────────────────────────────────────────────────── */

.drawer-panel {
  position: relative;
  width: 250px;
  max-width: 100%;
  height: 100%;
  background: var(--card);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.drawer-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--muted-foreground);
  cursor: pointer;
  line-height: 1;
  padding: 0;
  z-index: 1;
}

.drawer-close:hover {
  color: var(--foreground);
}

.drawer-body {
  flex: 1;
  padding: 1rem;
}

/* ── Transition ───────────────────────────────────────────────────────── */

.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.2s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-enter-active .drawer-panel,
.drawer-leave-active .drawer-panel {
  transition: transform 0.2s ease;
}

.drawer-enter-from .drawer-panel {
  transform: translateX(100%);
}

.drawer-leave-to .drawer-panel {
  transform: translateX(100%);
}

/* ── Mobile: fullscreen ───────────────────────────────────────────────── */

@media (max-width: 767px) {
  .drawer-panel {
    width: 100%;
  }
}
</style>
