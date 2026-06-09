import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './hooks/useAuth'
import { SidebarProvider } from './hooks/useSidebar'
import AppRoutes from './routes/AppRoutes'

import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './styles/index.css'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SidebarProvider>
          <AppRoutes />
          <ToastContainer/>
        </SidebarProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
