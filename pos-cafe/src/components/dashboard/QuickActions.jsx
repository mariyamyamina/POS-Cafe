import { quickActions } from '../../data/dashboardData'
import { Icons } from '../../constants/icons'

export const QuickActions = () => (
  <div className="h-full bg-white rounded-lg border border-gray-100 shadow-sm p-5">
    <h3 className="font-bold text-gray-900 mb-2">Quick Actions</h3>
    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
      {quickActions.map((action) => {
        const Icon = Icons[action.icon]
        return (
          <button
            key={action.label}
            className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50 border border-gray-100 hover:border-gray-200 transition-all group"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.bg} group-hover:scale-110 transition-transform`}>
              <Icon className={`w-5 h-5 ${action.color}`} />
            </div>
            <span className="text-[0.6rem] font-semibold text-gray-600 text-center leading-tight">{action.label}</span>
          </button>
        )
      })}
    </div>
  </div>
)

export default QuickActions
