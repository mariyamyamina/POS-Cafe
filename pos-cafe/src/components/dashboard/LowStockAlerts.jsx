import { lowStockAlerts } from '../../data/dashboardData'
import {Icons} from '../../constants/icons'

const stockColor = (stock) => {
  if (stock <= 3) return 'text-red-500'
  if (stock <= 6) return 'text-amber-500'
  return 'text-emerald-500'
}

export const LowStockAlerts = () => {
  const WarnIcon = () => (
    <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  )

  return (
    <div className="h-full bg-white rounded-lg border border-gray-100 rounded-lg shadow-sm p-3 mb-10">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <WarnIcon />
          <h3 className="font-bold text-gray-900">Low Stock Alerts</h3>
        </div>
        <button className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
          View All Alerts
          <Icons.chevronRight className='h-5 w-5'/>
        </button>
      </div>

      <div className="flex flex-wrap gap-2 border border-gray-100 rounded-lg p-1.5">
        {lowStockAlerts.map((item) => (
          <div
            key={item.name}
            className="flex flex-col items-center gap-2 bg-white border border-gray-100 rounded-xl p-3 min-w-[90px] flex-1"
          >
            <div className="w-5 h-5  bg-white flex items-center justify-center text-2xl shadow-sm">
              {item.emoji}
            </div>
            <div className="text-center">
              <p className="text-[0.6rem] font-semibold text-gray-700 leading-tight">{item.name}</p>
              <p className="text-[0.6rem] text-gray-400">{item.unit}</p>
              <p className={`text-[0.6rem] font-bold mt-1 ${stockColor(item.stock)}`}>
                Stock: {item.stock}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LowStockAlerts
