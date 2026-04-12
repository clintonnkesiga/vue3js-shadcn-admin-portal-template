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

const handleRegister = () => {
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
    router.push({ name: 'otp' })
  }, 1000)
}
</script>

<template>
  <form :class="cn('flex flex-col gap-6', props.class)" @submit.prevent="handleRegister">
    <div class="grid gap-6">
      <div class="flex flex-col items-center gap-1 text-center">
        <h1 class="text-2xl font-bold">Create an account</h1>
        <p class="text-muted-foreground text-sm text-balance">
          Enter your details below to set up your workspace
        </p>
      </div>

      <div class="grid gap-2">
        <Label for="name" class="text-left">Full Name</Label>
        <Input id="name" type="text" placeholder="John Doe" required />
      </div>

      <div class="grid gap-2">
        <Label for="email" class="text-left">Email</Label>
        <Input id="email" type="email" placeholder="m@example.com" required />
      </div>

      <div class="grid gap-2">
        <Label for="password" class="text-left">Password</Label>
        <Input id="password" type="password" required />
      </div>

      <div class="grid gap-2 mt-2">
        <Button type="submit" :disabled="isLoading">
          <Loader2 v-if="isLoading" class="mr-2 h-4 w-4 animate-spin" />
          <span v-else>Create Account</span>
        </Button>
      </div>

      <div class="text-center text-sm text-balance text-muted-foreground">
        Already have an account?
        <a href="#" @click.prevent="router.push({ name: 'login' })" class="underline underline-offset-4 hover:text-primary">Sign in</a>
      </div>
    </div>
  </form>
</template>
