<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { TrendingUp, TrendingDown, GripVertical, CheckCircle2, Loader2, MoreVertical, ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight } from 'lucide-vue-next'

const mockTransactions = [
  { id: "TX-7809", type: "Disbursement", status: "In Process", statusColor: "text-zinc-400", statusIcon: Loader2, amount: "$24,500", fee: "$25", reviewer: "Eddie Lake" },
  { id: "TX-7810", type: "Liquidity Top-up", status: "Done", statusColor: "text-emerald-500", statusIcon: CheckCircle2, amount: "$150,000", fee: "$0", reviewer: "Eddie Lake" },
  { id: "TX-7811", type: "Agent Withdrawal", status: "In Process", statusColor: "text-zinc-400", statusIcon: Loader2, amount: "$3,200", fee: "$15", reviewer: "Jamik Tashpulatov" },
  { id: "TX-7812", type: "Merchant Settlement", status: "Done", statusColor: "text-emerald-500", statusIcon: CheckCircle2, amount: "$8,950", fee: "$50", reviewer: "" },
  { id: "TX-7813", type: "Commission Payout", status: "Done", statusColor: "text-emerald-500", statusIcon: CheckCircle2, amount: "$1,120", fee: "$0", reviewer: "" }
]
</script>

<template>
  <div class="flex flex-col w-full min-h-full">
    <!-- Main Content -->
    <div class="p-6 md:p-8 bg-zinc-50 dark:bg-zinc-950 space-y-6">
      
      <!-- 4 Metric Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <!-- Card 1 -->
        <Card class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden">
          <CardHeader class="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardTitle class="text-xs font-medium text-zinc-500 dark:text-zinc-400">Total Liquidity</CardTitle>
            <div class="flex items-center text-[10px] bg-zinc-100/50 dark:bg-zinc-800/50 px-2 py-0.5 rounded-full text-zinc-600 dark:text-zinc-300">
               <TrendingUp class="w-3 h-3 mr-1 text-zinc-500 dark:text-zinc-400" /> +12.5%
            </div>
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">$1,250.00</div>
            <p class="text-xs text-zinc-600 dark:text-zinc-300 flex items-center font-medium mt-4">
              Trending up this month <TrendingUp class="w-3 h-3 ml-1" />
            </p>
            <p class="text-[10px] text-zinc-500 dark:text-zinc-500 mt-1">Float distributed over last 6 months</p>
          </CardContent>
        </Card>

        <!-- Card 2 -->
        <Card class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden">
          <CardHeader class="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardTitle class="text-xs font-medium text-zinc-500 dark:text-zinc-400">Active Agents</CardTitle>
            <div class="flex items-center text-[10px] bg-zinc-100/50 dark:bg-zinc-800/50 px-2 py-0.5 rounded-full text-zinc-600 dark:text-zinc-300">
               <TrendingDown class="w-3 h-3 mr-1 text-zinc-500 dark:text-zinc-400" /> -20%
            </div>
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">1,234</div>
            <p class="text-xs text-zinc-600 dark:text-zinc-300 flex items-center font-medium mt-4">
              Down 20% this period <TrendingDown class="w-3 h-3 ml-1" />
            </p>
            <p class="text-[10px] text-zinc-500 dark:text-zinc-500 mt-1">Acquisition needs attention</p>
          </CardContent>
        </Card>

        <!-- Card 3 -->
        <Card class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden">
          <CardHeader class="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardTitle class="text-xs font-medium text-zinc-500 dark:text-zinc-400">Transactions</CardTitle>
            <div class="flex items-center text-[10px] bg-zinc-100/50 dark:bg-zinc-800/50 px-2 py-0.5 rounded-full text-zinc-600 dark:text-zinc-300">
               <TrendingUp class="w-3 h-3 mr-1 text-zinc-500 dark:text-zinc-400" /> +12.5%
            </div>
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">45,678</div>
            <p class="text-xs text-zinc-600 dark:text-zinc-300 flex items-center font-medium mt-4">
              Strong user retention <TrendingUp class="w-3 h-3 ml-1" />
            </p>
            <p class="text-[10px] text-zinc-500 dark:text-zinc-500 mt-1">Engagement exceed targets</p>
          </CardContent>
        </Card>

        <!-- Card 4 -->
        <Card class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden">
          <CardHeader class="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardTitle class="text-xs font-medium text-zinc-500 dark:text-zinc-400">Growth Rate</CardTitle>
            <div class="flex items-center text-[10px] bg-zinc-100/50 dark:bg-zinc-800/50 px-2 py-0.5 rounded-full text-zinc-600 dark:text-zinc-300">
               <TrendingUp class="w-3 h-3 mr-1 text-zinc-500 dark:text-zinc-400" /> +4.5%
            </div>
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">4.5%</div>
            <p class="text-xs text-zinc-600 dark:text-zinc-300 flex items-center font-medium mt-4">
              Steady performance increase <TrendingUp class="w-3 h-3 ml-1" />
            </p>
            <p class="text-[10px] text-zinc-500 dark:text-zinc-500 mt-1">Meets growth projections</p>
          </CardContent>
        </Card>

      </div>

      <!-- Area Chart Block -->
      <Card class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm col-span-full">
        <CardHeader class="flex flex-col sm:flex-row sm:items-center items-start justify-between gap-4 sm:gap-0 pb-2 border-b border-zinc-200/50 dark:border-zinc-800/50">
          <div>
            <CardTitle class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Area Chart - Interactive</CardTitle>
            <CardDescription class="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Showing total liquidity volume for the last 3 months</CardDescription>
          </div>
          <Select defaultValue="3m">
            <SelectTrigger class="w-[140px] h-8 text-xs bg-white dark:bg-zinc-900 border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300">
              <SelectValue placeholder="Last 3 months" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1m">Last 1 month</SelectItem>
              <SelectItem value="3m">Last 3 months</SelectItem>
              <SelectItem value="6m">Last 6 months</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent class="pt-6 pb-2">
          
          <!-- Native CSS/SVG Area Chart Mock -->
          <div class="w-full h-[280px] relative">
            <svg class="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 1000 280">
              <!-- Grid Lines -->
              <line x1="0" y1="40" x2="1000" y2="40" stroke="currentColor" class="text-zinc-800/60" stroke-width="1.5" stroke-dasharray="4"/>
              <line x1="0" y1="120" x2="1000" y2="120" stroke="currentColor" class="text-zinc-800/60" stroke-width="1.5" stroke-dasharray="4"/>
              <line x1="0" y1="200" x2="1000" y2="200" stroke="currentColor" class="text-zinc-800/60" stroke-width="1.5" stroke-dasharray="4"/>
              
              <defs>
                <linearGradient id="gradientMobile" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#059669" stop-opacity="0.3"/> <!-- emerald-600 -->
                  <stop offset="100%" stop-color="#059669" stop-opacity="0.01"/>
                </linearGradient>
                <linearGradient id="gradientDesktop" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#10b981" stop-opacity="0.6"/> <!-- emerald-500 -->
                  <stop offset="100%" stop-color="#10b981" stop-opacity="0.05"/>
                </linearGradient>
              </defs>

              <!-- Mobile Line (Background Lower) -->
              <!-- Hardcoded organic bezier spline sequence to mimic the screenshot -->
              <path d="M0,230 C20,240 40,210 60,225 C80,240 100,200 120,210 C140,220 160,240 180,215 C200,190 220,245 240,235 C260,225 280,180 300,200 C320,220 340,250 360,240 C380,230 400,190 420,200 C440,210 460,260 480,240 C500,220 520,165 540,190 C560,215 580,250 600,230 C620,210 640,180 660,190 C680,200 700,220 720,200 C740,180 760,240 780,215 C800,190 820,230 840,220 C860,210 880,170 900,185 C920,200 940,235 960,220 C980,205 990,190 1000,180 L1000,280 L0,280 Z" fill="url(#gradientMobile)" />
              <path d="M0,230 C20,240 40,210 60,225 C80,240 100,200 120,210 C140,220 160,240 180,215 C200,190 220,245 240,235 C260,225 280,180 300,200 C320,220 340,250 360,240 C380,230 400,190 420,200 C440,210 460,260 480,240 C500,220 520,165 540,190 C560,215 580,250 600,230 C620,210 640,180 660,190 C680,200 700,220 720,200 C740,180 760,240 780,215 C800,190 820,230 840,220 C860,210 880,170 900,185 C920,200 940,235 960,220 C980,205 990,190 1000,180" fill="none" stroke="#059669" stroke-width="2.5" />

              <!-- Desktop Line (Foreground Spiky) -->
              <path d="M0,210 C10,180 30,220 40,160 C50,100 70,200 80,170 C90,140 110,210 120,140 C130,70 150,190 160,130 C170,70 190,170 200,90 C210,10 230,150 240,150 C250,150 270,100 280,180 C290,260 310,120 320,180 C330,240 350,110 360,170 C370,230 390,90 400,140 C410,190 430,70 440,120 C450,170 470,40 480,80 C490,120 510,160 520,120 C530,80 550,40 560,90 C570,140 590,80 600,150 C610,220 630,70 640,140 C650,210 670,100 680,140 C690,180 710,60 720,120 C730,180 750,70 760,110 C770,150 790,50 800,100 C810,150 830,50 840,120 C850,190 870,40 880,100 C890,160 910,20 920,80 C930,140 950,50 960,120 C970,190 990,60 1000,100 L1000,280 L0,280 Z" fill="url(#gradientDesktop)" />
              <path d="M0,210 C10,180 30,220 40,160 C50,100 70,200 80,170 C90,140 110,210 120,140 C130,70 150,190 160,130 C170,70 190,170 200,90 C210,10 230,150 240,150 C250,150 270,100 280,180 C290,260 310,120 320,180 C330,240 350,110 360,170 C370,230 390,90 400,140 C410,190 430,70 440,120 C450,170 470,40 480,80 C490,120 510,160 520,120 C530,80 550,40 560,90 C570,140 590,80 600,150 C610,220 630,70 640,140 C650,210 670,100 680,140 C690,180 710,60 720,120 C730,180 750,70 760,110 C770,150 790,50 800,100 C810,150 830,50 840,120 C850,190 870,40 880,100 C890,160 910,20 920,80 C930,140 950,50 960,120 C970,190 990,60 1000,100" fill="none" stroke="#10b981" stroke-width="2.5" />
            </svg>

            <!-- X-Axis Labels -->
            <div class="absolute bottom-[-24px] w-full flex justify-between text-[10px] text-zinc-500 dark:text-zinc-500 font-medium pb-2 select-none">
              <span>Apr 1</span>
              <span>Apr 13</span>
              <span>Apr 25</span>
              <span>May 6</span>
              <span>May 18</span>
              <span>May 29</span>
              <span>Jun 10</span>
              <span>Jun 21</span>
            </div>
          </div>
          
          <!-- Chart Legend -->
          <div class="mt-10 flex justify-center items-center gap-6 text-xs text-zinc-600 dark:text-zinc-300 font-medium">
             <div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-sm bg-emerald-500"></div> Mobile</div>
             <div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-sm bg-emerald-600"></div> Desktop</div>
          </div>
        </CardContent>
      </Card>

      <!-- Recent Transactions Table -->
      <Card class="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm col-span-full">
        <CardContent class="p-0">
          <Table>
            <TableHeader class="bg-zinc-50/50 dark:bg-zinc-950/50 border-b border-zinc-200 dark:border-zinc-800">
              <TableRow class="hover:bg-transparent border-zinc-200 dark:border-zinc-800">
                <TableHead class="w-12 text-center"><Checkbox class="border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 data-[state=checked]:bg-zinc-700 data-[state=checked]:text-black data-[state=checked]:dark:text-zinc-50" /></TableHead>
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium h-11">Header</TableHead>
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium h-11">Section Type</TableHead>
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium h-11">Status</TableHead>
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium h-11 text-right">Target</TableHead>
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium h-11 text-right">Limit</TableHead>
                <TableHead class="text-zinc-500 dark:text-zinc-400 font-medium h-11">Reviewer</TableHead>
                <TableHead class="w-12 text-zinc-500 dark:text-zinc-400 h-11"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <template v-for="txn in mockTransactions" :key="txn.id">
                <TableRow class="border-zinc-200/60 dark:border-zinc-800/60 hover:bg-zinc-100/50 hover:dark:bg-zinc-800/30">
                  <TableCell class="text-center align-middle">
                     <Checkbox class="border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 data-[state=checked]:bg-zinc-700 data-[state=checked]:text-black data-[state=checked]:dark:text-zinc-50" />
                  </TableCell>
                  <TableCell class="font-medium text-zinc-700 dark:text-zinc-200">
                    <div class="flex items-center gap-2">
                       <GripVertical class="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-600" />
                       {{ txn.id }}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" class="bg-zinc-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 rounded-full font-normal px-2.5 py-0">
                      {{ txn.type }}
                    </Badge>
                  </TableCell>
                  <TableCell>
                     <div class="flex items-center text-sm" :class="txn.statusColor">
                       <component :is="txn.statusIcon" class="w-3.5 h-3.5 mr-2" :class="{'animate-spin': txn.status === 'In Process'}" />
                       {{ txn.status }}
                     </div>
                  </TableCell>
                  <TableCell class="text-zinc-600 dark:text-zinc-300 font-medium text-right">{{ txn.amount }}</TableCell>
                  <TableCell class="text-zinc-500 dark:text-zinc-400 text-right">{{ txn.fee }}</TableCell>
                  <TableCell>
                    <div v-if="txn.reviewer" class="text-zinc-600 dark:text-zinc-300 text-sm py-1.5">{{ txn.reviewer }}</div>
                    <div v-else class="py-1">
                      <Select>
                        <SelectTrigger class="h-8 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs text-zinc-500 dark:text-zinc-400 w-[150px]">
                          <SelectValue placeholder="Assign reviewer" />
                        </SelectTrigger>
                        <SelectContent class="bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300">
                          <SelectItem value="eddie" class="focus:bg-zinc-100 focus:dark:bg-zinc-800 cursor-pointer">Eddie Lake</SelectItem>
                          <SelectItem value="jamik" class="focus:bg-zinc-100 focus:dark:bg-zinc-800 cursor-pointer">Jamik Tashpulatov</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </TableCell>
                  <TableCell>
                    <MoreVertical class="w-4 h-4 text-zinc-500 dark:text-zinc-500 cursor-pointer hover:text-zinc-600 hover:dark:text-zinc-300 ml-auto" />
                  </TableCell>
                </TableRow>
              </template>
            </TableBody>
          </Table>
          
          <div class="flex flex-col sm:flex-row items-center justify-between px-4 py-3 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/30 gap-4">
            <div class="text-xs text-zinc-500 dark:text-zinc-500">
              0 of 30 row(s) selected.
            </div>
            <div class="flex items-center gap-4 sm:gap-6">
              <div class="flex items-center gap-2 hidden sm:flex">
                <span class="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Rows per page</span>
                <Select defaultValue="10">
                  <SelectTrigger class="h-8 w-[65px] border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs text-zinc-600 dark:text-zinc-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent class="bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 min-w-[65px]">
                     <SelectItem value="10" class="focus:bg-zinc-100 focus:dark:bg-zinc-800">10</SelectItem>
                     <SelectItem value="20" class="focus:bg-zinc-100 focus:dark:bg-zinc-800">20</SelectItem>
                     <SelectItem value="30" class="focus:bg-zinc-100 focus:dark:bg-zinc-800">30</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div class="text-xs text-zinc-500 dark:text-zinc-400 font-medium whitespace-nowrap">
                Page 1 of 3
              </div>
              <div class="flex items-center gap-1.5">
                <Button variant="outline" size="icon" class="h-8 w-8 border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 hover:dark:bg-zinc-800 hover:text-zinc-900 hover:dark:text-zinc-100 p-0">
                   <ChevronsLeft class="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" class="h-8 w-8 border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 hover:dark:bg-zinc-800 hover:text-zinc-900 hover:dark:text-zinc-100 p-0">
                   <ChevronLeft class="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" class="h-8 w-8 border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 hover:dark:bg-zinc-800 hover:text-zinc-900 hover:dark:text-zinc-100 p-0">
                   <ChevronRight class="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" class="h-8 w-8 border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 hover:dark:bg-zinc-800 hover:text-zinc-900 hover:dark:text-zinc-100 p-0">
                   <ChevronsRight class="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
    </div>
  </div>
</template>
