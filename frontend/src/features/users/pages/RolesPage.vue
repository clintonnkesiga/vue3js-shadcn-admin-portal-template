<script setup lang="ts">
import { ref, computed } from 'vue'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Search, Plus, MoreHorizontal, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Shield } from 'lucide-vue-next'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import RoleFormDialog from '@/features/users/components/RoleFormDialog.vue'

const isDialogOpen = ref(false)
const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = ref('10')

const roles = ref([
  { id: 'ROL-001', name: 'Super Admin', users: 2, status: 'System' },
  { id: 'ROL-002', name: 'Manager', users: 5, status: 'Active' },
  { id: 'ROL-003', name: 'Agent', users: 120, status: 'Active' },
  { id: 'ROL-004', name: 'Viewer', users: 15, status: 'Active' },
  { id: 'ROL-005', name: 'Auditor', users: 3, status: 'Active' }
])

const filteredRoles = computed(() => {
  if (!searchQuery.value) return roles.value
  const query = searchQuery.value.toLowerCase()
  return roles.value.filter(r => r.name.toLowerCase().includes(query))
})

const totalPages = computed(() => Math.ceil(filteredRoles.value.length / parseInt(itemsPerPage.value)))

const paginatedRoles = computed(() => {
  const limit = parseInt(itemsPerPage.value)
  const start = (currentPage.value - 1) * limit
  return filteredRoles.value.slice(start, start + limit)
})

const handleAddRole = (newRole: any) => {
  roles.value.unshift(newRole)
  if (paginatedRoles.value.length > parseInt(itemsPerPage.value)) currentPage.value = 1
}
</script>

<template>
  <div class="p-6 md:p-8 bg-zinc-50 dark:bg-zinc-950 min-h-full">
    <div class="w-full space-y-6">
      
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Role Configurations</h1>
          <p class="text-zinc-500 dark:text-zinc-400 mt-1">Design hierarchal roles mapped to granular domain capabilities.</p>
        </div>
        <Button @click="isDialogOpen = true" class="bg-emerald-600 hover:bg-emerald-700 text-white shrink-0">
          <Plus class="w-4 h-4 mr-2" /> Create Role
        </Button>
      </div>

      <Card class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div class="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4">
          <div class="relative w-full max-w-sm">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <Input v-model="searchQuery" @input="currentPage = 1" placeholder="Search roles by name..." class="pl-9 bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100" />
          </div>
        </div>
        
        <div class="overflow-x-auto">
          <Table class="min-w-[700px]">
            <TableHeader class="bg-zinc-50/50 dark:bg-zinc-950/50 border-b border-zinc-200 dark:border-zinc-800">
              <TableRow class="hover:bg-transparent border-none">
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium">Role Identity</TableHead>
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium text-center">Bound Users</TableHead>
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium">Status</TableHead>
                <TableHead class="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="role in paginatedRoles" :key="role.id" class="border-zinc-200/60 dark:border-zinc-800/60 hover:bg-zinc-100/50 hover:dark:bg-zinc-800/30 transition-colors">
                <TableCell class="font-medium text-zinc-900 dark:text-zinc-100">
                   <div class="flex items-center gap-3">
                      <div class="w-8 h-8 rounded-md bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center border border-zinc-200 dark:border-zinc-700">
                         <Shield class="w-4 h-4 text-zinc-700 dark:text-zinc-300" />
                      </div>
                      {{ role.name }}
                   </div>
                </TableCell>
                <TableCell class="text-zinc-500 dark:text-zinc-400 text-center font-medium">{{ role.users }}</TableCell>
                <TableCell>
                  <Badge variant="outline" class="rounded-full px-2.5 py-0.5 font-medium border bg-zinc-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400">
                    {{ role.status }}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" class="h-8 w-8 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
                     <MoreHorizontal class="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
        
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/30">
          <div class="flex-1 text-sm text-zinc-500 dark:text-zinc-400">
            0 of {{ filteredRoles.length }} row(s) selected.
          </div>
          <div class="flex items-center space-x-6 lg:space-x-8">
            <div class="flex items-center space-x-2">
              <p class="hidden sm:block text-sm font-medium text-zinc-900 dark:text-zinc-100">Rows per page</p>
              <Select v-model="itemsPerPage" @update:modelValue="currentPage = 1">
                <SelectTrigger class="h-8 w-[70px] bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 focus:ring-0 focus:outline-none text-zinc-900 dark:text-zinc-100">
                  <SelectValue :placeholder="itemsPerPage" />
                </SelectTrigger>
                <SelectContent class="bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800">
                   <SelectItem value="10" class="focus:bg-zinc-100 dark:focus:bg-zinc-800 cursor-pointer">10</SelectItem>
                   <SelectItem value="20" class="focus:bg-zinc-100 dark:focus:bg-zinc-800 cursor-pointer">20</SelectItem>
                   <SelectItem value="30" class="focus:bg-zinc-100 dark:focus:bg-zinc-800 cursor-pointer">30</SelectItem>
                   <SelectItem value="40" class="focus:bg-zinc-100 dark:focus:bg-zinc-800 cursor-pointer">40</SelectItem>
                   <SelectItem value="50" class="focus:bg-zinc-100 dark:focus:bg-zinc-800 cursor-pointer">50</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div class="flex w-[100px] items-center justify-center text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Page {{ currentPage }} of {{ totalPages || 1 }}
            </div>
            <div class="flex items-center space-x-2">
              <Button variant="outline" class="hidden h-8 w-8 p-0 lg:flex bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400" :disabled="currentPage === 1" @click="currentPage = 1">
                <span class="sr-only">Go to first page</span>
                <ChevronsLeft class="h-4 w-4" />
              </Button>
              <Button variant="outline" class="h-8 w-8 p-0 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400" :disabled="currentPage === 1" @click="currentPage--">
                <span class="sr-only">Go to previous page</span>
                <ChevronLeft class="h-4 w-4" />
              </Button>
              <Button variant="outline" class="h-8 w-8 p-0 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400" :disabled="currentPage >= totalPages || totalPages === 0" @click="currentPage++">
                <span class="sr-only">Go to next page</span>
                <ChevronRight class="h-4 w-4" />
              </Button>
              <Button variant="outline" class="hidden h-8 w-8 p-0 lg:flex bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400" :disabled="currentPage >= totalPages || totalPages === 0" @click="currentPage = totalPages">
                <span class="sr-only">Go to last page</span>
                <ChevronsRight class="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
    
    <RoleFormDialog :open="isDialogOpen" @update:open="isDialogOpen = $event" @submit="handleAddRole" />
  </div>
</template>
