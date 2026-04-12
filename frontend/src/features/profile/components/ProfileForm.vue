<script setup lang="ts">
import { ref } from 'vue'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { UploadCloud, CheckCircle2, Loader2 } from 'lucide-vue-next'

const isLoading = ref(false)
const successMsg = ref('')

const profileData = ref({
  firstName: 'Eddie',
  lastName: 'Lake',
  email: 'eddie@smartfloat.com',
  phone: '(555) 000-1234',
  company: 'SmartFloat Inc.'
})

const handleSave = async () => {
  isLoading.value = true
  successMsg.value = ''
  await new Promise(resolve => setTimeout(resolve, 800))
  isLoading.value = false
  successMsg.value = 'Profile updated successfully.'
  setTimeout(() => successMsg.value = '', 3000)
}
</script>

<template>
  <Card class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden">
    <CardHeader>
      <CardTitle class="text-xl text-zinc-900 dark:text-zinc-100">Personal Information</CardTitle>
      <CardDescription class="text-zinc-500 dark:text-zinc-400">Update your personal details and public profile here.</CardDescription>
    </CardHeader>
    <CardContent>
      <form @submit.prevent="handleSave" class="space-y-6">
        
        <div class="flex items-center gap-6 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <Avatar class="w-16 h-16 ring-1 ring-zinc-200 dark:ring-zinc-800">
             <AvatarImage src="https://github.com/shadcn.png" />
             <AvatarFallback>EL</AvatarFallback>
          </Avatar>
          <div class="space-y-2">
             <Button type="button" variant="outline" size="sm" class="bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800">
               <UploadCloud class="w-4 h-4 mr-2" /> Change Avatar
             </Button>
             <p class="text-[10px] text-zinc-500 dark:text-zinc-500">JPG, GIF or PNG. Max size of 800K</p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div class="space-y-2">
            <Label for="firstName" class="text-zinc-600 dark:text-zinc-300">First Name</Label>
            <Input id="firstName" v-model="profileData.firstName" class="bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400" required />
          </div>
          <div class="space-y-2">
            <Label for="lastName" class="text-zinc-600 dark:text-zinc-300">Last Name</Label>
            <Input id="lastName" v-model="profileData.lastName" class="bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400" required />
          </div>
        </div>

        <div class="space-y-2">
          <Label for="email" class="text-zinc-600 dark:text-zinc-300">Email Address</Label>
          <Input id="email" type="email" v-model="profileData.email" class="bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400" disabled />
          <p class="text-xs text-zinc-500 dark:text-zinc-500">Your email address is managed exclusively by the organization administrator.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-2">
            <Label for="phone" class="text-zinc-600 dark:text-zinc-300">Phone Number</Label>
            <div class="flex">
              <Select defaultValue="+256">
                <SelectTrigger class="w-[95px] rounded-r-none border-r-0 focus:z-10 bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 font-medium">
                  <SelectValue placeholder="Code" />
                </SelectTrigger>
                <SelectContent class="bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300">
                  <SelectItem value="+1" class="focus:bg-zinc-100 focus:dark:bg-zinc-800">🇺🇸 +1</SelectItem>
                  <SelectItem value="+44" class="focus:bg-zinc-100 focus:dark:bg-zinc-800">🇬🇧 +44</SelectItem>
                  <SelectItem value="+256" class="focus:bg-zinc-100 focus:dark:bg-zinc-800">🇺🇬 +256</SelectItem>
                  <SelectItem value="+254" class="focus:bg-zinc-100 focus:dark:bg-zinc-800">🇰🇪 +254</SelectItem>
                  <SelectItem value="+27" class="focus:bg-zinc-100 focus:dark:bg-zinc-800">🇿🇦 +27</SelectItem>
                </SelectContent>
              </Select>
              <Input id="phone" type="tel" v-model="profileData.phone" class="rounded-l-none bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:z-10 flex-1" />
            </div>
          </div>
          <div class="space-y-2">
            <Label for="company" class="text-zinc-600 dark:text-zinc-300">Company / Branch</Label>
            <Input id="company" v-model="profileData.company" class="bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400" />
          </div>
        </div>

        <div class="flex items-center gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
           <Button type="submit" :disabled="isLoading" class="bg-emerald-600 hover:bg-emerald-700 text-white font-medium">
             <Loader2 v-if="isLoading" class="w-4 h-4 mr-2 animate-spin" />
             Save Changes
           </Button>
           <span v-if="successMsg" class="flex items-center text-sm font-medium text-emerald-600 dark:text-emerald-500 transition-opacity">
              <CheckCircle2 class="w-4 h-4 mr-1" /> {{ successMsg }}
           </span>
        </div>
      </form>
    </CardContent>
  </Card>
</template>
