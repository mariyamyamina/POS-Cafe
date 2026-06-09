import { recentTransactions } from '../../data/dashboardData'
import Badge from '../ui/Badge'

export const RecentTransactions = () => {
  const InvIcon = () => (
    <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center">
      <svg className="w-4 h-4 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    </div>
  )

  return (
    <div className="h-full bg-white rounded-lg border border-gray-100 shadow-sm p-4 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900">Recent Transactions</h3>
        <button className="text-[0.6rem] font-semibold text-primary hover:underline">View All</button>
      </div>

      <div className="flex-1 space-y-3">
        {recentTransactions.map((tx) => (
          <div key={tx.id} className="flex items-center gap-3 hover:bg-gray-50/60 rounded-lg px-1 transition-colors">
            <InvIcon />
            <div className="flex-1 min-w-0">
              <p className="text-[0.7rem] font-semibold text-gray-800">{tx.id}</p>
              <p className="text-[0.6rem] text-gray-400 truncate">{tx.time}</p>
            </div>
            <div className="text-right">
              <p className="text-[0.7rem] font-bold text-gray-900">{tx.amount}</p>
              <Badge label={tx.status} variant="success" className='text-[0.6rem]' />
            </div>
          </div>
        ))}
      </div>

      <button className="mt-4 w-full flex items-center justify-center gap-1 text-xs font-semibold text-primary hover:underline pt-3 border-t border-gray-100">
        View All Transactions
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  )
}

export default RecentTransactions
