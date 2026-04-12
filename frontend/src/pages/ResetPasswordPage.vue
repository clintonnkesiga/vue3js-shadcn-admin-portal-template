<script setup lang="ts">
import { GalleryVerticalEnd } from 'lucide-vue-next'
import ResetPasswordForm from '@/features/auth/components/ResetPasswordForm.vue'
import AuthFooter from '@/components/app/AuthFooter.vue'
import AuthRightPanel from '@/components/app/AuthRightPanel.vue'
</script>

<template>
  <div class="grid min-h-svh lg:grid-cols-2">
    <div class="flex flex-col gap-4 p-6 md:p-10">
      <div class="flex justify-center gap-2 md:justify-start">
        <a href="#" class="flex items-center gap-2 font-medium text-primary">
          <div class="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <GalleryVerticalEnd class="size-4" />
          </div>
          SmartFloat Platform
        </a>
      </div>
      <div class="flex flex-1 items-center justify-center">
        <div class="w-full max-w-sm">
          <ResetPasswordForm />
        </div>
      </div>
      <AuthFooter />
    </div>
    <AuthRightPanel />
  </div>
</template>
