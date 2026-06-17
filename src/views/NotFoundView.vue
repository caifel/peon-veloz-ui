<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <article>
    <header>
      <hgroup>
        <h2>404 — Página no encontrada</h2>
        <p>El recurso solicitado no existe.</p>
      </hgroup>
    </header>
    <p>
      <RouterLink to="/" role="button" class="secondary">
        &larr; Volver al inicio
      </RouterLink>
    </p>
  </article>
</template>
