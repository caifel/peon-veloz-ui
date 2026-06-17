import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import type { Component } from "vue";

import DefaultLayout from "@/layouts/DefaultLayout.vue";
import AuthLayout from "@/layouts/AuthLayout.vue";
import LoginView from "@/views/LoginView.vue";
import CompleteProfileView from "@/views/CompleteProfileView.vue";
import MembersView from "@/views/MembersView.vue";
import TournamentsView from "@/views/TournamentsView.vue";
import NotFoundView from "@/views/NotFoundView.vue";
import { useAuthStore } from "@/stores/auth";

declare module "vue-router" {
  interface RouteMeta {
    layout?: Component
    title?: string
    description?: string
  }
}

/**
 * Route records use `meta.layout` so `App.vue` can dynamically swap shells
 * without per-route wrapper components.  Each layout is responsible for
 * rendering its own `<RouterView />`.
 *
 * `meta.title` and `meta.description` drive the <title> and description
 * meta tag via `router.afterEach`.
 */
const routes: RouteRecordRaw[] = [
  {
    path: "/",
    redirect: { name: "members" },
  },
  {
    path: "/members",
    name: "members",
    component: MembersView,
    meta: {
      layout: DefaultLayout,
      title: "Miembros — Peón Veloz",
      description: "Gestión de miembros registrados en la plataforma.",
    },
  },
  {
    path: "/tournaments",
    name: "tournaments",
    component: TournamentsView,
    meta: {
      layout: DefaultLayout,
      title: "Torneos — Peón Veloz",
      description: "Gestión de torneos y competiciones.",
    },
  },
  {
    path: "/login",
    name: "login",
    component: LoginView,
    meta: {
      layout: AuthLayout,
      title: "Iniciar sesión — Peón Veloz",
      description: "Inicia sesión para acceder al panel de administración.",
    },
  },
  {
    path: "/complete-profile",
    name: "complete-profile",
    component: CompleteProfileView,
    meta: {
      layout: AuthLayout,
      title: "Completar perfil — Peón Veloz",
      description: "Completa tu perfil para continuar.",
    },
  },
  {
    // Catch-all for undefined routes — must be last.
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFoundView,
    meta: {
      layout: DefaultLayout,
      title: "Página no encontrada — Peón Veloz",
      description: "La página solicitada no existe.",
    },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// ---------------------------------------------------------------------------
// Navigation guard – enforce authentication
// ---------------------------------------------------------------------------

router.beforeEach(async (to) => {
  const auth = useAuthStore();

  // Wait for session restoration to complete (runs once on first navigation)
  if (!auth.isInitialized) {
    await auth.init();
  }

  // Not authenticated — only allow login page
  if (!auth.isAuthenticated) {
    if (to.name !== "login") return { name: "login" };
    return;
  }

  // Authenticated but profile incomplete — redirect to complete-profile
  if (auth.needsProfile) {
    if (to.name !== "complete-profile") return { name: "complete-profile" };
    return;
  }

  // Authenticated with profile — redirect away from auth pages
  if (to.name === "login" || to.name === "complete-profile") {
    return { name: "members" };
  }
});

// ---------------------------------------------------------------------------
// Detect bfcache restores — re-validate auth when the browser restores a
// cached page (e.g. after navigating back from an external OAuth provider).
// ---------------------------------------------------------------------------

window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    const auth = useAuthStore();
    auth.isInitialized = false;
    auth.init();
  }
});

// ---------------------------------------------------------------------------
// Update <title> and meta description on every navigation
// ---------------------------------------------------------------------------

router.afterEach((to) => {
  const title = to.meta.title ?? "Peón Veloz";
  document.title = title;

  const description = to.meta.description ?? "";
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "description");
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", description);
});

export default router;
