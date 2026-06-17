<script setup lang="ts">
// ---------------------------------------------------------------------------
// Pagination — page navigation with prev/next and page numbers.
// ---------------------------------------------------------------------------

import { pageNumbers } from "@/components/Pagination/pagination";

defineProps<{
  page: number;
  totalPages: number;
  total?: number;
}>();

const emit = defineEmits<{
  "update:page": [page: number];
}>();

function goTo(page: number) {
  emit("update:page", page);
}

</script>

<template>
  <nav v-if="total !== undefined" class="pagination" aria-label="Paginación">
    <span class="pagination-info">
      {{ total }} resultado{{ total !== 1 ? "s" : "" }}
    </span>

    <div v-if="totalPages > 1" class="pagination-controls">
      <button
        type="button"
        class="btn btn-secondary page-btn"
        :disabled="page <= 1"
        aria-label="Página anterior"
        @click="goTo(page - 1)"
      >
        ‹
      </button>

      <template v-for="p in pageNumbers(page, totalPages)" :key="p">
        <span v-if="p === '...'" class="page-ellipsis">…</span>
        <button
          v-else
          type="button"
          class="btn page-btn"
          :class="p === page ? 'btn-primary' : 'btn-secondary'"
          :aria-current="p === page ? 'page' : undefined"
          @click="goTo(p)"
        >
          {{ p }}
        </button>
      </template>

      <button
        type="button"
        class="btn btn-secondary page-btn"
        :disabled="page >= totalPages"
        aria-label="Página siguiente"
        @click="goTo(page + 1)"
      >
        ›
      </button>
    </div>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  padding-top: 1rem;
}

.pagination-info {
  font-size: var(--text-xs);
  color: var(--muted-foreground);
}

.pagination-controls {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.page-btn {
  min-width: 2rem;
  padding: 0 0.5rem;
  border-radius: 6px;
}

.page-btn:disabled {
  opacity: 0.4;
  cursor: default;
}

.page-ellipsis {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  color: var(--muted-foreground);
}

@media (max-width: 767px) {
  .pagination {
    justify-content: center;
  }

  .pagination-info {
    display: none;
  }
}
</style>
