import { http, HttpResponse } from 'msw'

export const handlers = [
  // Authentication Mock
  http.post('/api/auth/login', async ({ request }) => {
    const body = await request.json() as any
    if (body.username === 'admin' && body.password === 'password') {
      return HttpResponse.json({
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        user: { id: 1, name: 'Admin User', role: 'SUPER_AGENT' }
      })
    }
    return new HttpResponse(null, { status: 401, statusText: 'Unauthorized' })
  }),
  // Dashboard mock metrics
  http.get('/api/dashboard/metrics', () => {
    return HttpResponse.json({
      totalLiquidity: 450000000,
      activeAgents: 1240,
      pendingDisbursements: 45,
      riskAlerts: 3
    })
  })
]
