import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import { useSidebar } from '../../hooks/useSidebar'
import { COLORS } from '../../constants/colors'

export const MainLayout = () => {
  const location = useLocation()
  const { collapsed } = useSidebar()



  const isDashboard = location.pathname === '/dashboard'
  const showLayoutItems = isDashboard
  const isBilling = location.pathname === '/billing'

  return (
    <div className="h-screen w-screen flex overflow-hidden" style={{ background: COLORS.gray[50] }}>
      <Sidebar />

      <div className="flex-1 min-w-0 flex flex-col overflow-hidden transition-all duration-300 ml-0 lg:ml-[14%]">
        {showLayoutItems && <Navbar />}

        <main className={`flex-1 min-h-0 ${isBilling ? 'overflow-hidden' : 'overflow-auto'}`}>
          <Outlet />
        </main>

        {showLayoutItems && (
          <footer className="flex-shrink-0 px-5 py-3 border-t border-gray-100 bg-white flex items-center justify-between text-xs text-gray-400">
            <span>© 2024 POS Cafe. All rights reserved.</span>
            <span>Made with <span className="text-red-400">♥</span> for your business</span>
          </footer>
        )}
      </div>
    </div>
  )
}

export default MainLayout