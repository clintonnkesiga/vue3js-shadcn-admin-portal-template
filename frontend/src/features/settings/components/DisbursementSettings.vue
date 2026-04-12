<script setup lang="ts">
import { ref } from 'vue'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Loader2 } from 'lucide-vue-next'

const isLoading = ref(false)

const handleSave = () => {
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
  }, 1000)
}
</script>

<template>
  <Card class="bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
    <CardHeader>
      <CardTitle class="text-xl text-zinc-900 dark:text-zinc-100">Disbursement Rules</CardTitle>
      <CardDescription class="text-zinc-500 dark:text-zinc-400">
        Safeguards, velocity limits, and auto-approval rules for outgoing electronic float routing.
      </CardDescription>
    </CardHeader>
    <CardContent class="space-y-6">
      
      <div class="flex flex-row items-center justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 p-4 shadow-sm bg-zinc-50/50 dark:bg-zinc-900/10">
        <div class="space-y-0.5">
          <Label class="text-base text-zinc-900 dark:text-zinc-100">Auto-Approve Micro Transfers</Label>
          <p class="text-sm text-zinc-500 dark:text-zinc-400 pr-4">
            Automatically bypass secondary approval for transfers under a designated limit.
          </p>
        </div>
        <Switch id="auto-approve" :defaultChecked="true" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-2">
          <Label for="micro-limit" class="text-zinc-600 dark:text-zinc-300">Micro Transfer Threshold (UGX)</Label>
          <Input id="micro-limit" type="number" defaultValue="500000" class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100" />
        </div>
        <div class="space-y-2">
          <Label for="daily-limit" class="text-zinc-600 dark:text-zinc-300">Maximum Daily Volume (UGX)</Label>
          <Input id="daily-limit" type="number" defaultValue="50000000" class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100" />
        </div>
      </div>

      <div class="flex flex-row items-center justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 p-4 shadow-sm bg-zinc-50/50 dark:bg-zinc-900/10 mt-4">
        <div class="space-y-0.5">
          <Label class="text-base text-zinc-900 dark:text-zinc-100">Suspend Disbursements Outside Business Hours</Label>
          <p class="text-sm text-zinc-500 dark:text-zinc-400 pr-4">
            Freeze float transfers between 22:00 and 06:00 local time.
          </p>
        </div>
        <Switch id="business-hours" :defaultChecked="false" />
      </div>

    </CardContent>
    <CardFooter class="border-t border-zinc-200 dark:border-zinc-800 px-6 py-4 flex justify-end">
       <Button @click="handleSave" :disabled="isLoading" class="bg-emerald-600 hover:bg-emerald-700 text-white shadow-none border-none">
          <Loader2 v-if="isLoading" class="w-4 h-4 mr-2 animate-spin" />
          Save Rules
       </Button>
    </CardFooter>
  </Card>
</template>
