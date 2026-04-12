<script setup lang="ts">
import { ref, computed } from 'vue'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, ShieldAlert } from 'lucide-vue-next'

const searchQuery = ref('')

const permissions = ref([
  { id: 'PERM-001', module: 'Disbursements', key: 'disburse:create', description: 'Initiate a new electronic float disbursement.', level: 'High' },
  { id: 'PERM-002', module: 'Disbursements', key: 'disburse:approve', description: 'Approve pending electronic float disbursements.', level: 'Critical' },
  { id: 'PERM-003', module: 'Disbursements', key: 'disburse:read', description: 'View disbursement history and logs.', level: 'Low' },
  { id: 'PERM-004', module: 'Users', key: 'users:create', description: 'Create new system users and send invitations.', level: 'High' },
  { id: 'PERM-005', module: 'Users', key: 'users:manage_roles', description: 'Assign or revoke roles from existing users.', level: 'Critical' },
  { id: 'PERM-006', module: 'Users', key: 'users:read', description: 'View the directory of system users.', level: 'Low' },
  { id: 'PERM-007', module: 'Analytics', key: 'analytics:view_financials', description: 'Access aggregate transaction and liquidity reports.', level: 'Medium' },
  { id: 'PERM-008', module: 'Settings', key: 'settings:config', description: 'Modify global system parameters and integrations.', level: 'Critical' }
])

const filteredPermissions = computed(() => {
  const query = searchQuery.value.toLowerCase()
  return permissions.value.filter(p => 
    p.module.toLowerCase().includes(query) || 
    p.key.toLowerCase().includes(query) ||
    p.description.toLowerCase().includes(query)
  )
})

const getLevelColor = (level: string) => {
  switch (level.toLowerCase()) {
    case 'critical': return 'bg-red-500/10 text-red-500 dark:text-red-400 border-red-500/20'
    case 'high': return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
    case 'medium': return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20'
    default: return 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border-zinc-500/20'
  }
}
</script>

<template>
  <div class="p-4 lg:p-8 flex-1 overflow-y-auto">
    <div class="max-w-[1400px] mx-auto space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <ShieldAlert class="w-6 h-6 text-zinc-500" />
            System Permissions
          </h1>
          <p class="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Global registry of all identifiable system capabilities and their sensitivity hierarchies.
          </p>
        </div>
      </div>

      <Card class="bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        <div class="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4 bg-zinc-50/50 dark:bg-zinc-950/30">
          <div class="relative w-full max-w-sm">
            <Search class="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500 dark:text-zinc-400" />
            <Input
              v-model="searchQuery"
              class="w-full bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 pl-9 focus-visible:ring-emerald-500"
              placeholder="Search keys, modules, or descriptions..."
            />
          </div>
        </div>

        <div class="overflow-x-auto relative">
          <Table>
            <TableHeader class="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
              <TableRow class="hover:bg-transparent">
                <TableHead class="font-medium text-zinc-500 dark:text-zinc-400">Permission Key</TableHead>
                <TableHead class="font-medium text-zinc-500 dark:text-zinc-400">Module Area</TableHead>
                <TableHead class="font-medium text-zinc-500 dark:text-zinc-400">Description</TableHead>
                <TableHead class="text-right font-medium text-zinc-500 dark:text-zinc-400">Risk Level</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="perm in filteredPermissions" :key="perm.id" class="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/50 border-b border-zinc-100 dark:border-zinc-800 transition-colors">
                <TableCell>
                  <code class="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded text-xs font-mono">
                    {{ perm.key }}
                  </code>
                </TableCell>
                <TableCell class="text-zinc-600 dark:text-zinc-300 font-medium">
                  {{ perm.module }}
                </TableCell>
                <TableCell class="text-zinc-500 dark:text-zinc-400 text-sm">
                  {{ perm.description }}
                </TableCell>
                <TableCell class="text-right">
                  <Badge variant="outline" :class="getLevelColor(perm.level)">
                    {{ perm.level }}
                  </Badge>
                </TableCell>
              </TableRow>
              <TableRow v-if="filteredPermissions.length === 0">
                <TableCell colspan="4" class="h-32 text-center text-zinc-500 dark:text-zinc-400">
                  No permissions match your search query.
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </Card>
      
    </div>
  </div>
</template>
