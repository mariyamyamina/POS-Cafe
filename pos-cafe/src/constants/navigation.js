import { ROUTES } from './routes'

export const NAV_ITEMS = [
  { label: 'Dashboard', path: ROUTES.dashboard, icon: 'dashboard' },
  { label: 'Billing', path: ROUTES.billing, icon: 'billing' },
  // { label: 'Orders', path: ROUTES.orders, icon: 'orders' },
  // { label: 'Products', path: ROUTES.products, icon: 'products' },
  { label: 'Inventory', path: ROUTES.inventory, icon: 'inventory' },
  { label: 'Item Request', path: ROUTES.item_request, icon: 'orders' },
  // { label: 'Suppliers', path: ROUTES.suppliers, icon: 'suppliers' },
  { label: 'Sales Report', path: ROUTES.reports, icon: 'reports' },
  // { label: 'Expenses', path: ROUTES.expenses, icon: 'expenses' },
  { label: 'Users', path: ROUTES.users, icon: 'users' },
  { label: 'Settings', path: ROUTES.settings, icon: 'settings' },
]

export const NAV_BOTTOM = [
  { label: 'Help & Support', path: '/help', icon: 'help' },
  { label: 'Logout', path: ROUTES.login, icon: 'logout' },
]
