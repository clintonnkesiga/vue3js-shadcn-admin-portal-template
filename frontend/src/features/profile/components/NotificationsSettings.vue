<script setup lang="ts">
import { ref } from 'vue'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'

const emailNotifications = ref(true)
const pushNotifications = ref(false)
const marketingEmails = ref(false)
</script>

<template>
  <Card class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
    <CardHeader>
      <CardTitle class="text-lg text-zinc-900 dark:text-zinc-100">Notification Preferences</CardTitle>
      <CardDescription class="text-zinc-500 dark:text-zinc-400">Choose how you receive alerts and system updates.</CardDescription>
    </CardHeader>
    <CardContent class="space-y-6">
      
      <div class="flex items-center justify-between space-x-4">
        <div class="flex flex-col space-y-1">
          <span class="text-sm font-medium text-zinc-900 dark:text-zinc-100">Security Emails</span>
          <span class="text-xs text-zinc-500 dark:text-zinc-400">Receive emails about account security and logins.</span>
        </div>
        <Switch v-model="emailNotifications" disabled />
      </div>
      
      <div class="flex items-center justify-between space-x-4 border-t border-zinc-200 dark:border-zinc-800 pt-4">
        <div class="flex flex-col space-y-1">
          <span class="text-sm font-medium text-zinc-900 dark:text-zinc-100">Push Notifications</span>
          <span class="text-xs text-zinc-500 dark:text-zinc-400">Receive real-time alerts via push notifications.</span>
        </div>
        <Switch v-model="pushNotifications" />
      </div>

      <div class="flex items-center justify-between space-x-4 border-t border-zinc-200 dark:border-zinc-800 pt-4">
        <div class="flex flex-col space-y-1">
          <span class="text-sm font-medium text-zinc-900 dark:text-zinc-100">Marketing & Analytics</span>
          <span class="text-xs text-zinc-500 dark:text-zinc-400">Receive monthly performance digests and updates.</span>
        </div>
        <Switch v-model="marketingEmails" />
      </div>

    </CardContent>
  </Card>
</template>
