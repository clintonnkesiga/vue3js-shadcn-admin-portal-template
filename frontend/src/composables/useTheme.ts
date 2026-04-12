import { ref, watchEffect } from 'vue'

// Evaluate initial state off cache or default to user system preference
const isDark = ref(
  localStorage.getItem('theme-dark') === 'true' || 
  (!localStorage.getItem('theme-dark') && window.matchMedia('(prefers-color-scheme: dark)').matches)
)

watchEffect(() => {
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme-dark', 'true')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme-dark', 'false')
  }
})

export function useTheme() {
  const toggleTheme = () => {
    isDark.value = !isDark.value
  }
  return { isDark, toggleTheme }
}
