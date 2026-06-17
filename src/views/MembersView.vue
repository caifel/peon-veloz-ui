<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";

import type { GetUsersParams } from "@/api/services/users";
import * as usersService from "@/api/services/users";

import { useApi } from "@/composables/useApi";

import DataGrid from "@/components/DataGrid.vue";
import ErrorAlert from "@/components/ErrorAlert.vue";
import FilterChips from "@/components/FilterChips.vue";
import NewItemButton from "@/components/NewItemButton.vue";
import Pagination from "@/components/Pagination/Pagination.vue";
import SearchInput from "@/components/SearchInput.vue";
import SortDropdown from "@/components/SortDropdown.vue";
import MemberFormDrawer from "@/components/members/MemberFormDrawer.vue";

import { mapMemberListItem, type MemberViewItem } from "@/mappers/members";

// ---------------------------------------------------------------------------
// Filter, sort & page state
// ---------------------------------------------------------------------------

const activeFilter = ref<boolean | null>(true);
const sortBy = ref<"firstName:asc" | "firstName:desc" | "birthDate:asc" | "birthDate:desc">(
  "firstName:asc",
);
const page = ref(1);
const searchQuery = ref("");
const showCreateDrawer = ref(false);
const paginationMeta = ref({ page: 1, total: 0, totalPages: 0 });

// ---------------------------------------------------------------------------
// API integration — re-fetch on any param change
// ---------------------------------------------------------------------------

function buildParams(): GetUsersParams {
  const params: GetUsersParams = { page: String(page.value), role: "member" };
  if (activeFilter.value !== null) params.isActive = String(activeFilter.value); // Note: users endpoint doesn't support isActive filter, left as reference
  const [field, order] = sortBy.value.split(":");
  params.sort = field;
  params.order = order;
  if (searchQuery.value) params.search = searchQuery.value;
  return params;
}

const {
  data: members,
  isLoading,
  isRefetching,
  error,
  execute: fetchMembers,
} = useApi(
  () =>
    usersService.getUsers(buildParams()).then((r) => {
      paginationMeta.value = r.meta;
      return r.data.map(mapMemberListItem);
    }),
  "Error al cargar miembros.",
);

const isBusy = computed(() => isLoading.value || isRefetching.value);

const emptyMessage = computed(() =>
  activeFilter.value !== null
    ? "No hay miembros que coincidan con el filtro."
    : "No se encontraron miembros.",
);

// Reset page to 1 when filter, sort or search changes, then re-fetch.
watch([activeFilter, sortBy, searchQuery], () => {
  if (page.value !== 1) {
    page.value = 1;
  } else {
    fetchMembers();
  }
});

// Re-fetch on page change
watch(page, () => fetchMembers());

// Initial fetch
onMounted(() => fetchMembers());

// ---------------------------------------------------------------------------
// Static options
// ---------------------------------------------------------------------------

const activeFilterOptions: { label: string; value: boolean | null }[] = [
  { label: "Todos", value: null },
  { label: "Activos", value: true },
  { label: "Inactivos", value: false },
];

const sortOptions = [
  { label: "Nombre (A-Z)", value: "firstName:asc" as const },
  { label: "Nombre (Z-A)", value: "firstName:desc" as const },
  { label: "Edad (menor a mayor)", value: "birthDate:desc" as const },
  { label: "Edad (mayor a menor)", value: "birthDate:asc" as const },
];

const columns = [
  { key: "fullName", label: "Nombre" },
  { key: "phone", label: "Teléfono" },
  { key: "lichessUsername", label: "Lichess" },
  { key: "age", label: "Edad" },
  { key: "activeLabel", label: "Estado" },
];

function rowClass(item: MemberViewItem): string | undefined {
  return item.isActive ? undefined : "inactive";
}
</script>

<template>
  <div class="header-row">
    <hgroup>
      <h2>Miembros</h2>
      <p>Gestiona los miembros registrados.</p>
    </hgroup>
    <NewItemButton label="Nuevo miembro" @click="showCreateDrawer = true" />
  </div>

  <MemberFormDrawer v-model:open="showCreateDrawer" @created="fetchMembers" />

  <ErrorAlert v-if="error" :message="error" @retry="fetchMembers" />

  <template v-else>
    <DataGrid
      :items="members ?? []"
      :columns="columns"
      :loading="isLoading"
      :refetching="isRefetching"
      :row-class="rowClass"
      key-field="id"
      grid-columns="2fr 1fr 1fr 80px 100px"
    >
      <template #header-extra>
        <div class="filter-bar">
          <SearchInput v-model="searchQuery" />
          <FilterChips
            v-model="activeFilter"
            :options="activeFilterOptions"
            label="Filtrar miembros"
            :disabled="isBusy"
          />
          <SortDropdown
            v-model="sortBy"
            label="Ordenar por"
            :options="sortOptions"
            :disabled="isBusy"
          />
        </div>
      </template>
      <template #cell-phone="{ item }">
        <a :href="item.phoneLink" target="_blank" rel="noopener noreferrer">
          {{ item.phone }}
        </a>
      </template>
      <template #cell-lichessUsername="{ item }">
        <a
          v-if="item.lichessUrl"
          :href="item.lichessUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ item.lichessUsername }}
        </a>
        <span v-else class="text-muted">—</span>
      </template>
      <template #cell-activeLabel="{ item }">
        <span class="status-badge" :class="{ active: item.isActive }">
          {{ item.activeLabel }}
        </span>
      </template>
    </DataGrid>

    <Pagination
      v-if="!isLoading && members && members.length > 0"
      v-model:page="page"
      :total-pages="paginationMeta.totalPages"
      :total="paginationMeta.total"
    />

    <p v-if="!isLoading && members && members.length === 0" class="empty-state">
      {{ emptyMessage }}
    </p>
  </template>
</template>

<style scoped>
.header-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.filter-bar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: baseline;
  gap: 1rem;
}

.filter-bar > :first-child {
  justify-self: start;
}

.filter-bar > :last-child {
  justify-self: end;
}

.empty-state {
  text-align: center;
  padding: 2rem 0;
  margin-bottom: 0;
  color: var(--muted-foreground);
  font-size: var(--text-sm);
}

.status-badge {
  display: inline-block;
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  padding: 0.15rem 0.5rem;
  border-radius: 6px;
  background: var(--muted);
  color: var(--muted-foreground);
}

.status-badge.active {
  background: var(--success-bg);
  color: var(--success);
}

@media (max-width: 767px) {
  .filter-bar {
    grid-template-columns: 1fr;
    justify-items: stretch;
  }

  .filter-bar > :first-child,
  .filter-bar > :last-child {
    justify-self: stretch;
  }
}
</style>
