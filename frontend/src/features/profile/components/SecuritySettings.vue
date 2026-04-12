<script setup lang="ts">
import { ref } from 'vue'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { ShieldCheck, Loader2 } from 'lucide-vue-next'

const isUpdating = ref(false)
const oldPassword = ref('')
const newPassword = ref('')
const mfaEnabled = ref(true)

const updateSecurity = async () => {
  isUpdating.value = true
  await new Promise(r => setTimeout(r, 600))
  oldPassword.value = ''
  newPassword.value = ''
  isUpdating.value = false
}
</script>

<template>
  <div class="space-y-6">
    <Card class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden">
      <CardHeader>
        <CardTitle class="text-lg text-zinc-900 dark:text-zinc-100">Update Password</CardTitle>
        <CardDescription class="text-zinc-500 dark:text-zinc-400">Ensure your account is using a long, random password to stay secure.</CardDescription>
      </CardHeader>
      <CardContent>
        <form @submit.prevent="updateSecurity" class="space-y-4 max-w-sm">
          <div class="space-y-2">
            <Label for="oldPassword" class="text-zinc-600 dark:text-zinc-300">Current Password</Label>
            <Input id="oldPassword" type="password" v-model="oldPassword" class="bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100" required />
          </div>
          <div class="space-y-2">
            <Label for="newPassword" class="text-zinc-600 dark:text-zinc-300">New Password</Label>
            <Input id="newPassword" type="password" v-model="newPassword" class="bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100" required />
          </div>
          <Button type="submit" :disabled="isUpdating" variant="outline" class="w-full sm:w-auto bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800">
             <Loader2 v-if="isUpdating" class="w-4 h-4 mr-2 animate-spin" />
             Update Password
          </Button>
        </form>
      </CardContent>
    </Card>

    <Card class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden">
      <CardContent class="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
             <ShieldCheck class="w-6 h-6 text-emerald-600 dark:text-emerald-500" />
          </div>
          <div>
            <h3 class="text-lg font-medium text-zinc-900 dark:text-zinc-100">Multi-Factor Authentication</h3>
            <p class="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Requires an OTP code via email on every login.</p>
          </div>
        </div>
        <div class="flex items-center gap-3 shrink-0">
           <span class="text-sm font-medium text-zinc-600 dark:text-zinc-300">{{ mfaEnabled ? 'Enabled' : 'Disabled' }}</span>
           <Switch v-model="mfaEnabled" id="mfaToggle" />
        </div>
      </CardContent>
      <div v-if="mfaEnabled" class="absolute left-0 top-0 w-1 h-full bg-emerald-500 transition-all"></div>
    </Card>
  </div>
</template>
