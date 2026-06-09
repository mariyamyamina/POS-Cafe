// export const inventoryItems = [
//   // Beverage
//   { id: '1001', name: 'Black Tea', image: '/images/black-tea.png', emoji: '🍵', category: 'Beverage', price: 25.00, unit: 'Cup', purchased: 150, sold: 98, inStock: 52, lastUpdated: '31 May 2026, 10:00 AM' },
//   { id: '1002', name: 'Green Tea', image: '/images/green-tea.png', emoji: '🍵', category: 'Beverage', price: 30.00, unit: 'Cup', purchased: 120, sold: 85, inStock: 35, lastUpdated: '31 May 2026, 10:05 AM' },
//   { id: '1003', name: 'Masala Tea', image: '/images/masala-tea.png', emoji: '☕', category: 'Beverage', price: 35.00, unit: 'Cup', purchased: 180, sold: 140, inStock: 8, lastUpdated: '31 May 2026, 10:10 AM' },
//   { id: '1004', name: 'Lemon Tea', image: '/images/lemon-tea.png', emoji: '🍋', category: 'Beverage', price: 30.00, unit: 'Cup', purchased: 140, sold: 95, inStock: 45, lastUpdated: '31 May 2026, 10:15 AM' },
//   { id: '1005', name: 'Ginger Tea', image: '/images/ginger-tea.png', emoji: '🫚', category: 'Beverage', price: 35.00, unit: 'Cup', purchased: 130, sold: 90, inStock: 5, lastUpdated: '31 May 2026, 10:20 AM' },
//   { id: '1006', name: 'Elaichi Tea', image: '/images/elaichi-tea.png', emoji: '☕', category: 'Beverage', price: 35.00, unit: 'Cup', purchased: 125, sold: 88, inStock: 37, lastUpdated: '31 May 2026, 10:25 AM' },
//   { id: '1007', name: 'Milk Tea', image: '/images/milk-tea.png', emoji: '🥛', category: 'Beverage', price: 28.00, unit: 'Cup', purchased: 160, sold: 120, inStock: 40, lastUpdated: '31 May 2026, 10:30 AM' },
//   { id: '1008', name: 'Iced Tea', image: '/images/iced-tea.png', emoji: '🧊', category: 'Beverage', price: 45.00, unit: 'Glass', purchased: 110, sold: 75, inStock: 10, lastUpdated: '31 May 2026, 10:35 AM' },

//   // Steamed Timsum
//   { id: '2001', name: 'Veg Momos', image: '/images/veg-momos.png', emoji: '🥟', category: 'Steamed Timsum', price: 80.00, unit: 'Plate', purchased: 100, sold: 70, inStock: 0, lastUpdated: '31 May 2026, 10:15 AM' },
//   { id: '2002', name: 'Paneer Momos', image: '/images/paneer-momos.png', emoji: '🥟', category: 'Steamed Timsum', price: 100.00, unit: 'Plate', purchased: 90, sold: 65, inStock: 25, lastUpdated: '31 May 2026, 10:20 AM' },
//   { id: '2003', name: 'Chicken Momos', image: '/images/chicken-momos.png', emoji: '🥟', category: 'Steamed Timsum', price: 120.00, unit: 'Plate', purchased: 110, sold: 85, inStock: 25, lastUpdated: '31 May 2026, 10:25 AM' },

//   // Steamed Bun
//   { id: '3001', name: 'Veg Bun', image: '/images/veg-bun.png', emoji: '🥐', category: 'Steamed Bun', price: 40.00, unit: 'Pcs', purchased: 120, sold: 90, inStock: 0, lastUpdated: '31 May 2026, 10:30 AM' },
//   { id: '3002', name: 'Paneer Bun', image: '/images/paneer-bun.png', emoji: '🥐', category: 'Steamed Bun', price: 50.00, unit: 'Pcs', purchased: 100, sold: 75, inStock: 25, lastUpdated: '31 May 2026, 10:35 AM' },
//   { id: '3003', name: 'Chicken Bun', image: '/images/chicken-bun.png', emoji: '🥐', category: 'Steamed Bun', price: 60.00, unit: 'Pcs', purchased: 90, sold: 60, inStock: 3, lastUpdated: '31 May 2026, 10:40 AM' },

//   // Noodle / Dumplings
//   { id: '4001', name: 'Veg Noodles', image: '/images/veg-noodles.png', emoji: '🍜', category: 'Noodle/Dumplings', price: 120.00, unit: 'Bowl', purchased: 130, sold: 95, inStock: 5, lastUpdated: '31 May 2026, 10:45 AM' },
//   { id: '4002', name: 'Hakka Noodles', image: '/images/hakka-noodles.png', emoji: '🍜', category: 'Noodle/Dumplings', price: 140.00, unit: 'Bowl', purchased: 100, sold: 75, inStock: 25, lastUpdated: '31 May 2026, 10:50 AM' },
//   { id: '4003', name: 'Veg Dumplings', image: '/images/veg-dumplings.png', emoji: '🥟', category: 'Noodle/Dumplings', price: 90.00, unit: 'Plate', purchased: 110, sold: 80, inStock: 30, lastUpdated: '31 May 2026, 10:55 AM' },


//   // Porridge
//   { id: '5001', name: 'Rice Porridge', image: '/images/rice-porridge.png', emoji: '🍲', category: 'Porridge', price: 70.00, unit: 'Bowl', purchased: 80, sold: 55, inStock: 25, lastUpdated: '31 May 2026, 11:00 AM' },
//   { id: '5002', name: 'Veg Congee', image: '/images/chicken-congee.png', emoji: '🍲', category: 'Porridge', price: 90.00, unit: 'Bowl', purchased: 90, sold: 65, inStock: 25, lastUpdated: '31 May 2026, 11:05 AM' },
//   { id: '5003', name: 'Chicken Congee', image: '/images/chicken-congee.png', emoji: '🍲', category: 'Porridge', price: 110.00, unit: 'Bowl', purchased: 70, sold: 50, inStock: 0, lastUpdated: '31 May 2026, 11:10 AM' },

//   // Bake
//   { id: '6001', name: 'Egg Puff', image: '/images/egg-puff.png', emoji: '🥧', category: 'Bake', price: 35.00, unit: 'Pcs', purchased: 140, sold: 100, inStock: 40, lastUpdated: '31 May 2026, 11:15 AM' },
//   { id: '6002', name: 'Veg Puff', image: '/images/veg-puff.png', emoji: '🥧', category: 'Bake', price: 30.00, unit: 'Pcs', purchased: 150, sold: 110, inStock: 7, lastUpdated: '31 May 2026, 11:20 AM' },
//   { id: '6003', name: 'Cream Roll', image: '/images/cream-roll.png', emoji: '🥐', category: 'Bake', price: 45.00, unit: 'Pcs', purchased: 100, sold: 70, inStock: 30, lastUpdated: '31 May 2026, 11:25 AM' },
// ]

export const inventoryCategories = [
  'All Categories',
  'Beverage',
  'Steamed Bun',
  'Steamed Timsum',
  'Deep Fry Timsum',
  'Bake',
  'Noodle/Dumplings',
  'Porridge',
]

export const inventoryStatuses = ['All Status', 'In Stock', 'Low Stock', 'Out of Stock']

export const getStockStatus = (inStock) => {
  if (inStock === 0) return 'Out of Stock'
  if (inStock <= 10) return 'Low Stock'
  return 'In Stock'
}