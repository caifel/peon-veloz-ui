import { createApp } from 'vue'
import { createPinia } from 'pinia'

// Design tokens & global styles
import '@/styles/base.css'

import App from './App.vue'
import router from './router'
import { useAuthStore } from '@/stores/auth'

const app = createApp(App)

app.use(createPinia())
app.use(router)

// ---------------------------------------------------------------------------
// Global error handler – catch unhandled Vue / component-tree errors and
// surface them consistently (e.g. to an external monitoring sink).
// ---------------------------------------------------------------------------
app.config.errorHandler = (err, instance, info) => {
  console.error('[vue:error]', err, { instance, info })
  // In the future: call external logging / telemetry service here.
}

app.mount('#app')

// Kick off session restoration immediately (the router guard also calls init()
// on first navigation as a safety net, so this is a pre-warming optimization).
const auth = useAuthStore()
auth.init()
