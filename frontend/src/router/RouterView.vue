<script setup lang="ts">
import { currentRoute } from './index'
import AuthLayout from '@/layouts/AuthLayout.vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import LoginPage from '@/pages/LoginPage.vue'
import RegisterPage from '@/pages/RegisterPage.vue'
import ResetPasswordPage from '@/pages/ResetPasswordPage.vue'
import OTPPage from '@/pages/OTPPage.vue'
import DashboardPage from '@/pages/DashboardPage.vue'
import ProfilePage from '@/pages/ProfilePage.vue'
import UsersPage from '@/features/users/pages/UsersPage.vue'
import RolesPage from '@/features/users/pages/RolesPage.vue'
import PermissionsPage from '@/features/users/pages/PermissionsPage.vue'
import SettingsPage from '@/features/settings/pages/SettingsPage.vue'
</script>

<template>
  <AuthLayout v-if="currentRoute === 'login'">
    <LoginPage />
  </AuthLayout>
  <AuthLayout v-else-if="currentRoute === 'register'">
    <RegisterPage />
  </AuthLayout>
  <AuthLayout v-else-if="currentRoute === 'reset-password'">
    <ResetPasswordPage />
  </AuthLayout>
  <AuthLayout v-else-if="currentRoute === 'otp'">
    <OTPPage />
  </AuthLayout>
  <DashboardLayout v-else-if="currentRoute === 'dashboard'">
    <DashboardPage />
  </DashboardLayout>
  <DashboardLayout v-else-if="currentRoute === 'profile'">
    <ProfilePage />
  </DashboardLayout>
  <DashboardLayout v-else-if="currentRoute === 'users'">
    <UsersPage />
  </DashboardLayout>
  <DashboardLayout v-else-if="currentRoute === 'roles'">
    <RolesPage />
  </DashboardLayout>
  <DashboardLayout v-else-if="currentRoute === 'permissions'">
    <PermissionsPage />
  </DashboardLayout>
  <DashboardLayout v-else-if="currentRoute === 'settings'">
    <SettingsPage />
  </DashboardLayout>
</template>
