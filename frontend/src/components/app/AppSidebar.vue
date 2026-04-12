<script setup lang="ts">
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuSub, SidebarMenuSubItem, SidebarMenuSubButton } from '@/components/ui/sidebar'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useAuthStore } from '@/features/auth/stores/authStore'
import { Building2, LayoutDashboard, RefreshCcw, BarChart3, FolderDot, Users2, Database, FileText, FileSignature, MoreHorizontal, LogOut, Settings, HelpCircle, Search, MoreVertical, User, ChevronRight } from 'lucide-vue-next'
import { useRouter } from '@/router'

const authStore = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  authStore.logout()
}
</script>

<template>
  <Sidebar class="border-r border-border/40">
        <SidebarContent class="bg-zinc-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300">
          <SidebarGroup>
            <div class="px-4 py-6 flex items-center gap-3">
              <div class="bg-zinc-100 flex items-center justify-center p-1.5 rounded-full text-zinc-900">
                <Building2 class="w-4 h-4" />
              </div>
              <h2 class="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">SmartFloat - Admin</h2>
            </div>
            
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton @click="router.push({ name: 'dashboard' })" class="cursor-pointer data-[active=true]:bg-zinc-100/50 data-[active=true]:dark:bg-zinc-800/50 data-[active=true]:text-black data-[active=true]:dark:text-zinc-50">
                    <LayoutDashboard class="w-4 h-4 mr-2" />
                    <span>Dashboard</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <Collapsible as-child class="group/collapsible">
                  <SidebarMenuItem>
                    <CollapsibleTrigger as-child>
                      <SidebarMenuButton class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 w-full justify-between">
                        <div class="flex items-center">
                          <RefreshCcw class="w-4 h-4 mr-2" />
                          <span>Lifecycle</span>
                        </div>
                        <ChevronRight class="h-4 w-4 text-zinc-400 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub class="border-l border-zinc-200 dark:border-zinc-800 ml-4 pl-2 mt-1 space-y-1">
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton as-child class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 h-8">
                            <a href="#">Float Requests</a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton as-child class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 h-8">
                            <a href="#">Disbursements</a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>

                <Collapsible as-child class="group/collapsible">
                  <SidebarMenuItem>
                    <CollapsibleTrigger as-child>
                      <SidebarMenuButton class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 w-full justify-between">
                        <div class="flex items-center">
                          <BarChart3 class="w-4 h-4 mr-2" />
                          <span>Analytics</span>
                        </div>
                        <ChevronRight class="h-4 w-4 text-zinc-400 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub class="border-l border-zinc-200 dark:border-zinc-800 ml-4 pl-2 mt-1 space-y-1">
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton as-child class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 h-8">
                            <a href="#">Overview</a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton as-child class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 h-8">
                            <a href="#">Transactions</a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton as-child class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 h-8">
                            <a href="#">Agent Performance</a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>

                <SidebarMenuItem>
                  <SidebarMenuButton class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900">
                    <FolderDot class="w-4 h-4 mr-2" />
                    <span>Projects</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>

                <Collapsible as-child class="group/collapsible">
                  <SidebarMenuItem>
                    <CollapsibleTrigger as-child>
                      <SidebarMenuButton class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 w-full justify-between">
                        <div class="flex items-center">
                          <Users2 class="w-4 h-4 mr-2" />
                          <span>Team</span>
                        </div>
                        <ChevronRight class="h-4 w-4 text-zinc-400 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub class="border-l border-zinc-200 dark:border-zinc-800 ml-4 pl-2 mt-1 space-y-1">
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton @click="router.push({ name: 'users' })" class="cursor-pointer text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 h-8">
                            Members
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton @click="router.push({ name: 'roles' })" class="cursor-pointer text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 h-8">
                            Roles
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton @click="router.push({ name: 'permissions' })" class="cursor-pointer text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 h-8">
                            Permissions
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup class="mt-4">
            <SidebarGroupLabel class="text-zinc-500 dark:text-zinc-500 text-xs font-medium px-4 mb-2">Documents</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900">
                    <Database class="w-4 h-4 mr-2" />
                    <span>Data Library</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900">
                    <FileText class="w-4 h-4 mr-2" />
                    <span>Reports</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900">
                    <FileSignature class="w-4 h-4 mr-2" />
                    <span>Word Assistant</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem class="mt-2">
                  <SidebarMenuButton class="text-zinc-500 dark:text-zinc-500 hover:text-zinc-600 hover:dark:text-zinc-300">
                    <MoreHorizontal class="w-4 h-4 mr-2" />
                    <span>More</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <div class="mt-auto px-2 pb-2">
            <SidebarGroup>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton @click="router.push({ name: 'settings' })" class="cursor-pointer text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 h-9">
                    <Settings class="w-4 h-4 mr-2" />
                    <span>Settings</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 h-9">
                    <HelpCircle class="w-4 h-4 mr-2" />
                    <span>Get Help</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton class="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:dark:text-zinc-100 hover:bg-white hover:dark:bg-zinc-900 h-9">
                    <Search class="w-4 h-4 mr-2" />
                    <span>Search</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>

            <div class="mt-2 px-1">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button class="w-full flex items-center justify-between p-2 hover:bg-white hover:dark:bg-zinc-900 rounded-md transition-colors text-left focus:outline-none">
                    <div class="flex items-center gap-3">
                      <Avatar class="h-8 w-8 rounded-lg outline outline-1 outline-border/20">
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>
                      <div class="flex flex-col overflow-hidden">
                        <span class="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-none truncate">shadcn</span>
                        <span class="text-xs text-zinc-500 dark:text-zinc-500 truncate mt-1">m@example.com</span>
                      </div>
                    </div>
                    <MoreVertical class="h-4 w-4 text-zinc-500 dark:text-zinc-500" />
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
          </div>
        </SidebarContent>
      </Sidebar>
</template>