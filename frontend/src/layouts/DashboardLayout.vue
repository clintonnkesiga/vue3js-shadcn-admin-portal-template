<script setup lang="ts">
import { SidebarProvider } from '@/components/ui/sidebar'
import AppSidebar from '@/components/app/AppSidebar.vue'
import AppHeader from '@/components/app/AppHeader.vue'
import AppFooter from '@/components/app/AppFooter.vue'
import InactivityModal from '@/components/app/InactivityModal.vue'
</script>

<template>
  <SidebarProvider>
    <div class="flex h-screen bg-background text-foreground w-full dark:bg-zinc-950 transition-colors duration-200">
      <AppSidebar />
      
      <main class="flex-1 flex flex-col overflow-hidden w-full bg-zinc-50 dark:bg-zinc-950 transition-colors duration-200 relative">
        <AppHeader />
        
        <div class="flex-1 overflow-auto p-0">
          <slot />
        </div>

        <AppFooter />
      </main>

      <InactivityModal />
    </div>
  </SidebarProvider>
</template>