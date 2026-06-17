<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import type { ApiError } from '@/api/client'

const router = useRouter()
const auth = useAuthStore()

const form = reactive({
  firstName: '',
  lastName: '',
  phone: '',
  birthDate: '',
  gender: '',
})

const submitting = ref(false)
const error = ref<string | null>(null)

function validate(): string | null {
  if (!form.firstName.trim()) return 'El nombre es obligatorio.'
  if (!form.lastName.trim()) return 'El apellido es obligatorio.'
  if (!form.phone.trim()) return 'El teléfono es obligatorio.'
  return null
}

async function handleSubmit() {
  if (submitting.value) return

  const validationError = validate()
  if (validationError) {
    error.value = validationError
    return
  }

  submitting.value = true
  error.value = null

  try {
    await auth.completeProfile({
      firstName: form.firstName,
      lastName: form.lastName,
      phone: form.phone,
      ...(form.birthDate ? { birthDate: form.birthDate } : {}),
      ...(form.gender ? { gender: form.gender } : {}),
    })
    router.push({ name: 'members' })
  } catch (err: unknown) {
    submitting.value = false
    const apiErr = err as ApiError
    error.value = apiErr.message || 'Error al guardar el perfil. Intenta de nuevo.'
  }
}
</script>

<template>
  <div class="profile-card">
    <h2>Completa tu perfil</h2>
    <p class="profile-subtitle">Necesitamos algunos datos para continuar</p>

    <form @submit.prevent="handleSubmit" class="profile-form" novalidate>
      <label>
        <span data-required>Nombre</span>
        <input v-model="form.firstName" type="text" :disabled="submitting" autocomplete="given-name" />
      </label>

      <label>
        <span data-required>Apellido</span>
        <input v-model="form.lastName" type="text" :disabled="submitting" autocomplete="family-name" />
      </label>

      <label>
        <span data-required>Teléfono</span>
        <input v-model="form.phone" type="tel" :disabled="submitting" autocomplete="tel" />
      </label>

      <label>
        Fecha de nacimiento
        <input v-model="form.birthDate" type="date" :disabled="submitting" autocomplete="bday" />
      </label>

      <label>
        Género
        <select v-model="form.gender" :disabled="submitting">
          <option value="male">Masculino</option>
          <option value="female">Femenino</option>
        </select>
      </label>

      <p v-if="error" class="profile-error">{{ error }}</p>

      <button
        type="submit"
        class="btn btn-primary profile-submit"
        :disabled="submitting"
      >
        {{ submitting ? 'Guardando…' : 'Continuar' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.profile-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 400px;
  padding: 2.5rem 2rem;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
}

h2 {
  margin: 0;
}

.profile-subtitle {
  font-size: var(--text-sm);
  color: var(--muted-foreground);
  margin: 0.25rem 0 1.5rem;
}

.profile-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: var(--text-xs);
  font-weight: 500;
  color: var(--muted-foreground);
}

.profile-error {
  font-size: var(--text-xs);
  color: var(--destructive);
  margin: 0;
}

.profile-submit {
  font-family: 'Roboto', sans-serif;
  font-weight: 300;
  font-size: 1rem;
  padding: 0 1.5rem;
  margin-top: 0.5rem;
}
</style>
