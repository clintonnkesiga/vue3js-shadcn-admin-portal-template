import { ref, onMounted, onUnmounted } from 'vue'

export function useInactivityTracker() {
  const timeoutMinutes = ref(Number(localStorage.getItem('session_timeout') || 10))
  const warningThresholdSeconds = 60 // Show warning 60s before timeout
  
  const isWarningVisible = ref(false)
  const remainingSeconds = ref(warningThresholdSeconds)
  
  let activityTimer: ReturnType<typeof setTimeout> | null = null
  let countdownInterval: ReturnType<typeof setInterval> | null = null

  // Reset the main activity timer
  const resetTimer = () => {
    // If the modal is currently showing, don't auto-reset from background mouse moves
    // Require them to click "Stay Logged In"
    if (isWarningVisible.value) return

    clearTimeout(activityTimer!)
    clearInterval(countdownInterval!)
    
    // We want the modal to show `warningThresholdSeconds` seconds BEFORE the actual timeout
    const warningDelayMs = (timeoutMinutes.value * 60 * 1000) - (warningThresholdSeconds * 1000)
    
    // Safety check just in case they set timeout to 1 minute
    const safeDelayMs = Math.max(warningDelayMs, 0)

    activityTimer = setTimeout(triggerWarning, safeDelayMs)
  }

  const triggerWarning = () => {
    isWarningVisible.value = true
    remainingSeconds.value = warningThresholdSeconds
    
    countdownInterval = setInterval(() => {
      remainingSeconds.value--
      if (remainingSeconds.value <= 0) {
        clearInterval(countdownInterval!)
        forceLogout()
      }
    }, 1000)
  }

  const stayLoggedIn = () => {
    isWarningVisible.value = false
    clearInterval(countdownInterval!)
    resetTimer()
  }

  const forceLogout = () => {
    // Clear tokens and push to login
    localStorage.removeItem('auth_token')
    window.location.reload()
  }

  // Activity listeners
  const events = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll']
  
  const handleUserActivity = () => {
    resetTimer()
  }

  onMounted(() => {
    events.forEach(e => window.addEventListener(e, handleUserActivity, { passive: true }))
    resetTimer()
  })

  onUnmounted(() => {
    events.forEach(e => window.removeEventListener(e, handleUserActivity))
    clearTimeout(activityTimer!)
    clearInterval(countdownInterval!)
  })

  return {
    isWarningVisible,
    remainingSeconds,
    stayLoggedIn,
    forceLogout,
    timeoutMinutes
  }
}
