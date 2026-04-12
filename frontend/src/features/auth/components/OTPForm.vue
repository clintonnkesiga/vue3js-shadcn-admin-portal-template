<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from '@/router'
import { useAuthStore } from '../stores/authStore'
import { cn } from '@/lib/utils'
import type { HTMLAttributes } from 'vue'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()

const authStore = useAuthStore()
const router = useRouter()
const errorMsg = ref('')

const otpDigits = ref<string[]>(Array(6).fill(''))
const otpRefs = ref<HTMLInputElement[]>([])

const code = computed(() => otpDigits.value.join(''))

const setRef = (el: any, index: number) => {
  if (el) otpRefs.value[index] = el as HTMLInputElement
}

const handleInput = (event: Event, index: number) => {
  const target = event.target as HTMLInputElement
  target.value = target.value.replace(/\D/g, '')
  otpDigits.value[index] = target.value
  if (target.value && index < 5) otpRefs.value[index + 1]?.focus()
}

const handleKeydown = (event: KeyboardEvent, index: number) => {
  if (event.key === 'Backspace' && !otpDigits.value[index] && index > 0) {
    otpRefs.value[index - 1]?.focus()
  }
}

const handlePaste = (event: ClipboardEvent) => {
  event.preventDefault()
  const text = event.clipboardData?.getData('text/plain')
  if (!text) return
  const digits = text.replace(/\D/g, '').split('').slice(0, 6)
  digits.forEach((digit, idx) => { otpDigits.value[idx] = digit })
  if (digits.length > 0) otpRefs.value[Math.min(digits.length, 5)]?.focus()
}

const handleVerify = async () => {
  errorMsg.value = ''
  if (code.value.length < 6) return
  try {
    await authStore.verifyOtp(code.value)
  } catch (e: any) {
    errorMsg.value = e.message || 'Invalid verification code'
  }
}
</script>

<template>
  <form :class="cn('flex flex-col gap-6', props.class)" @submit.prevent="handleVerify">
    <div class="grid gap-6">
      <div class="flex flex-col items-center gap-1 text-center">
        <h1 class="text-2xl font-bold">Check your inbox</h1>
        <p class="text-muted-foreground text-sm text-balance">
          We sent a 6-digit verification code to your email
        </p>
      </div>

      <div v-if="errorMsg" class="bg-destructive/15 text-destructive text-sm p-3 rounded-md font-medium text-center">
        {{ errorMsg }}
      </div>

      <div class="grid gap-2">
        <Label class="text-center text-sm text-muted-foreground">Enter code</Label>
        <div class="flex items-center gap-2.5 justify-center">
          <template v-for="(_, i) in 6" :key="i">
            <input
              type="text"
              inputmode="numeric"
              maxlength="1"
              pattern="[0-9]*"
              class="flex w-11 h-14 border border-input bg-transparent rounded-md text-center text-xl font-bold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-50"
              :value="otpDigits[i]"
              @input="handleInput($event, i)"
              @keydown="handleKeydown($event, i)"
              @paste="handlePaste"
              :ref="(el) => setRef(el, i)"
            />
          </template>
        </div>
      </div>

      <div class="grid gap-2 mt-2">
        <Button type="submit" :disabled="authStore.isLoading || code.length !== 6">
          <span v-if="authStore.isLoading">Verifying...</span>
          <span v-else>Verify Code</span>
        </Button>
      </div>

      <p class="text-center text-sm text-muted-foreground">
        Didn't receive a code?
        <a href="#" class="underline underline-offset-4 hover:text-primary">Resend</a>
        &nbsp;·&nbsp;
        <a href="#" @click.prevent="router.push({ name: 'login' })" class="underline underline-offset-4 hover:text-primary">Back to login</a>
      </p>
    </div>
  </form>
</template>
