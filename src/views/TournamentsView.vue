<script setup lang="ts">
import { onMounted } from "vue";
import * as tournamentsService from "@/api/services/tournaments";
import DataGrid from "@/components/DataGrid.vue";
import { useApi } from "@/composables/useApi";
import { mapTournamentListItem } from "@/mappers/tournaments";

const {
  data: tournaments,
  isLoading,
  error,
  execute: fetchTournaments,
} = useApi(
  () => tournamentsService.getTournaments().then((r) => r.data.map(mapTournamentListItem)),
  "Error al cargar torneos.",
);

onMounted(() => fetchTournaments());

const columns = [
  { key: "name", label: "Nombre" },
  { key: "categoryLabel", label: "Categoría" },
  { key: "systemLabel", label: "Sistema" },
  { key: "rounds", label: "Rondas" },
  { key: "startDate", label: "Fecha" },
];
</script>

<template>
  <hgroup>
    <h2>Torneos</h2>
    <p>Gestiona los torneos y competiciones.</p>
  </hgroup>

  <p v-if="isLoading" aria-busy="true">Cargando torneos…</p>
  <p v-else-if="error" class="text-destructive">{{ error }}</p>
  <p v-else-if="!tournaments || tournaments.length === 0">
    <em>No se encontraron torneos.</em>
  </p>

  <DataGrid
    v-else
    :items="tournaments"
    :columns="columns"
    key-field="id"
    grid-columns="2fr 1fr 1fr 100px 140px"
  />
</template>
