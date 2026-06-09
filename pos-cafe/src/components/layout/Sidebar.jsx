import { NavLink, useNavigate } from 'react-router-dom'
import { Icons } from '../../constants/icons'
import { NAV_ITEMS, NAV_BOTTOM } from '../../constants/navigation'
import { useSidebar } from '../../hooks/useSidebar'
import { useAuth } from '../../hooks/useAuth'
import { ROUTES } from '../../constants/routes'
import SidebarFooterUser from './SidebarFooter'
import { COLORS } from '../../constants/colors'

const NavItem = ({ item, collapsed }) => {
  const Icon = Icons[item.icon]
  const {user,logout} = useAuth()
  return (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        `sidebar-link ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-3' : ''}`
      }
      title={collapsed ? item.label : ''}
    >
      {Icon && <Icon className="w-5 h-5 flex-shrink-0" />}
      {!collapsed && <span>{item.label}</span>}
    </NavLink>
  )
}

export const Sidebar = () => {
  const { collapsed, mobileOpen, closeMobile } = useSidebar()
  const { user,logout } = useAuth()
  const navigate = useNavigate()
  const BrandIcon = Icons.brand
  const MenuIcon = Icons.menu

  const handleLogout = () => {
    logout()
    navigate(ROUTES.login)
  }

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={closeMobile}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full z-30 flex flex-col
          bg-sidebar transition-all duration-300 ease-in-out w-[14%]
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Brand */}
        <div className={`flex  flex-col items-center gap-3 px-4 py-5`}>
          <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: COLORS.primaryLight }}>
            <BrandIcon className="w-5 h-5 text-white" />
          </div>
            <div>
              <p className="text-white font-bold text-base leading-tight">POS Cafe</p>
            </div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto scrollbar-hide py-2 px-3 space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.path} item={item}/>
          ))}
        </nav>

        {/* Bottom Nav */}
        <div className="px-3 py-2 border-t border-white/10 space-y-0.5">
          {NAV_BOTTOM.map((item) =>
            item.label === 'Logout' ? (
              <button
                key={item.label}
                onClick={handleLogout}
                className={`sidebar-link w-full ${collapsed ? 'justify-center px-3' : ''}`}
                title={collapsed ? item.label : ''}
              >
                {(() => { const I = Icons[item.icon]; return <I className="w-5 h-5 flex-shrink-0" /> })()}
                {!collapsed && <span>{item.label}</span>}
              </button>
            ) : (
              <NavItem key={item.path} item={item} collapsed={collapsed} />
            )
          )}

           <SidebarFooterUser user={user} />
        </div>

      </aside>
    </>
  )
}

export default Sidebar
