import {Icons} from '../../constants/icons'
import { useState } from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import { salesChartData } from '../../data/dashboardData'

const FILTERS = ['Daily', 'Weekly', 'Monthly']

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-100 rounded-xl shadow-lg p-3 text-xs">
        <p className="font-semibold text-gray-700 mb-1">{label}</p>
        <p className="text-violet-600">Sales: ₹{payload[0]?.value?.toLocaleString()}</p>
        <p className="text-gray-400">Last Week: ₹{payload[1]?.value?.toLocaleString()}</p>
      </div>
    )
  }
  return null
}

export const SalesChart = () => {
  const [filter, setFilter] = useState('Daily')

  return (
    <div className="h-full bg-white rounded-lg border border-gray-100 shadow-sm p-3">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold text-gray-900">Sales Overview</h3>
       <div className="relative">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="appearance-none bg-gray-50 border border-gray-200 text-[0.7rem] font-semibold text-gray-600 pl-3 pr-7 py-1.5 rounded-xl focus:outline-none cursor-pointer"
          >
            {FILTERS.map((f) => <option key={f}>{f}</option>)}
          </select>
          <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
            <Icons.arrowDropDown />
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-0.5 bg-violet-600 rounded" />
          <span className="text-xs text-gray-500">Sales (₹)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 border-t-2 border-dashed border-violet-300 rounded" />
          <span className="text-xs text-gray-500">Last Week (₹)</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={salesChartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="lastGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#C4B5FD" stopOpacity={0.1} />
              <stop offset="95%" stopColor="#C4B5FD" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="sales"
            stroke="#7C3AED"
            strokeWidth={2.5}
            fill="url(#salesGrad)"
            dot={false}
            activeDot={{ r: 5, fill: '#7C3AED' }}
          />
          <Area
            type="monotone"
            dataKey="lastWeek"
            stroke="#C4B5FD"
            strokeWidth={2}
            strokeDasharray="5 4"
            fill="url(#lastGrad)"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Summary row */}
      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100 bg-violet-100 rounded-lg p-3">
        <div>
          <p className="text-[0.6rem] text-gray-500">This Week Sales</p>
          <p className="text-base font-extrabold text-gray-900">₹45,231.89</p>
        </div>
        <div>
          <p className="text-[0.6rem] text-gray-500">Last Week Sales</p>
          <p className="text-base font-extrabold text-gray-900">₹38,132.62</p>
        </div>
        <div className="flex items-center gap-1 ml-auto">
          <span className="text-[0.6rem] font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">▲ 18.6%</span>
        </div>
      </div>
    </div>
  )
}

export default SalesChart
