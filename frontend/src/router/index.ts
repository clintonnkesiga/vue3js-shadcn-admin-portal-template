import { ref } from 'vue'

// Route map: URL path segment → route name
const PATH_ROUTE_MAP: Record<string, string> = {
  '':                'login',
  'login':           'login',
  'register':        'register',
  'reset-password':  'reset-password',
  'otp':             'otp',
  'dashboard':       'dashboard',
  'profile':         'profile',
  'users':           'users',
  'roles':           'roles',
  'permissions':     'permissions',
  'settings':        'settings',
}

// Routes accessible without auth token
const PUBLIC_ROUTES = new Set(['login', 'register', 'reset-password'])

/** Resolve current path to an internal route name */
function resolveRouteFromPath(path: string): string {
  const segment = path.replace(/^\//, '').split('/')[0]

  // Root path: redirect based on auth state
  if (segment === '') {
    return localStorage.getItem('auth_token') ? 'dashboard' : 'login'
  }

  const route = PATH_ROUTE_MAP[segment] ?? 'login'

  // Guard protected routes: redirect unauthenticated users to login
  if (!PUBLIC_ROUTES.has(route) && !localStorage.getItem('auth_token')) {
    return 'login'
  }

  return route
}

export const currentRoute = ref(resolveRouteFromPath(window.location.pathname))

export const useRouter = () => {
  return {
    push: (target: { name: string }) => {
      const name = target.name
      const path = name === 'login' ? '/login' : `/${name}`
      
      // Push a real browser history entry so the URL bar updates
      window.history.pushState({ name }, '', path)
      currentRoute.value = name
    }
  }
}

// Handle browser Back / Forward buttons
window.addEventListener('popstate', (event) => {
  if (event.state?.name) {
    currentRoute.value = event.state.name
  } else {
    currentRoute.value = resolveRouteFromPath(window.location.pathname)
  }
})
