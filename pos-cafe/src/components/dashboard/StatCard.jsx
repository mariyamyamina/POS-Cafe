import { Icons } from '../../constants/icons'

const TrendUp = Icons.arrowUp
const TrendDown = Icons.arrowDown

export const StatCard = ({ stat }) => {
  const Icon = Icons[stat.icon]

  return (
    <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-3 flex items-center gap-4 hover:shadow-md transition-shadow">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${stat.iconBg}`}>
        <Icon className={`w-5 h-5 ${stat.iconColor}`} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500 font-medium truncate">{stat.label}</p>
        <p className="text-lg font-extrabold text-gray-900 mt-1 leading-tight">{stat.value}</p>
        <div className="flex items-center gap-1 mt-0.5">
          {stat.positive ? (
            <TrendUp className="w-3 h-3 text-emerald-500" />
          ) : (
            <TrendDown className="w-3 h-3 text-red-500" />
          )}
          <span className={`text-xs font-semibold ${stat.positive ? 'text-emerald-500' : 'text-red-500'}`}>
            {stat.change}
          </span>
          <span className="text-xs text-gray-400">vs last week</span>
        </div>
      </div>
    </div>
  )
}

export default StatCard
