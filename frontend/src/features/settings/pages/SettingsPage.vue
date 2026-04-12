<script setup lang="ts">
import { ref } from 'vue'
import GeneralSettings from '@/features/settings/components/GeneralSettings.vue'
import DisbursementSettings from '@/features/settings/components/DisbursementSettings.vue'
import ApiSettings from '@/features/settings/components/ApiSettings.vue'
import { Settings2, SendHorizontal, Webhook } from 'lucide-vue-next'

const activeTab = ref('general')

const tabs = [
  { id: 'general', label: 'General Parameters', icon: Settings2 },
  { id: 'disbursement', label: 'Disbursement Rules', icon: SendHorizontal },
  { id: 'api', label: 'API & Webhooks', icon: Webhook }
]
</script>

<template>
  <div class="p-6 md:p-8 bg-zinc-50 dark:bg-zinc-950 min-h-full flex-1 overflow-y-auto">
    <div class="w-full space-y-8 max-w-[1400px] mx-auto">
      
      <div>
        <h1 class="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">System Settings</h1>
        <p class="text-zinc-500 dark:text-zinc-400 mt-2">Manage overarching platform identifiers, core financial rules, and external network integrations.</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        <nav class="lg:col-span-1 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide border-b border-zinc-200 dark:border-zinc-800 lg:border-none">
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
           <GeneralSettings v-if="activeTab === 'general'" />
           <DisbursementSettings v-if="activeTab === 'disbursement'" />
           <ApiSettings v-if="activeTab === 'api'" />
        </div>

      </div>
    </div>
  </div>
</template>
