export interface Transaction {
  id: string
  date: string
  amount: number
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'ALLOCATION'
  status: 'COMPLETED' | 'PENDING' | 'FAILED'
  agentId: string
}

export interface RiskAlert {
  id: string
  severity: 'HIGH' | 'MEDIUM' | 'LOW'
  message: string
  timestamp: string
}

export interface DashboardMetrics {
  totalLiquidity: number
  activeAgents: number
  pendingDisbursements: number
  riskAlerts: number
}
