<script setup lang="ts">
import { ref } from 'vue'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Key, Copy, Plus } from 'lucide-vue-next'

const apiKeys = ref([
  { id: 'KEY-001', name: 'Production Main App', prefix: 'smf_live_84f...', created: '2025-01-15', lastUsed: '2 hours ago' },
  { id: 'KEY-002', name: 'Staging Server', prefix: 'smf_test_19x...', created: '2025-02-10', lastUsed: '3 days ago' },
])
</script>

<template>
  <Card class="bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
    <CardHeader class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
      <div>
        <CardTitle class="text-xl text-zinc-900 dark:text-zinc-100">API Keys & Tokens</CardTitle>
        <CardDescription class="text-zinc-500 dark:text-zinc-400 mt-1">
          Manage programmatic access identifiers to securely bridge external networks with SmartFloat architecture.
        </CardDescription>
      </div>
      <Button class="bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 shadow-none shrink-0 border-none">
         <Plus class="w-4 h-4 mr-2" />
         Generate Key
      </Button>
    </CardHeader>
    <CardContent>
      <div class="rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-x-auto shadow-xs">
        <Table>
          <TableHeader class="bg-zinc-50/80 dark:bg-zinc-950/50">
             <TableRow class="hover:bg-transparent border-zinc-200 dark:border-zinc-800">
               <TableHead class="font-medium text-zinc-600 dark:text-zinc-400 h-10">Name</TableHead>
               <TableHead class="font-medium text-zinc-600 dark:text-zinc-400 h-10">Token Prefix</TableHead>
               <TableHead class="font-medium text-zinc-600 dark:text-zinc-400 h-10">Last Used</TableHead>
               <TableHead class="text-right font-medium text-zinc-600 dark:text-zinc-400 h-10">Actions</TableHead>
             </TableRow>
          </TableHeader>
          <TableBody>
             <TableRow v-for="key in apiKeys" :key="key.id" class="border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
               <TableCell class="font-medium text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
                 <div class="flex items-center gap-2">
                   <Key class="w-4 h-4 text-zinc-400" />
                   {{ key.name }}
                 </div>
               </TableCell>
               <TableCell>
                 <code class="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 rounded text-xs font-mono tracking-wider border border-zinc-200 dark:border-zinc-700">
                   {{ key.prefix }}
                 </code>
               </TableCell>
               <TableCell class="text-sm text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                 {{ key.lastUsed }}
               </TableCell>
               <TableCell class="text-right">
                 <div class="flex items-center justify-end gap-1">
                   <Button variant="ghost" size="sm" class="h-8 w-8 p-0 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 focus:ring-0">
                     <span class="sr-only">Copy</span>
                     <Copy class="h-4 w-4" />
                   </Button>
                   <Button variant="ghost" size="sm" class="h-8 text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-500/10 px-2 lg:px-3 text-xs border border-transparent hover:border-red-100 dark:hover:border-red-900/50 focus:ring-0">
                     Revoke
                   </Button>
                 </div>
               </TableCell>
             </TableRow>
          </TableBody>
        </Table>
      </div>
    </CardContent>
  </Card>
</template>
