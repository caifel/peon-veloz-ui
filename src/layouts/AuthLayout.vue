<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'

const route = useRoute()
const isCompleteProfile = computed(() => route.name === 'complete-profile')
</script>

<template>
  <div class="auth-shell">
    <template v-if="!isCompleteProfile">
      <div class="auth-brand">
        <img src="/logo.svg" alt="Logo" class="auth-logo" />
        <h1 class="auth-name">Peón Veloz</h1>
        <p class="auth-subtitle">Inicia de forma segura utilizando<br>tu cuenta de Lichess</p>
      </div>

      <hr class="auth-divider" />
    </template>

    <RouterView />

    <p v-if="!isCompleteProfile" class="auth-legal">
      <a href="#">Condiciones</a>
      <span aria-hidden="true">·</span>
      <a href="#">Privacidad</a>
    </p>
  </div>
</template>

<style scoped>
.auth-shell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  min-height: 100dvh;
  padding: 8vh 1rem 2rem;
  background: var(--background);
}

.auth-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  max-width: 400px;
  padding: 2.5rem 2rem;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  text-align: center;
}

.auth-logo {
  width: 56px;
  height: 56px;
}

.auth-name {
  font-family: 'Noto Sans', sans-serif;
  font-weight: 700;
  font-size: 1.75rem;
  color: var(--foreground);
  margin: 0;
}

.auth-subtitle {
  font-size: var(--text-sm);
  color: var(--muted-foreground);
  margin: 0;
}

.auth-divider {
  max-width: 350px;
  width: 100%;
  border: none;
  border-top: 0.5px solid var(--border);
  margin: 1rem;
}

.auth-legal {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: var(--text-sm);
  color: var(--muted-foreground);
  margin: 0;
}

.auth-legal a {
  color: var(--muted-foreground);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.auth-legal a:hover {
  color: var(--foreground);
}
</style>
