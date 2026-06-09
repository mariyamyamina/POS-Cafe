import { useLocation } from 'react-router-dom'
import { Icons } from '../constants/icons'

const pageMeta = {
  '/billing': { icon: 'billing', color: 'bg-violet-100 text-violet-600', desc: 'Create and manage customer bills' },
  // '/orders': { icon: 'orders', color: 'bg-orange-100 text-orange-500', desc: 'Track and manage all orders' },
  // '/products': { icon: 'products', color: 'bg-emerald-100 text-emerald-600', desc: 'Manage your product catalog' },
  '/inventory': { icon: 'inventory', color: 'bg-blue-100 text-blue-600', desc: 'Monitor stock levels in real time' },
  '/item_request': { icon: 'orders', color: 'bg-pink-100 text-pink-600', desc: 'View and manage Items' },
  // '/suppliers': { icon: 'suppliers', color: 'bg-amber-100 text-amber-600', desc: 'Manage your supplier network' },
  '/reports': { icon: 'reports', color: 'bg-purple-100 text-purple-600', desc: 'View detailed business analytics' },
  // '/expenses': { icon: 'expenses', color: 'bg-red-100 text-red-500', desc: 'Track and categorize expenses' },
  '/users': { icon: 'users', color: 'bg-cyan-100 text-cyan-600', desc: 'Manage system users and roles' },
  '/settings': { icon: 'settings', color: 'bg-gray-100 text-gray-600', desc: 'Configure system preferences' },
  '/help': { icon: 'help', color: 'bg-green-100 text-green-600', desc: 'Get help and support' },
}

const PlaceholderPage = () => {
  const { pathname } = useLocation()
  const meta = pageMeta[pathname] || { icon: 'dashboard', color: 'bg-violet-100 text-violet-600', desc: 'Page coming soon' }
  const Icon = Icons[meta.icon]
  const pageName = pathname.replace('/', '').replace('-', ' ')

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${meta.color.split(' ')[0]}`}>
        <Icon className={`w-10 h-10 ${meta.color.split(' ')[1]}`} />
      </div>
      <div className="text-center">
        <h2 className="text-2xl font-extrabold text-gray-900 capitalize">{pageName}</h2>
        <p className="text-gray-500 mt-2">{meta.desc}</p>
        <p className="text-sm text-gray-400 mt-1">This module is under construction.</p>
      </div>
      <div className="flex flex-wrap gap-3 justify-center mt-2">
        <div className="px-4 py-2 bg-violet-50 border border-violet-200 rounded-xl text-sm text-violet-600 font-medium">
          🚧 Coming Soon
        </div>
      </div>
    </div>
  )
}

export default PlaceholderPage
