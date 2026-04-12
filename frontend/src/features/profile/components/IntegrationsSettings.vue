<script setup lang="ts">
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Github, Slack } from 'lucide-vue-next'
</script>

<template>
  <Card class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
    <CardHeader>
      <CardTitle class="text-lg text-zinc-900 dark:text-zinc-100">Connected Apps</CardTitle>
      <CardDescription class="text-zinc-500 dark:text-zinc-400">Manage third-party integrations and API access.</CardDescription>
    </CardHeader>
    <CardContent class="grid gap-4">
      
      <div class="flex items-center justify-between p-4 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50/50 dark:bg-zinc-950/50">
        <div class="flex items-center space-x-4">
           <Github class="w-6 h-6 text-zinc-900 dark:text-zinc-100" />
           <div>
             <h4 class="text-sm font-medium text-zinc-900 dark:text-zinc-100">GitHub Identity</h4>
             <p class="text-xs text-zinc-500 dark:text-zinc-400">Connected as @nkesigaclinton</p>
           </div>
        </div>
        <Button variant="outline" size="sm" class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300">Disconnect</Button>
      </div>

      <div class="flex items-center justify-between p-4 border border-zinc-200 dark:border-zinc-800 rounded-lg">
        <div class="flex items-center space-x-4">
           <Slack class="w-6 h-6 text-zinc-400 dark:text-zinc-600" />
           <div>
             <h4 class="text-sm font-medium text-zinc-900 dark:text-zinc-100">Slack Alerts</h4>
             <p class="text-xs text-zinc-500 dark:text-zinc-400">Not connected</p>
           </div>
        </div>
        <Button variant="outline" size="sm" class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300">Connect</Button>
      </div>

    </CardContent>
  </Card>
</template>
