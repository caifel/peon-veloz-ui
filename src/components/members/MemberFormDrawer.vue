<script setup lang="ts">
// ---------------------------------------------------------------------------
// MemberFormDrawer — creation form for members inside a Drawer.
// ---------------------------------------------------------------------------

import { reactive, ref, watch } from "vue";
import Drawer from "@/components/Drawer/Drawer.vue";
import { createUser } from "@/api/services/users";
import type { ApiError } from "@/api/client";

const props = defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  "update:open": [value: boolean];
  created: [];
}>();

// ── Form state ──────────────────────────────────────────────────────────

const form = reactive({
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
});

const submitting = ref(false);
const error = ref<string | null>(null);

function resetForm() {
  form.firstName = "";
  form.lastName = "";
  form.phone = "";
  form.email = "";
  error.value = null;
}

watch(
  () => props.open,
  (v) => {
    if (v) resetForm();
  },
);

async function handleSubmit() {
  if (submitting.value) return;
  submitting.value = true;
  error.value = null;

  try {
    await createUser({
      firstName: form.firstName,
      lastName: form.lastName,
      phone: form.phone,
      role: "member",
      ...(form.email ? { email: form.email } : {}),
    });
    emit("created");
    emit("update:open", false);
  } catch (err: unknown) {
    const apiErr = err as ApiError;
    error.value = apiErr.message || "Error al crear miembro.";
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <Drawer
    :model-value="open"
    ariaLabel="Nuevo miembro"
    @update:model-value="emit('update:open', $event)"
  >
    <h2>Nuevo miembro</h2>
      <p>Completa los datos para registrar al miembro.</p>

      <form @submit.prevent="handleSubmit" class="member-form">
        <label for="mem-firstName" data-required>Nombre</label>
        <input
          id="mem-firstName"
          v-model="form.firstName"
          type="text"
          required
          :disabled="submitting"
        />

        <label for="mem-lastName" data-required>Apellido</label>
        <input
          id="mem-lastName"
          v-model="form.lastName"
          type="text"
          required
          :disabled="submitting"
        />

        <label for="mem-phone" data-required>Teléfono</label>
        <input
          id="mem-phone"
          v-model="form.phone"
          type="tel"
          required
          :disabled="submitting"
        />

        <label for="mem-email">Email</label>
        <input
          id="mem-email"
          v-model="form.email"
          type="email"
          :disabled="submitting"
        />

        <p v-if="error" class="form-error">{{ error }}</p>

        <footer class="form-actions">
          <button
            type="button"
            class="btn btn-secondary"
            @click="emit('update:open', false)"
          >
            Cancelar
          </button>
          <button type="submit" class="btn btn-primary" :disabled="submitting">
            Guardar
          </button>
        </footer>
      </form>
  </Drawer>
</template>

<style scoped>
.member-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.5rem;
}

label {
  font-size: var(--text-xs);
  font-weight: 500;
  color: var(--muted-foreground);
}

.form-error {
  font-size: var(--text-xs);
  color: var(--destructive);
  margin: 0;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
}
</style>
