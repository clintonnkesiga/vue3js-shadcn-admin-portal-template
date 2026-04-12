<script setup lang="ts">
import { ref } from 'vue'
import ProfileForm from '@/features/profile/components/ProfileForm.vue'
import SecuritySettings from '@/features/profile/components/SecuritySettings.vue'
import NotificationsSettings from '@/features/profile/components/NotificationsSettings.vue'
import IntegrationsSettings from '@/features/profile/components/IntegrationsSettings.vue'
import { User, ShieldCheck, Bell, Plug } from 'lucide-vue-next'

const activeTab = ref('personal')

const tabs = [
  { id: 'personal', label: 'Personal Information', icon: User },
  { id: 'security', label: 'Security & MFA', icon: ShieldCheck },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'integrations', label: 'Integrations', icon: Plug }
]
</script>

<template>
  <div class="p-6 md:p-8 bg-zinc-50 dark:bg-zinc-950 min-h-full">
    <div class="w-full space-y-8">
      
      <div>
        <h1 class="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Account Settings</h1>
        <p class="text-zinc-500 dark:text-zinc-400 mt-2">Manage your profile, security preferences, and system notification settings.</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        <nav class="lg:col-span-1 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
          <button 
            v-for="tab in tabs" 
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors text-left focus:outline-none whitespace-nowrap',
              activeTab === tab.id 
                ? 'bg-zinc-200/50 dark:bg-zinc-800/50 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 shadow-xs' 
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-transparent'
            ]"
          >
             <component :is="tab.icon" class="w-4 h-4 mr-2 opacity-70" />
             {{ tab.label }}
          </button>
        </nav>

        <div class="lg:col-span-3">
           <ProfileForm v-if="activeTab === 'personal'" />
           <SecuritySettings v-if="activeTab === 'security'" />
           <NotificationsSettings v-if="activeTab === 'notifications'" />
           <IntegrationsSettings v-if="activeTab === 'integrations'" />
        </div>

      </div>
    </div>
  </div>
</template>
