<script setup lang="ts">
import { ref, computed } from 'vue'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Search, Plus, MoreHorizontal, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-vue-next'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import UserFormDialog from '@/features/users/components/UserFormDialog.vue'

const isDialogOpen = ref(false)
const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = ref('10')

const users = ref([
  { id: 'USR-001', name: 'Eddie Lake', email: 'eddie@smartfloat.com', role: 'Super Admin', status: 'Active', joined: '2025-01-15' },
  { id: 'USR-002', name: 'Jamik Tashpulatov', email: 'jamik@smartfloat.com', role: 'Manager', status: 'Active', joined: '2025-02-20' },
  { id: 'USR-003', name: 'Sarah Connor', email: 'sarah@smartfloat.com', role: 'Agent', status: 'Inactive', joined: '2025-03-01' },
  { id: 'USR-004', name: 'Michael Smith', email: 'michael@smartfloat.com', role: 'Agent', status: 'Active', joined: '2025-03-10' },
  { id: 'USR-005', name: 'Emma Davis', email: 'emma@smartfloat.com', role: 'Viewer', status: 'Active', joined: '2025-04-05' },
  { id: 'USR-006', name: 'David Wilson', email: 'david@smartfloat.com', role: 'Agent', status: 'Pending', joined: '2025-04-10' },
])

const filteredUsers = computed(() => {
  if (!searchQuery.value) return users.value
  const query = searchQuery.value.toLowerCase()
  return users.value.filter(u => 
    u.name.toLowerCase().includes(query) || 
    u.email.toLowerCase().includes(query) ||
    u.role.toLowerCase().includes(query)
  )
})

const totalPages = computed(() => Math.ceil(filteredUsers.value.length / parseInt(itemsPerPage.value)))

const paginatedUsers = computed(() => {
  const limit = parseInt(itemsPerPage.value)
  const start = (currentPage.value - 1) * limit
  return filteredUsers.value.slice(start, start + limit)
})

const handleAddUser = (newUser: any) => {
  users.value.unshift(newUser)
  if (paginatedUsers.value.length > parseInt(itemsPerPage.value)) currentPage.value = 1
}

const getStatusColor = (status: string) => {
  if (status === 'Active') return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'
  if (status === 'Inactive') return 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border-zinc-500/20'
  return 'bg-amber-500/10 text-amber-600 border-amber-500/20'
}
</script>

<template>
  <div class="p-6 md:p-8 bg-zinc-50 dark:bg-zinc-950 min-h-full">
    <div class="w-full space-y-6">
      
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Users Directory</h1>
          <p class="text-zinc-500 dark:text-zinc-400 mt-1">Manage system administrators, managers, and operational agents.</p>
        </div>
        <Button @click="isDialogOpen = true" class="bg-emerald-600 hover:bg-emerald-700 text-white shrink-0">
          <Plus class="w-4 h-4 mr-2" /> Add User
        </Button>
      </div>

      <Card class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div class="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4">
          <div class="relative w-full max-w-sm">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <Input v-model="searchQuery" @input="currentPage = 1" placeholder="Search users by name, email, or role..." class="pl-9 bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100" />
          </div>
        </div>
        
        <div class="overflow-x-auto">
          <Table class="min-w-[800px]">
            <TableHeader class="bg-zinc-50/50 dark:bg-zinc-950/50 border-b border-zinc-200 dark:border-zinc-800">
              <TableRow class="hover:bg-transparent border-none">
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium">Name</TableHead>
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium">Email Address</TableHead>
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium">Role</TableHead>
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium">Status</TableHead>
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium">Joined</TableHead>
                <TableHead class="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="user in paginatedUsers" :key="user.id" class="border-zinc-200/60 dark:border-zinc-800/60 hover:bg-zinc-100/50 hover:dark:bg-zinc-800/30 transition-colors">
                <TableCell class="font-medium text-zinc-900 dark:text-zinc-100">{{ user.name }}</TableCell>
                <TableCell class="text-zinc-500 dark:text-zinc-400">{{ user.email }}</TableCell>
                <TableCell>
                  <span class="text-sm text-zinc-700 dark:text-zinc-300 font-medium">{{ user.role }}</span>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" :class="getStatusColor(user.status)" class="rounded-full px-2.5 py-0.5 font-medium border">
                    {{ user.status }}
                  </Badge>
                </TableCell>
                <TableCell class="text-zinc-500 dark:text-zinc-400">{{ user.joined }}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" class="h-8 w-8 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
                     <MoreHorizontal class="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
              <TableRow v-if="paginatedUsers.length === 0">
                <TableCell colspan="6" class="h-32 text-center text-zinc-500 dark:text-zinc-400">
                  No users found matching "{{ searchQuery }}"
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
        
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/30">
          <div class="flex-1 text-sm text-zinc-500 dark:text-zinc-400">
            0 of {{ filteredUsers.length }} row(s) selected.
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
    
    <UserFormDialog :open="isDialogOpen" @update:open="isDialogOpen = $event" @submit="handleAddUser" />
  </div>
</template>
