<script setup lang="ts">
import { SidebarTrigger } from '@/components/ui/sidebar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useAuthStore } from '@/features/auth/stores/authStore'
import { Moon, Sun, LogOut, User, Bell } from 'lucide-vue-next'
import { useTheme } from '@/composables/useTheme'
import { useRouter } from '@/router'

const authStore = useAuthStore()
const { isDark, toggleTheme } = useTheme()
const router = useRouter()

const handleLogout = () => {
  authStore.logout()
}
</script>

<template>
  <header class="h-14 border-b border-zinc-200/60 dark:border-zinc-800/60 flex flex-shrink-0 items-center px-4 justify-between bg-zinc-50 dark:bg-zinc-950">
          <div class="flex items-center space-x-4">
            <SidebarTrigger class="p-2 -ml-2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 transition hover:bg-zinc-100 dark:hover:bg-zinc-900" />
            <div class="h-4 w-px bg-zinc-100 dark:bg-zinc-800"></div>
            <span class="text-sm font-medium text-zinc-700 dark:text-zinc-200">Smart Float - Portal </span>
          </div>
          <div class="flex items-center space-x-3">
            <!-- Notifications Dropdown -->
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button class="relative p-2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition bg-zinc-100 dark:bg-zinc-900 rounded-full border border-zinc-200 dark:border-zinc-800 focus:outline-none">
                  <Bell class="w-4 h-4" />
                  <span class="absolute top-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border border-white dark:border-zinc-950"></span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" class="w-80 bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 shadow-xl p-0">
                <div class="px-4 py-3 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800">
                  <span class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Notifications</span>
                  <a href="#" class="text-xs text-emerald-600 dark:text-emerald-500 hover:underline font-medium">Mark all as read</a>
                </div>
                <div class="max-h-[300px] overflow-y-auto">
                  <DropdownMenuItem class="px-4 py-3 cursor-pointer focus:bg-zinc-100 focus:dark:bg-zinc-800 outline-none flex items-start gap-3 border-b border-zinc-100 dark:border-zinc-800/50">
                    <div class="w-2 h-2 mt-1.5 rounded-full bg-emerald-500 flex-shrink-0"></div>
                    <div class="flex flex-col gap-1 w-full">
                      <div class="flex items-center justify-between w-full">
                        <span class="text-sm font-medium text-zinc-900 dark:text-zinc-100">Float Request Approved</span>
                        <span class="text-[10px] text-zinc-400 shrink-0">10m ago</span>
                      </div>
                      <p class="text-xs text-zinc-500 dark:text-zinc-400">Your liquidity top-up of $150,000 has been verified.</p>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem class="px-4 py-3 cursor-pointer focus:bg-zinc-100 focus:dark:bg-zinc-800 outline-none flex items-start gap-3">
                    <div class="w-2 h-2 mt-1.5 rounded-full bg-transparent flex-shrink-0"></div>
                    <div class="flex flex-col gap-1 w-full">
                      <div class="flex items-center justify-between w-full">
                        <span class="text-sm font-medium text-zinc-900 dark:text-zinc-100">New Agent Assigned</span>
                        <span class="text-[10px] text-zinc-400 shrink-0">2h ago</span>
                      </div>
                      <p class="text-xs text-zinc-500 dark:text-zinc-400">Eddie Lake has been assigned to your territory.</p>
                    </div>
                  </DropdownMenuItem>
                </div>
                <div class="p-2 border-t border-zinc-200 dark:border-zinc-800">
                  <button class="w-full text-center text-xs text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 p-2 font-medium focus:outline-none">View all notifications</button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <button @click="toggleTheme" class="p-2 text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition bg-zinc-100 dark:bg-zinc-900 rounded-full border border-zinc-200 dark:border-zinc-800 focus:outline-none">
              <Sun v-if="isDark" class="w-4 h-4" />
              <Moon v-else class="w-4 h-4" />
            </button>
            
            <!-- Top Right User Profile Dropdown -->
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button class="flex items-center gap-2 rounded-full focus:outline-none ring-offset-zinc-950 focus-visible:ring-2 focus-visible:ring-emerald-500">
                  <Avatar class="h-8 w-8 outline outline-1 outline-border/20">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="right" align="end" class="w-56 mb-2 ml-2 bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300">
                  <DropdownMenuLabel class="p-0 font-normal">
                    <div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                      <Avatar class="h-8 w-8 rounded-lg outline outline-1 outline-border/20">
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>
                      <div class="grid flex-1 text-left text-sm leading-tight">
                        <span class="truncate font-semibold text-zinc-900 dark:text-zinc-100">shadcn</span>
                        <span class="truncate text-xs text-zinc-500 dark:text-zinc-500">m@example.com</span>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator class="bg-zinc-100 dark:bg-zinc-800" />
                  <DropdownMenuItem @click="router.push({ name: 'profile' })" class="focus:bg-zinc-100 focus:dark:bg-zinc-800 focus:text-zinc-900 focus:dark:text-zinc-100 cursor-pointer border-none outline-none">
                    <User class="mr-2 h-4 w-4" /> Profile
                  </DropdownMenuItem>
                  <DropdownMenuSeparator class="bg-zinc-100 dark:bg-zinc-800" />
                  <DropdownMenuItem @click="handleLogout" class="focus:bg-zinc-100 focus:dark:bg-zinc-800 focus:text-zinc-900 focus:dark:text-zinc-100 cursor-pointer outline-none">
                    <LogOut class="mr-2 h-4 w-4" /> Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
</template>