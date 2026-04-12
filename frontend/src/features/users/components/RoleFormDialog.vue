<script setup lang="ts">
import { ref } from 'vue'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Loader2 } from 'lucide-vue-next'

const props = defineProps({ open: Boolean })
const emit = defineEmits(['update:open', 'submit'])

const isLoading = ref(false)
const formData = ref({ name: '', code: '' })

const permissions = [
  { id: 'read_tx', label: 'View Transactions' },
  { id: 'run_float', label: 'Disburse Float' },
  { id: 'manage_users', label: 'Manage Team Users' },
  { id: 'view_analytics', label: 'View Dashboard Analytics' }
]

const handleSubmit = async () => {
  isLoading.value = true
  await new Promise(r => setTimeout(r, 600))
  emit('submit', { id: `ROL-${Math.floor(Math.random() * 1000)}`, name: formData.value.name, users: 0, status: 'Active' })
  isLoading.value = false
  emit('update:open', false)
  formData.value = { name: '', code: '' }
}
</script>

<template>
  <Dialog :open="open" @update:open="emit('update:open', $event)">
    <DialogContent class="sm:max-w-[425px] bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100">
      <DialogHeader>
        <DialogTitle>Create Custom Role</DialogTitle>
        <DialogDescription class="text-zinc-500 dark:text-zinc-400">
          Define a new authorization group mapping explicit domain capabilities.
        </DialogDescription>
      </DialogHeader>
      <form @submit.prevent="handleSubmit" class="space-y-6 py-4">
        <div class="space-y-4">
           <div class="space-y-2">
            <Label for="rname" class="text-zinc-600 dark:text-zinc-300">Role Title</Label>
            <Input id="rname" v-model="formData.name" placeholder="e.g. Finance Auditor" required class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800" />
          </div>
        </div>
        
        <div class="space-y-3 border-t border-zinc-200 dark:border-zinc-800 pt-4">
          <Label class="text-zinc-900 dark:text-zinc-100 font-semibold mb-2 block">Explicit Permissions</Label>
          <div v-for="perm in permissions" :key="perm.id" class="flex items-center space-x-2">
            <Checkbox :id="perm.id" class="border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 data-[state=checked]:bg-emerald-500 border" />
            <Label :for="perm.id" class="text-sm font-normal text-zinc-600 dark:text-zinc-400 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{{ perm.label }}</Label>
          </div>
        </div>

        <DialogFooter class="pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <Button type="button" variant="outline" @click="emit('update:open', false)" class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400">Cancel</Button>
          <Button type="submit" :disabled="isLoading" class="bg-emerald-600 hover:bg-emerald-700 text-white">
            <Loader2 v-if="isLoading" class="w-4 h-4 mr-2 animate-spin" />
            Save Role
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
