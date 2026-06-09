import { Routes, Route, Navigate } from 'react-router-dom'
import { ROUTES } from '../constants/routes'

import LoginPage from '../pages/Auth/LoginPage'
import RegisterPage from '../pages/Auth/RegisterPage'
import MainLayout from '../components/layout/MainLayout'
import DashboardPage from '../pages/Dashboard/DashboardPage'
import PlaceholderPage from '../pages/PlaceholderPage'
import ProtectedRoute from './ProtectedRoute'
import BillingPage from '../pages/Billing/BillingPage'
import InventoryPage from '../pages/Inventory/InventoryPage'
import InventoryAddPage from '../pages/Inventory/InventoryAddPage'
import InventoryEditPage from '../pages/Inventory/InventoryEditPage'
import ItemRequestPage from '../pages/ItemRequest/ItemRequestPage'
import ItemRequestAddPage from '../pages/ItemRequest/ItemRequestAddPage'
import ItemRequestEditPage from '../pages/ItemRequest/ItemRequestEditPage'
import SalesReportPage from '../pages/SalesReport/SalesReportPage'



const AppRoutes = () => (
  <Routes>
    {/* Auth */}
    <Route path={ROUTES.login} element={<LoginPage />} />
    <Route path={ROUTES.register} element={<RegisterPage />} />

    {/* Protected app */}
    <Route
      path="/"
      element={
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      }
    >
      <Route index element={<Navigate to={ROUTES.dashboard} replace />} />
      <Route path={ROUTES.dashboard} element={<DashboardPage />} />
      <Route path={ROUTES.billing} element={<BillingPage />} />
      {/* <Route path={ROUTES.orders} element={<PlaceholderPage />} />
      <Route path={ROUTES.products} element={<PlaceholderPage />} /> */}
      <Route path={ROUTES.inventory} element={<InventoryPage />} />
      <Route path="/inventory/add" element={<InventoryAddPage />} />
      <Route path="/inventory/edit/:id" element={<InventoryEditPage />} />
      <Route path={ROUTES.item_request} element={<ItemRequestPage />} />
      <Route path={ROUTES.item_request_add} element={<ItemRequestAddPage />} />
      <Route path={ROUTES.item_request_edit} element={<ItemRequestEditPage />} />
      {/* <Route path={ROUTES.suppliers} element={<PlaceholderPage />} /> */}
      <Route path={ROUTES.reports} element={<SalesReportPage />} />
      {/* <Route path={ROUTES.expenses} element={<PlaceholderPage />} /> */}
      <Route path={ROUTES.users} element={<PlaceholderPage />} />
      <Route path={ROUTES.settings} element={<PlaceholderPage />} />
      <Route path="/help" element={<PlaceholderPage />} />
    </Route>

    {/* Fallback */}
    <Route path="*" element={<Navigate to={ROUTES.login} replace />} />
  </Routes>
)

export default AppRoutes
