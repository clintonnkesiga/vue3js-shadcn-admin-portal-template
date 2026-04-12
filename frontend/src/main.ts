import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

export const createPinia = () => ({ install() {} })

const app = createApp(App)
app.use(createPinia())

app.config.errorHandler = (err: any, instance, info) => {
  document.body.innerHTML = `<div style="padding: 2rem; background: #fee2e2; color: #991b1b; font-family: monospace; font-size: 14px; z-index: 9999; position: fixed; inset: 0; overflow: auto; white-space: pre-wrap;">
    <h2 style="font-weight: bold; font-size: 18px; margin-bottom: 1rem;">Vue App Crash (Runtime Error)</h2>
    <b>Message:</b> ${err?.message || String(err)}<br/>
    <b>Info:</b> ${info}<br/><br/>
    <b>Stack Trace:</b><br/>${err?.stack || 'No Stack Available'}
  </div>`
  console.error(err)
}

try {
  app.mount('#app')
} catch (e: any) {
  document.body.innerHTML = `<div style="padding: 2rem; background: #fee2e2; color: #991b1b; font-family: monospace;">CRITICAL MOUNT ERROR: ${e.message}</div>`
}

