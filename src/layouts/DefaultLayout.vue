<script setup lang="ts">
import { ref, watch, computed } from "vue";
import { RouterLink, RouterView, useRouter, useRoute } from "vue-router";
import { onClickOutside, onKeyStroke } from "@vueuse/core";
import { useAuthStore } from "@/stores/auth";

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

// ---------------------------------------------------------------------------
// Sidebar state
// ---------------------------------------------------------------------------

const sidebarRef = ref<HTMLElement | null>(null);
const sidebarOpen = ref(false);

function openSidebar() {
  sidebarOpen.value = true;
  document.body.style.overflow = "hidden";
}

function closeSidebar() {
  sidebarOpen.value = false;
  document.body.style.overflow = "";
}

function toggleSidebar() {
  sidebarOpen.value ? closeSidebar() : openSidebar();
}

// Close sidebar on route change
watch(() => route.path, closeSidebar);

// Close on click outside (mobile overlay) or Escape key
onClickOutside(sidebarRef, closeSidebar);
onKeyStroke("Escape", closeSidebar);

// ---------------------------------------------------------------------------
// Navigation items
// ---------------------------------------------------------------------------

interface NavItem {
  to: string;
  label: string;
}

const navItems: NavItem[] = [
  { to: "/members", label: "Miembros" },
  { to: "/tournaments", label: "Torneos" },
];

// ---------------------------------------------------------------------------
// Auth actions
// ---------------------------------------------------------------------------

const userInitials = computed(() => {
  const u = auth.user
  if (!u) return ''
  return (u.firstName.charAt(0) + u.lastName.charAt(0)).toUpperCase()
})

async function handleLogout() {
  closeSidebar();
  await auth.logout();
  router.push({ name: "login" });
}
</script>

<template>
  <div class="layout">
    <!-- Top bar — mobile only -->
    <header class="topbar">
      <button
        class="hamburger"
        :aria-expanded="sidebarOpen"
        aria-label="Abrir menú"
        @click="toggleSidebar"
      >
        <span v-if="!sidebarOpen">&#9776;</span>
        <span v-else>&#10005;</span>
      </button>
    </header>

    <!-- Backdrop — mobile only -->
    <div v-if="sidebarOpen" class="backdrop" aria-hidden="true" @click="closeSidebar" />

    <!-- Sidebar -->
    <aside
      ref="sidebarRef"
      class="sidebar"
      :class="{ open: sidebarOpen }"
      role="navigation"
      aria-label="Navegación principal"
    >
      <ul>
        <li v-for="item in navItems" :key="item.to">
          <RouterLink :to="item.to" @click="closeSidebar">
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>

      <hr />

      <div v-if="auth.isAuthenticated && auth.user" class="user-section">
        <div class="user-info">
          <span class="avatar">{{ userInitials }}</span>
          <small>{{ auth.user.firstName }} {{ auth.user.lastName }}</small>
        </div>
        <a role="button" href="#" class="btn btn-secondary logout-btn" @click.prevent="handleLogout">
          Cerrar sesión
        </a>
      </div>
      <RouterLink v-else to="/login" @click="closeSidebar">Iniciar sesión</RouterLink>
    </aside>

    <!-- Main content -->
    <main class="main">
      <article class="view-card">
        <RouterView />
      </article>
    </main>
  </div>
</template>

<style scoped>
/* ---------------------------------------------------------------------------
 * Grid layout — desktop: sidebar right, mobile: single column
 * --------------------------------------------------------------------------- */

.layout {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-rows: auto 1fr;
  min-height: 100dvh;
}

/* ---------------------------------------------------------------------------
 * Top bar (mobile only)
 * --------------------------------------------------------------------------- */

.topbar {
  display: none;
  grid-column: 1 / -1;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--border);
  background: var(--card);
  position: sticky;
  top: 0;
  z-index: 10;
}

.hamburger {
  all: unset;
  cursor: pointer;
  font-size: 1.5rem;
  line-height: 1;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
}

.hamburger:hover {
  background: var(--accent);
}

.hamburger[aria-expanded="true"] {
  color: var(--primary);
}

/* ---------------------------------------------------------------------------
 * Sidebar
 * --------------------------------------------------------------------------- */

.sidebar {
  grid-column: 2;
  grid-row: 1;
  position: sticky;
  top: 0;
  align-self: start;
  height: 100dvh;
  width: 250px;
  padding: 0;
  border-left: 1px solid var(--border);
  background: var(--card);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.sidebar ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
}

.sidebar ul a {
  display: block;
  text-decoration: none;
  padding: 20px;
  letter-spacing: 1px;
  color: var(--foreground);
  font-family: 'Roboto', sans-serif;
  font-weight: 300;
  transition: background-color 0.2s ease;
}

.sidebar ul a:hover:not(.router-link-exact-active) {
  background: rgba(0, 0, 0, 0.15);
}

.sidebar ul a.router-link-exact-active {
  background: var(--secondary-bg);
}

.sidebar > a {
  display: block;
  text-decoration: none;
  padding: 20px;
  letter-spacing: 1px;
  color: var(--foreground);
  font-family: 'Roboto', sans-serif;
  font-weight: 300;
  transition: background-color 0.2s ease;
}

.sidebar > a:hover {
  background: rgba(0, 0, 0, 0.15);
}

.sidebar hr {
  margin: 0 20px;
  border: none;
  border-top: 1px solid var(--border);
}

.user-section {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 20px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: var(--muted);
  color: var(--muted-foreground);
  font-size: 0.75rem;
  font-weight: 600;
  flex-shrink: 0;
}

.logout-btn {
  padding: 0 0.9rem;
  line-height: 1;
}

/* ---------------------------------------------------------------------------
 * Main content area
 * --------------------------------------------------------------------------- */

.main {
  grid-column: 1;
  grid-row: 1 / -1;
  padding: 1.5rem;
  background: var(--background);
}

.view-card {
  background: var(--card);
  border-radius: var(--radius-sm);
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

/* ---------------------------------------------------------------------------
 * Backdrop (mobile only)
 * --------------------------------------------------------------------------- */

.backdrop {
  display: none;
}

/* ---------------------------------------------------------------------------
 * Mobile: < 768px
 * --------------------------------------------------------------------------- */

@media (max-width: 767px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .topbar {
    display: flex;
  }

  .main {
    grid-column: 1;
    grid-row: 2;
    padding: 0;
  }

  .view-card {
    border-radius: 0;
    padding: 1rem;
    box-shadow: none;
    background: none;
  }

  /* Sidebar as overlay */
  .sidebar {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: 30;
    width: 260px;
    max-width: 80vw;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    box-shadow: -4px 0 12px rgba(0, 0, 0, 0.15);
  }

  .sidebar.open {
    transform: translateX(0);
  }

  /* Backdrop */
  .backdrop {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 20;
    background: rgba(0, 0, 0, 0.4);
    animation: fadeIn 0.2s ease;
  }
}

/* ---------------------------------------------------------------------------
 * Reduced motion
 * --------------------------------------------------------------------------- */

@media (prefers-reduced-motion: reduce) {
  .sidebar {
    transition: none;
  }

  .backdrop {
    animation: none;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
