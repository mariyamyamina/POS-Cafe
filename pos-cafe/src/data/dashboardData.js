export const dashboardStats = [
  {
    id: 1,
    label: 'Total Sales',
    value: '₹45,231.89',
    change: '+18.6%',
    positive: true,
    iconBg: 'bg-violet-500',
    iconColor: 'text-white',
    icon: 'cart',
  },
  {
    id: 2,
    label: 'Total Orders',
    value: '324',
    change: '+12.4%',
    positive: true,
    iconBg: 'bg-emerald-500',
    iconColor: 'text-white',
    icon: 'trending',
  },
  {
    id: 3,
    label: 'Total Customers',
    value: '156',
    change: '+8.7%',
    positive: true,
    iconBg: 'bg-orange-500',
    iconColor: 'text-white',
    icon: 'customers',
  },
  {
    id: 4,
    label: 'Average Order Value',
    value: '₹139.61',
    change: '+6.3%',
    positive: true,
    iconBg: 'bg-blue-500',
    iconColor: 'text-white',
    icon: 'money',
  },
  {
    id: 5,
    label: 'Total Profit',
    value: '₹12,542.30',
    change: '+16.8%',
    positive: true,
    iconBg: 'bg-purple-500',
    iconColor: 'text-white',
    icon: 'orders',
  },
]

export const salesChartData = [
  { date: '15 May', sales: 6200, lastWeek: 5800 },
  { date: '16 May', sales: 7100, lastWeek: 6300 },
  { date: '17 May', sales: 8500, lastWeek: 7200 },
  { date: '18 May', sales: 4200, lastWeek: 3800 },
  { date: '19 May', sales: 5600, lastWeek: 4900 },
  { date: '20 May', sales: 7300, lastWeek: 6100 },
  { date: '21 May', sales: 8900, lastWeek: 7500 },
]

export const topSellingItems = [
  { rank: 1, name: 'Cappuccino', qtySold: 124, revenue: '₹6,820.00', emoji: '☕' },
  { rank: 2, name: 'Latte', qtySold: 98, revenue: '₹5,390.00', emoji: '🍵' },
  { rank: 3, name: 'Chocolate Muffin', qtySold: 87, revenue: '₹3,915.00', emoji: '🧁' },
  { rank: 4, name: 'Cold Coffee', qtySold: 76, revenue: '₹3,420.00', emoji: '🧋' },
  { rank: 5, name: 'Veg Sandwich', qtySold: 65, revenue: '₹2,860.00', emoji: '🥪' },
]

export const recentTransactions = [
  { id: '#INV-000325', time: '21 May 2024, 11:42 AM', amount: '₹265.00', status: 'Completed' },
  { id: '#INV-000324', time: '21 May 2024, 11:35 AM', amount: '₹450.00', status: 'Completed' },
  { id: '#INV-000323', time: '21 May 2024, 11:28 AM', amount: '₹120.00', status: 'Completed' },
  { id: '#INV-000322', time: '21 May 2024, 11:15 AM', amount: '₹360.00', status: 'Completed' },
  { id: '#INV-000321', time: '21 May 2024, 11:03 AM', amount: '₹220.00', status: 'Completed' },
]

export const lowStockAlerts = [
  { name: 'Whole Beans', unit: '200g', stock: 4, emoji: '☕' },
  { name: 'Milk', unit: '1 Ltr', stock: 6, emoji: '🥛' },
  { name: 'Chocolate Syrup', unit: '500ml', stock: 3, emoji: '🍫' },
  { name: 'Paper Cups', unit: '100 pcs', stock: 3, emoji: '🥤' },
  { name: 'Sugar', unit: '1kg', stock: 5, emoji: '🍬' },
]

export const quickActions = [
  { label: 'New Bill', icon: 'billing', color: 'text-violet-600', bg: 'bg-violet-50' },
  { label: 'Add Product', icon: 'products', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'New Order', icon: 'orders', color: 'text-orange-500', bg: 'bg-orange-50' },
  { label: 'Add Customer', icon: 'customers', color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Reports', icon: 'reports', color: 'text-purple-600', bg: 'bg-purple-50' },
]
