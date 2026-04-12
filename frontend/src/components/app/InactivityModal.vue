<script setup lang="ts">
import { useInactivityTracker } from '@/composables/useInactivityTracker'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { AlertTriangle, LogOut } from 'lucide-vue-next'

const { isWarningVisible, remainingSeconds, stayLoggedIn, forceLogout } = useInactivityTracker()
</script>

<template>
  <Dialog :open="isWarningVisible" @update:open="() => {}">
    <DialogContent :closable="false" class="sm:max-w-md bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 pointer-events-auto">
      <DialogHeader>
        <div class="mx-auto mt-2 mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-500/10">
          <AlertTriangle class="h-6 w-6 text-red-600 dark:text-red-500" aria-hidden="true" />
        </div>
        <DialogTitle class="text-center text-xl text-zinc-900 dark:text-zinc-100">Session Expiring</DialogTitle>
        <DialogDescription class="text-center text-zinc-500 dark:text-zinc-400 pt-2">
          You've been inactive for a while. For your security, you will be automatically logged out in <strong class="text-zinc-900 dark:text-zinc-100">{{ remainingSeconds }} seconds</strong>.
        </DialogDescription>
      </DialogHeader>
      
      <DialogFooter class="sm:justify-center gap-2 pt-6">
        <Button variant="outline" @click="forceLogout" class="w-full sm:w-auto bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-red-600 hover:dark:text-red-400">
          <LogOut class="w-4 h-4 mr-2" />
          Log Out Now
        </Button>
        <Button @click="stayLoggedIn" class="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white shadow-none border-none">
          Stay Logged In
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
