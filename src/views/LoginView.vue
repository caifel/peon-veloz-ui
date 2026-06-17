<script setup lang="ts">
import { ref } from 'vue'
import { lichessAuthUrl } from '@/api/services/auth'

const submitting = ref(false)

function handleClick() {
  submitting.value = true
}
</script>

<template>
  <div class="login-card">
    <a
      :href="lichessAuthUrl()"
      class="btn btn-primary login-btn"
      :class="{ 'login-btn--submitting': submitting }"
      @click="handleClick"
    >
      <img src="/pawn.svg" alt="" class="login-pawn" aria-hidden="true" />
      Continuar con Lichess
    </a>
  </div>
</template>

<style scoped>
.login-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  width: 100%;
  max-width: 400px;
  padding: 2rem;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
}

.login-btn {
  width: 100%;
  gap: 0.5rem;
  font-family: 'Roboto', sans-serif;
  font-weight: 300;
  font-size: 1.125rem;
  padding: 0 1.5rem;
  height: 3.25rem;
}

.login-btn--submitting {
  pointer-events: none;
  opacity: 0.6;
}

.login-pawn {
  width: 1.5rem;
  height: 1.5rem;
}
</style>
