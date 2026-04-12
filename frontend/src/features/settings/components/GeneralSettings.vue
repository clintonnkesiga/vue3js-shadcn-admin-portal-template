<script setup lang="ts">
import { ref } from 'vue'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Loader2, Store } from 'lucide-vue-next'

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
      <CardTitle class="text-xl text-zinc-900 dark:text-zinc-100">General Parameters</CardTitle>
      <CardDescription class="text-zinc-500 dark:text-zinc-400">
        Variables mapped globally across UI components and outbound emails.
      </CardDescription>
    </CardHeader>
    <CardContent class="space-y-6">
      
      <!-- Logo upload mock -->
      <div class="flex items-center gap-6">
        <div class="h-16 w-16 bg-zinc-100 dark:bg-zinc-900 rounded-lg flex items-center justify-center border border-zinc-200 dark:border-zinc-800 overflow-hidden shrink-0">
          <Store class="w-8 h-8 text-zinc-400" />
        </div>
        <div class="space-y-1 text-sm">
           <h3 class="font-medium text-zinc-900 dark:text-zinc-100">Brand Logo</h3>
           <p class="text-zinc-500">Recommended 256x256 px. PNG or SVG.</p>
           <Button variant="outline" size="sm" class="mt-2 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300">Change Logo</Button>
        </div>
      </div>

      <div class="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-900">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-2">
            <Label for="company" class="text-zinc-600 dark:text-zinc-300">Company Name</Label>
            <Input id="company" defaultValue="MicroPay" class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100" />
          </div>
          <div class="space-y-2">
            <Label for="support" class="text-zinc-600 dark:text-zinc-300">Support Email</Label>
            <Input id="support" type="email" defaultValue="info@micropay.co.ug" class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100" />
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-2">
             <Label class="text-zinc-600 dark:text-zinc-300">Base Currency</Label>
             <Select defaultValue="UGX">
                <SelectTrigger class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100">
                  <SelectValue placeholder="Select Currency" />
                </SelectTrigger>
                <SelectContent class="bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800">
                  <SelectItem value="UGX">UGX (Ugandan Shilling)</SelectItem>
                  <SelectItem value="KES">KES (Kenyan Shilling)</SelectItem>
                  <SelectItem value="USD">USD (US Dollar)</SelectItem>
                </SelectContent>
             </Select>
          </div>
          <div class="space-y-2">
             <Label class="text-zinc-600 dark:text-zinc-300">System Timezone</Label>
             <Select defaultValue="EAT">
                <SelectTrigger class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100">
                  <SelectValue placeholder="Select Timezone" />
                </SelectTrigger>
                <SelectContent class="bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800">
                  <SelectItem value="EAT">Africa/Kampala (EAT)</SelectItem>
                  <SelectItem value="GMT">Europe/London (GMT)</SelectItem>
                  <SelectItem value="EST">America/New_York (EST)</SelectItem>
                </SelectContent>
             </Select>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-900">
          <div class="space-y-2">
            <Label for="session-timeout" class="text-zinc-600 dark:text-zinc-300">Session Timeout (Minutes)</Label>
            <Input id="session-timeout" type="number" defaultValue="10" min="1" max="1440" class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100" />
            <p class="text-xs text-zinc-500">Duration of inactivity before automatic logout.</p>
          </div>
        </div>
      </div>
    </CardContent>
    <CardFooter class="border-t border-zinc-200 dark:border-zinc-800 px-6 py-4 flex justify-end">
       <Button @click="handleSave" :disabled="isLoading" class="bg-emerald-600 hover:bg-emerald-700 text-white shadow-none border-none">
          <Loader2 v-if="isLoading" class="w-4 h-4 mr-2 animate-spin" />
          Save Changes
       </Button>
    </CardFooter>
  </Card>
</template>
