<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { ref } from "vue"
import { cn } from "@/lib/utils"
import { useAuthStore } from '../stores/authStore'
import { useRouter } from '@/router'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()

const router = useRouter()
const authStore = useAuthStore()
const email = ref('admin@smartfloat.com')
const password = ref('password')
const errorMsg = ref('')

const handleLogin = async () => {
  errorMsg.value = ''
  if (!email.value || !password.value) {
    errorMsg.value = 'Please enter email and password.'
    return
  }
  
  try {
    await authStore.login(email.value, password.value)
  } catch (err: any) {
    errorMsg.value = err.message || 'Login failed.'
  }
}
</script>

<template>
  <form :class="cn('flex flex-col gap-6', props.class)" @submit.prevent="handleLogin">
    <div class="grid gap-6">
      <div class="flex flex-col items-center gap-1 text-center">
        <h1 class="text-2xl font-bold">
          Login to your account
        </h1>
        <p class="text-muted-foreground text-sm text-balance">
          Enter your email below to login to your account
        </p>
      </div>

      <div v-if="errorMsg" class="bg-destructive/15 text-destructive text-sm p-3 rounded-md font-medium text-center">
        {{ errorMsg }}
      </div>

      <div class="grid gap-2">
        <Label for="email" class="text-left">Email</Label>
        <Input id="email" type="email" placeholder="m@example.com" v-model="email" required />
      </div>
      
      <div class="grid gap-2">
        <div class="flex items-center">
          <Label for="password">Password</Label>
          <a
            href="#"
            @click.prevent="router.push({ name: 'reset-password' })"
            class="ml-auto text-sm underline-offset-4 hover:underline text-emerald-600 dark:text-emerald-500 transition-colors"
          >
            Forgot your password?
          </a>
        </div>
        <Input id="password" type="password" v-model="password" required />
      </div>
      
      <div class="grid gap-2 mt-2">
        <Button type="submit" :disabled="authStore.isLoading">
          <span v-if="authStore.isLoading">Logging in...</span>
          <span v-else>Login</span>
        </Button>
      </div>
      
      <div class="text-center text-sm text-balance text-muted-foreground mt-4">
        Don't have an account?
        <a href="#" @click.prevent="router.push({ name: 'register' })" class="underline underline-offset-4 hover:text-emerald-600 dark:hover:text-emerald-500 transition-colors">Sign up</a>
      </div>
    </div>
  </form>
</template>
