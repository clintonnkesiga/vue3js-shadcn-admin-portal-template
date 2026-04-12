<script setup lang="ts">
import { ref } from 'vue'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Loader2 } from 'lucide-vue-next'

const props = defineProps({
  open: Boolean
})
const emit = defineEmits(['update:open', 'submit'])

const isLoading = ref(false)
const formData = ref({
  name: '',
  email: '',
  role: 'Agent'
})

const handleSubmit = async () => {
  isLoading.value = true
  await new Promise(r => setTimeout(r, 600))
  emit('submit', { ...formData.value, id: `USR-${Math.floor(Math.random() * 10000)}`, status: 'Active', joined: new Date().toISOString().split('T')[0] })
  isLoading.value = false
  emit('update:open', false)
  formData.value = { name: '', email: '', role: 'Agent' }
}
</script>

<template>
  <Dialog :open="open" @update:open="emit('update:open', $event)">
    <DialogContent class="sm:max-w-[425px] bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100">
      <DialogHeader>
        <DialogTitle>Add New User</DialogTitle>
        <DialogDescription class="text-zinc-500 dark:text-zinc-400">
          Create a new user account and assign their authorization role.
        </DialogDescription>
      </DialogHeader>
      <form @submit.prevent="handleSubmit" class="space-y-4 py-4">
        <div class="space-y-2">
          <Label for="name" class="text-zinc-600 dark:text-zinc-300">Full Name</Label>
          <Input id="name" v-model="formData.name" required class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800" />
        </div>
        <div class="space-y-2">
          <Label for="email" class="text-zinc-600 dark:text-zinc-300">Email Address</Label>
          <Input id="email" type="email" v-model="formData.email" required class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800" />
        </div>
        <div class="space-y-2">
          <Label for="role" class="text-zinc-600 dark:text-zinc-300">Assigned Role</Label>
          <Select v-model="formData.role">
            <SelectTrigger class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent class="bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300">
              <SelectItem value="Super Admin" class="focus:bg-zinc-100 focus:dark:bg-zinc-800 cursor-pointer">Super Admin</SelectItem>
              <SelectItem value="Manager" class="focus:bg-zinc-100 focus:dark:bg-zinc-800 cursor-pointer">Manager</SelectItem>
              <SelectItem value="Agent" class="focus:bg-zinc-100 focus:dark:bg-zinc-800 cursor-pointer">Agent</SelectItem>
              <SelectItem value="Viewer" class="focus:bg-zinc-100 focus:dark:bg-zinc-800 cursor-pointer">Viewer</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <DialogFooter class="pt-4">
          <Button type="button" variant="outline" @click="emit('update:open', false)" class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400">Cancel</Button>
          <Button type="submit" :disabled="isLoading" class="bg-emerald-600 hover:bg-emerald-700 text-white">
            <Loader2 v-if="isLoading" class="w-4 h-4 mr-2 animate-spin" />
            Create User
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
