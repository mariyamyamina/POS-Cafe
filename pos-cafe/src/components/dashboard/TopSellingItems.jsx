import { useState } from 'react'
import { topSellingItems } from '../../data/dashboardData'
import {Icons} from '../../constants/icons'

const FILTERS = ['This Week', 'Last Week', 'This Month']

export const TopSellingItems = () => {
  const [filter, setFilter] = useState('This Week')
  const DropIcon = () => (
    <Icons.arrowDropDown/>
  )

  return (
    <div className="h-full bg-white rounded-lg border border-gray-100 shadow-sm p-4 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900">Top Selling Items</h3>
        <div className="relative">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="appearance-none bg-gray-50 border border-gray-200 text-[0.7rem] font-semibold text-gray-600 pl-3 pr-7 py-1.5 rounded-xl focus:outline-none cursor-pointer"
          >
            {FILTERS.map((f) => <option key={f}>{f}</option>)}
          </select>
          <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
            <DropIcon />
          </div>
        </div>
      </div>

      {/* Table header */}
      <div className="grid grid-cols-12 text-[0.6rem] font-semibold text-gray-400  pb-2 border-b border-gray-100">
        <div className="col-span-5">Items</div>
        <div className="col-span-3 text-center">Qty Sold</div>
        <div className="col-span-4 text-right">Revenue</div>
      </div>

      <div className="flex-1 divide-y divide-gray-50">
        {topSellingItems.map((item) => (
          <div key={item.rank} className="grid grid-cols-12 items-center py-3 hover:bg-gray-50/60 rounded-lg px-1 transition-colors">
            <div className="col-span-5 flex items-center gap-2.5">
              <span className="text-[0.6rem] text-gray-400 font-semibold w-4">{item.rank}.</span>
              <div className="w-5 h-5 rounded-lg bg-amber-50 flex items-center justify-center text-lg flex-shrink-0">
                {item.emoji}
              </div>
              <span className="text-[0.6rem] text-gray-700 font-medium truncate">{item.name}</span>
            </div>
            <div className="col-span-3 text-center text-[0.6rem] font-semibold text-gray-700">{item.qtySold}</div>
            <div className="col-span-4 text-right text-[0.6rem] font-semibold text-gray-800">{item.revenue}</div>
          </div>
        ))}
      </div>

      <button className="mt-4 w-full flex items-center justify-center gap-1 text-[0.6rem] font-semibold text-primary hover:underline pt-3 border-t border-gray-100">
        View All Products
        <Icons.chevronRight className="w-5 h-5"/>
       
      </button>
    </div>
  )
}

export default TopSellingItems
