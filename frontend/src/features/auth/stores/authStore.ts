import { ref, reactive } from 'vue'
import { useRouter } from '@/router'

// In-memory singleton state
const globalToken = ref<string | null>(localStorage.getItem('auth_token'))
let parsedUser = null
try {
  const stored = localStorage.getItem('auth_user')
  parsedUser = stored && stored !== 'undefined' ? JSON.parse(stored) : null
} catch (e) {
  console.warn('Failed to parse auth_user cache.')
}
const globalUser = ref<any | null>(parsedUser)
const globalIsLoading = ref(false)
const globalAwaitingOtp = ref(false)

export const useAuthStore = () => {
  const token = globalToken
  const user = globalUser
  const isLoading = globalIsLoading
  const isAwaitingOtp = globalAwaitingOtp
  const router = useRouter()

  const login = async (email: string, password: string): Promise<void> => {
    isLoading.value = true
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      }).catch(() => null)

      if (response && response.ok) {
        await response.json()
        // If real backend
        isAwaitingOtp.value = true
        router.push({ name: 'otp' })
      } else {
         // In-memory mock fallback when MSW is completely missing
         if (email === 'admin@smartfloat.com' && password === 'password') {
             isAwaitingOtp.value = true
             router.push({ name: 'otp' })
         } else {
             throw new Error('Invalid credentials (try admin@smartfloat.com / password)')
         }
      }
    } finally {
      isLoading.value = false
    }
  }

  const verifyOtp = async (code: string) => {
    isLoading.value = true
    try {
      // Mock delay
      await new Promise(resolve => setTimeout(resolve, 800))
      
      if (code === '123456') {
        token.value = 'eyJhbGciOiJIUzI1NiJ9.mock.token'
        user.value = { id: 1, name: 'Admin User', role: 'SUPER_AGENT' }
        localStorage.setItem('auth_token', token.value!)
        localStorage.setItem('auth_user', JSON.stringify(user.value))
        
        isAwaitingOtp.value = false
        router.push({ name: 'dashboard' })
      } else {
        throw new Error('Invalid code (use 123456 for testing)')
      }
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    token.value = null
    user.value = null
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
    router.push({ name: 'login' })
  }

  return reactive({ token: globalToken, user: globalUser, isLoading: globalIsLoading, isAwaitingOtp: globalAwaitingOtp, login, verifyOtp, logout })
}
