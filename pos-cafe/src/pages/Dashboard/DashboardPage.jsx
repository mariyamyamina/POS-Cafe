import StatCard from '../../components/dashboard/StatCard'
import SalesChart from '../../components/dashboard/SalesChart'
import TopSellingItems from '../../components/dashboard/TopSellingItems'
import RecentTransactions from '../../components/dashboard/RecentTransactions'
import LowStockAlerts from '../../components/dashboard/LowStockAlerts'
import QuickActions from '../../components/dashboard/QuickActions'
import { dashboardStats } from '../../data/dashboardData'

const DashboardPage = () => {
  return (
    <div className="space-y-5 m-4">
      
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-5 items-stretch">
        <div className="lg:col-span-3 h-full">
          <SalesChart />
        </div>

        <div className="lg:col-span-2 h-full">
          <TopSellingItems />
        </div>

        <div className="lg:col-span-2 h-full" >
          <RecentTransactions/>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 items-stretch">
  
        {/* Bottom panels stacked in 2 cols */}
        <div className="lg:col-span-3 h-[80%]">
          <LowStockAlerts />
        </div>

        <div className='lg:col-span-2 h-[80%]'>
          <QuickActions />
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
