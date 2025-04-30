import { Suspense } from 'react'
import MetricsChart from '@/components/MetricsChart'
import StatusCards from '@/components/StatusCards'
import DataGrid from '@/components/DataGrid'
import Loading from '@/components/Loading'

export default function Dashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Metrics Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Suspense fallback={<Loading />}>
          <StatusCards />
        </Suspense>
      </div>

      <div className="grid grid-cols-1 mb-8">
        <Suspense fallback={<Loading />}>
          <MetricsChart />
        </Suspense>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Suspense fallback={<Loading />}>
          <DataGrid />
        </Suspense>
      </div>
    </div>
  )
} 