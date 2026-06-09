import { useState } from 'react'
import { Icons } from '../../constants/icons'
import { useSidebar } from '../../hooks/useSidebar'
import { useAuth } from '../../hooks/useAuth'

export const Navbar = () => {
  const { toggleMobile } = useSidebar()
  const { user } = useAuth()
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const MenuIcon = Icons.menu
  const SearchIcon = Icons.search
  const CalIcon = Icons.calendar
  const BellIcon = Icons.notifications
  const DropIcon = Icons.arrowDropDown

  return (
    <header className="sticky top-0 z-10 h-16 bg-white border-b border-gray-100 flex items-center px-5 gap-4 shadow-sm">
      {/* Mobile menu button */}
      <button onClick={toggleMobile} className="lg:hidden text-gray-500 hover:text-primary">
        <MenuIcon className="w-6 h-6" />
      </button>

      {/* Search */}
      <div className="relative flex-1 max-w-sm hidden sm:block">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full pl-9 pr-20 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 bg-gray-200 px-1.5 py-0.5 rounded font-medium">
          Ctrl + K
        </span>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        {/* Date range */}
        <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-600 cursor-pointer hover:border-primary/40 transition-colors">
          <CalIcon className="w-4 h-4 text-gray-400" />
          <span>May 15 - May 21, 2024</span>
          <DropIcon className="w-4 h-4 text-gray-400" />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-gray-50 border border-gray-200 text-gray-500 hover:border-primary/40 hover:text-primary transition-all"
          >
            <BellIcon className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-violet-500 rounded-full border-2 border-white" />
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-12 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50">
              <p className="font-semibold text-gray-800 mb-3">Notifications</p>
              <p className="text-sm text-gray-400 text-center py-4">No new notifications</p>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen((v) => !v)}
            className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all"
          >
            <div className="w-8 h-8 rounded-lg bg-primary text-white font-bold text-sm flex items-center justify-center">
              {user?.avatar || 'AD'}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-gray-800 leading-tight">{user?.name || 'Admin User'}</p>
              <p className="text-xs text-gray-400">{user?.role || 'Administrator'}</p>
            </div>
            <DropIcon className="w-4 h-4 text-gray-400 hidden sm:block" />
          </button>
          {profileOpen && (
            <div className="absolute right-0 top-12 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
              <button className="w-full px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 text-left">Profile</button>
              <button className="w-full px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 text-left">Settings</button>
              <hr className="my-1 border-gray-100" />
              <button className="w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50 text-left">Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
