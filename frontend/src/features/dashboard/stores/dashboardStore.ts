import { ref, reactive } from 'vue'
import type { DashboardMetrics, Transaction, RiskAlert } from '../types'

const globalMetrics = ref<DashboardMetrics>({
  totalLiquidity: 0,
  activeAgents: 0,
  pendingDisbursements: 0,
  riskAlerts: 0
})
const globalTransactions = ref<Transaction[]>([])
const globalAlerts = ref<RiskAlert[]>([])
const globalIsLoading = ref(false)

export const useDashboardStore = () => {
  const metrics = globalMetrics
  const transactions = globalTransactions
  const alerts = globalAlerts
  const isLoading = globalIsLoading

  const fetchDashboardData = async () => {
    isLoading.value = true
    try {
      const response = await fetch('/api/dashboard/metrics').catch(() => null)
      if (response && response.ok) {
        metrics.value = await response.json()
      } else {
        metrics.value = {
          totalLiquidity: 450000000,
          activeAgents: 1240,
          pendingDisbursements: 45,
          riskAlerts: 3
        }
      }

      // Mocking transaction list manually for visual testing
      transactions.value = [
        { id: 'TXN-100234', date: new Date().toISOString(), amount: 5000000, type: 'ALLOCATION', status: 'COMPLETED', agentId: 'AGT-001' },
        { id: 'TXN-100235', date: new Date(Date.now() - 3600000).toISOString(), amount: 250000, type: 'WITHDRAWAL', status: 'PENDING', agentId: 'AGT-042' },
        { id: 'TXN-100236', date: new Date(Date.now() - 8600000).toISOString(), amount: 1500000, type: 'DEPOSIT', status: 'COMPLETED', agentId: 'AGT-108' },
        { id: 'TXN-100237', date: new Date(Date.now() - 14400000).toISOString(), amount: 80000, type: 'WITHDRAWAL', status: 'FAILED', agentId: 'AGT-089' }
      ]

      alerts.value = [
        { id: 'ALT-1', severity: 'HIGH', message: 'Liquidity dip below threshold on Central Node', timestamp: new Date().toISOString() },
        { id: 'ALT-2', severity: 'MEDIUM', message: 'Repeated failed deposits from AGT-089', timestamp: new Date(Date.now() - 14400000).toISOString() }
      ]
    } finally {
      isLoading.value = false
    }
  }

  return reactive({ metrics: globalMetrics, transactions: globalTransactions, alerts: globalAlerts, isLoading: globalIsLoading, fetchDashboardData })
}
