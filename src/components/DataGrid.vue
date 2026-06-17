<script setup lang="ts" generic="T">
import LoadingBar from "@/components/LoadingBar.vue";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface Column {
  key: string;
  label: string;
}

const props = withDefaults(
  defineProps<{
    items: T[];
    columns: Column[];
    keyField?: string;
    /** CSS grid-template-columns for desktop. Default: equal-width columns. */
    gridColumns?: string;
    /** Show skeleton placeholder rows while data loads. */
    loading?: boolean;
    /** Dim the grid during a background refetch (SWR). */
    refetching?: boolean;
    /** Optional per-row CSS class. Return '' or undefined for no class. */
    rowClass?: (item: T) => string | undefined;
  }>(),
  { keyField: "id", loading: false, refetching: false },
);

// ---------------------------------------------------------------------------
// Slot helpers
// ---------------------------------------------------------------------------

function slotName(col: Column): string {
  return `cell-${col.key}`;
}

function itemKey(item: T): unknown {
  return (item as Record<string, unknown>)[props.keyField]
}

function cellValue(item: T, key: string): unknown {
  return (item as Record<string, unknown>)[key]
}
</script>

<template>
  <div
    class="data-grid"
    role="table"
    :style="{ '--dg-columns': gridColumns || `repeat(${columns.length}, 1fr)` }"
  >
    <LoadingBar :active="refetching" />

    <!-- Sticky head: extra content + column headers -->
    <div class="grid-head">
      <div v-if="$slots['header-extra']" class="grid-extra">
        <slot name="header-extra" />
      </div>
      <div class="grid-header" role="row">
        <div v-for="col in columns" :key="col.key" role="columnheader">
          {{ col.label }}
        </div>
      </div>
    </div>

    <!-- Skeleton rows -->
    <template v-if="loading">
      <div v-for="n in 5" :key="'sk-' + n" class="grid-row" role="row">
        <div
          v-for="col in columns"
          :key="col.key"
          role="cell"
          :data-label="col.label"
        >
          <span class="skeleton-bar" />
        </div>
      </div>
    </template>

    <!-- Data rows -->
    <div
      v-else
      class="grid-row"
      v-for="(item, idx) in items"
      :key="itemKey(item) as string | number"
      :style="{ '--row-index': idx }"
      :class="rowClass?.(item)"
      role="row"
    >
      <div
        v-for="col in columns"
        :key="col.key"
        role="cell"
        :data-label="col.label"
      >
        <slot :name="slotName(col)" :item="item">
          {{ cellValue(item, col.key) }}
        </slot>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ---------------------------------------------------------------------------
 * Grid
 * --------------------------------------------------------------------------- */

.data-grid {
  display: grid;
  grid-template-columns: var(--dg-columns);
  position: relative;
}

/* ---------------------------------------------------------------------------
 * Sticky head
 * --------------------------------------------------------------------------- */

.grid-head {
  display: grid;
  grid-template-columns: subgrid;
  grid-column: 1 / -1;
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--card);
}

.grid-extra {
  grid-column: 1 / -1;
  padding: 1rem 0;
}

.grid-header {
  display: contents;
}

.grid-header > [role="columnheader"] {
  padding: 0.75rem 0.5rem;
  font-weight: 700;
  font-size: var(--text-base);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted-foreground);
  background: var(--background);
  border-bottom: 2px solid var(--border);
}

/* ---------------------------------------------------------------------------
 * Data rows
 * --------------------------------------------------------------------------- */

.grid-row {
  display: contents;
}

.grid-row > [role="cell"] {
  padding: 0.75rem 0.5rem;
  font-size: var(--text-base);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  transition: background-color 0.15s;
  animation:
    cell-in 0.25s ease backwards,
    row-flash 0.6s ease backwards;
  animation-delay:
    calc(var(--row-index, 0) * 35ms),
    calc(var(--row-index, 0) * 35ms);
}

.grid-row:last-child > [role="cell"] {
  border-bottom: none;
}

@keyframes cell-in {
  from { opacity: 0; }
}

@keyframes row-flash {
  from { background-color: rgba(1, 114, 173, 0.07); }
  to   { background-color: transparent; }
}

.grid-row.inactive > [role="cell"] {
  opacity: 0.5;
}

[data-label]::before {
  display: none;
}

@media (min-width: 768px) {
  .grid-row:hover > [role="cell"] {
    background: var(--accent);
  }
}

/* ---------------------------------------------------------------------------
 * Skeleton
 * --------------------------------------------------------------------------- */

.skeleton-bar {
  display: block;
  width: 80%;
  height: 0.85rem;
  border-radius: 4px;
  background: linear-gradient(90deg, var(--skeleton) 25%, var(--skeleton-shine) 50%, var(--skeleton) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* ---------------------------------------------------------------------------
 * Mobile: cards
 * --------------------------------------------------------------------------- */

@media (max-width: 767px) {
  .data-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .grid-extra {
    padding-bottom: 0;
  }

  .grid-head {
    position: static;
    background: none;
  }

  .grid-row > [role="cell"] {
    animation: none;
  }

  .grid-row {
    animation: cell-in 0.25s ease backwards;
  }

  .grid-header {
    display: none;
  }

  .grid-row {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.5rem;
    padding: 1rem;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    background: var(--card);
    transition: box-shadow 0.15s, background-color 0.15s;
  }

  .grid-row:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    background: var(--accent);
  }

  .grid-row > [role="cell"] {
    padding: 0;
    font-size: var(--text-base);
    border-bottom: none;
    flex-wrap: wrap;
    gap: 0.25rem;
  }

  [data-label]::before {
    display: inline;
    content: attr(data-label) ": ";
    font-weight: 600;
    text-transform: uppercase;
    color: var(--muted-foreground);
    font-size: var(--text-xs);
  }
}
</style>
