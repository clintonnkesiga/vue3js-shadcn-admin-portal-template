<script setup lang="ts">
import { ref } from 'vue'
import { cn } from '@/lib/utils'
import type { HTMLAttributes } from 'vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useRouter } from '@/router'
import { Loader2 } from 'lucide-vue-next'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()

const router = useRouter()
const isLoading = ref(false)
const isSent = ref(false)

const handleReset = () => {
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
    isSent.value = true
  }, 1000)
}
</script>

<template>
  <div :class="cn('flex flex-col gap-6', props.class)">
    <div class="grid gap-6">
      <div class="flex flex-col items-center gap-1 text-center">
        <h1 class="text-2xl font-bold">Reset your password</h1>
        <p class="text-muted-foreground text-sm text-balance">
          Enter your email and we'll send you a secure recovery link
        </p>
      </div>

      <!-- Success state -->
      <div v-if="isSent" class="grid gap-4 animate-in fade-in zoom-in-95 duration-300">
        <div class="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-sm p-3 rounded-md border border-emerald-100 dark:border-emerald-500/20 text-center">
          A reset link has been sent to your inbox!
        </div>
        <Button variant="outline" @click="router.push({ name: 'login' })">
          Return to Login
        </Button>
      </div>

      <!-- Default form -->
      <form v-else @submit.prevent="handleReset">
        <div class="grid gap-4">
          <div class="grid gap-2">
            <Label for="email" class="text-left">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" required />
          </div>

          <Button type="submit" :disabled="isLoading" class="mt-2">
            <Loader2 v-if="isLoading" class="mr-2 h-4 w-4 animate-spin" />
            <span v-else>Send Reset Link</span>
          </Button>

          <div class="text-center text-sm text-balance text-muted-foreground">
            Remember your password?
            <a href="#" @click.prevent="router.push({ name: 'login' })" class="underline underline-offset-4 hover:text-primary">Sign in</a>
          </div>
        </div>
      </form>

    </div>
  </div>
</template>
