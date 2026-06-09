//  Menu Categories 
export const menuCategories = [
  { id: 'beverage', label: 'Beverage', icon: 'cafe' },
  { id: 'steamed', label: 'Steamed Bun', icon: 'steamed' },
  { id: 'streamed', label: 'Streamed Timsum', icon: 'streamed' },
  { id: 'deepfry', label: 'Deep Fry Timsum', icon: 'deepfry' },
  { id: 'bake', label: 'Bake', icon: 'bake' },
  { id: 'noodle', label: 'Noodle/ Dumplings', icon: 'noodle' },
  { id: 'porridge', label: 'Porridge', icon: 'porridge' },
  { id: 'all', label: 'All Items', icon: 'grid' },
]

//  Menu Items (per category page) 
// export const menuItems = [
//   // Beverages
//   { id: '1001', name: 'Coffee Black', category: 'beverage', price: 150, image: '../images/coffee.png' , emoji:'☕' , bgClass : "bg-pink-100" },
//   { id: '1002', name: 'Tea Black', category: 'beverage', price: 120, image: '../images/black-tea.png',emoji:'🍵',  bgClass : "bg-green-100" },
//   { id: '1003', name: 'Chrysanthemum Tea', category: 'beverage', price: 200, image: '../images/iced-tea.png',emoji:'🧋' ,  bgClass : "bg-blue-100" },
//   { id: '1004', name: 'Coffee', category: 'beverage', price: 240, image: '../images/coffee.png' ,emoji:'🥤',  bgClass : "bg-amber-100" },
//   { id: '1005', name: 'Tea', category: 'beverage', price: 80, image: '../images/tea.png' ,emoji:'☕' ,  bgClass : "bg-orange-100"},
//   { id: '1006', name: 'Chinese Tea', category: 'beverage', price: 125, image: '../images/iced-tea-black.png' ,emoji:'🍵' , bgClass : "bg-purple-100" },
//   { id: '1007', name: 'Iced Coffee Black', category: 'beverage', price: 350, image: '../images/iced-black-tea.png' ,emoji:'🧋', bgClass : "bg-yellow-100" },
//   { id: '1008', name: 'Iced Tea Black', category: 'beverage', price: 380, image: '../images/iced-tea-black.png' ,emoji:'🥤', bgClass : "bg-pink-100" },
//   { id: '1009', name: 'Soya Milk', category: 'beverage', price: 310, image: '../images/coffee.png' ,emoji:'🥛' ,bgClass : "bg-green-100"  },
//   { id: '1010', name: 'Iced Coffee', category: 'beverage', price: 410, image: '../images/iced-tea.png' ,emoji:'🍵' , bgClass : "bg-blue-100" },
//   { id: '1011', name: 'Iced Tea', category: 'beverage', price: 330, image: '../images/black-tea.png' ,emoji:'☕',  bgClass : "bg-amber-100"  },
//   { id: '1012', name: 'Grass Jelly', category: 'beverage', price: 380, image: '../images/tea.png' ,emoji:'🧋' , bgClass : "bg-purple-100" },
//   { id: '1008', name: 'Iced Tea Black', category: 'beverage', price: 380, image: '../images/iced-tea-black.png' ,emoji:'🥤', bgClass : "bg-pink-100" },
//   { id: '1013', name: 'Coffee C', category: 'beverage', price: 420, image: '../images/coffee.png' ,emoji:'🥤', bgClass : "bg-green-100"  },
//   { id: '1014', name: 'Tea C', category: 'beverage', price: 300, image: './images/iced-tea-black.png' ,emoji:'🧃' , bgClass : "bg-blue-100" },
//   { id: '1015', name: 'Black & White', category: 'beverage', price: 500, image: '../images/coffee.png' ,emoji:'🍵' ,  bgClass : "bg-amber-100" },
//   { id: '1016', name: 'Milo', category: 'beverage', price: 380, image: '../images/iced-black-tea.png' ,emoji:'☕' , bgClass : "bg-purple-100" },
//   { id: '1017', name: 'Iced Milo', category: 'beverage', price: 420, image: '../images/coffee.png' ,emoji:'🧋' ,  bgClass : "bg-amber-100" },
//   { id: '1008', name: 'Iced Tea Black', category: 'beverage', price: 380, image: '../images/iced-tea-black.png' ,emoji:'🥤',bgClass : "bg-pink-100"},
//   { id: '1018', name: 'Takeaway (Water)', category: 'beverage', price: 100, image: '../images/iced-tea.png' ,emoji:'💧', bgClass : "bg-green-100"  },
//   { id: '1019', name: 'Tea', category: 'beverage', price: 250, image: './images/iced-tea-black.png' ,emoji:'🥤', bgClass : "bg-blue-100"  },
//   { id: '1020', name: 'Chinese Tea', category: 'beverage', price: 280, image: '../images/iced-black-tea.png' ,emoji:'🧃',  bgClass : "bg-amber-100"  },
//   { id: '1021', name: 'Iced Black Tea', category: 'beverage', price: 330, image: '../images/black-tea.png' ,emoji:'🧋', bgClass : "bg-purple-100"  },
//   { id: '1022', name: 'Jelly', category: 'beverage', price: 380, image: '../images/tea.png' ,emoji:'🍵' ,bgClass : "bg-yellow-100" },
//   { id: '1023', name: 'Capacino', category: 'beverage', price: 420, image: '../images/coffee.png' ,emoji:'☕', bgClass : "bg-blue-100"  },
//   { id: '1024', name: 'Lemon Tea', category: 'beverage', price: 300, image: './images/iced-tea-black.png' ,emoji:'🧃' ,bgClass : "bg-pink-100"},
//   { id: '1025', name: 'Soda Bonch', category: 'beverage', price: 500, image: '../images/coffee.png' ,emoji:'🧃', bgClass : "bg-green-100"  },
//   { id: '1026', name: 'Green Tea', category: 'beverage', price: 380, image: '../images/iced-black-tea.png' ,emoji:'🧃',  bgClass : "bg-amber-100"  },
//   { id: '1027', name: 'Iced Coffee', category: 'beverage', price: 420, image: '../images/coffee.png' ,emoji:'🧋', bgClass : "bg-yellow-100" },
//   { id: '1028', name: 'Cold Coffee', category: 'beverage', price: 100, image: '../images/iced-tea.png' ,emoji:'🥤', bgClass : "bg-blue-100"  },
//   { id: '1029', name: 'Tea sugarLess', category: 'beverage', price: 250, image: './images/iced-tea-black.png' ,emoji:'🍵' , bgClass : "bg-yellow-100"},
//   { id: '1030', name: 'Chinese Coffee', category: 'beverage', price: 280, image: '../images/iced-black-tea.png' ,emoji:'☕',bgClass : "bg-pink-100" },
//   // Steamed Bun
//   { id: '2001', name: 'Char Siu Bao', category: 'steamed', price: 450, image: '../images/buns.png' ,emoji:'🥐', bgClass : "bg-green-100"  },
//   { id: '2002', name: 'Lotus Paste Bao', category: 'steamed', price: 400, image: '../images/cream-bun.png' ,emoji:'🍩' ,  bgClass : "bg-amber-100" },
//   { id: '2003', name: 'Custard Bao', category: 'steamed', price: 420, image: '../images/buns.png' ,emoji:'🍰', bgClass : "bg-blue-100"  },
//   { id: '2004', name: 'Vegetable Bao', category: 'steamed', price: 380, image: '../images/cream-bun.png' ,emoji:'🍞',bgClass : "bg-pink-100" },

//   // Steamed Trisum
//   { id: '6001', name: 'Char Siu Bao', category: 'Streamed', price: 450, image: '../images/buns.png' ,emoji:'🥐', bgClass : "bg-green-100"  },
//   { id: '6002', name: 'Lotus Paste Bao', category: 'Streamed', price: 400, image: '../images/cream-bun.png' ,emoji:'🍩' ,  bgClass : "bg-amber-100" },
//   { id: '6003', name: 'Custard Bao', category: 'Streamed', price: 420, image: '../images/buns.png' ,emoji:'🍰', bgClass : "bg-blue-100"  },
//   { id: '6004', name: 'Vegetable Bao', category: 'Streamed', price: 380, image: '../images/cream-bun.png' ,emoji:'🍞',bgClass : "bg-pink-100" },
//   // Deep Fry
//   { id: '6001', name: 'Char Siu Bao', category: 'Deep', price: 450, image: '../images/buns.png' ,emoji:'🥐', bgClass : "bg-green-100"  },
//   { id: '6002', name: 'Lotus Paste Bao', category: 'Deep', price: 400, image: '../images/cream-bun.png' ,emoji:'🍩' ,  bgClass : "bg-amber-100" },
//   { id: '6003', name: 'Custard Bao', category: 'Deep', price: 420, image: '../images/buns.png' ,emoji:'🍰', bgClass : "bg-blue-100"  },
//   { id: '6004', name: 'Vegetable Bao', category: 'Deep', price: 380, image: '../images/cream-bun.png' ,emoji:'🍞',bgClass : "bg-pink-100" },

//   // Bake
//   { id: '3001', name: 'Egg Tart', category: 'bake', price: 350, image: '../images/cream-bun.png',emoji:'🥗', bgClass : "bg-green-100"   },
//   { id: '3002', name: 'Pineapple Bun', category: 'bake', price: 400, image: '../images/cream-bun.png' ,emoji:'🥐' , bgClass : "bg-blue-100" },
//   { id: '3003', name: 'Cocktail Bun', category: 'bake', price: 420, image: '../images/cream-bun.png' ,emoji:'🥐', bgClass : "bg-green-100"  },
//   { id: '3004', name: 'Cream Horn', category: 'bake', price: 480, image: '../images/cream-bun.png' ,emoji:'🥐',bgClass : "bg-pink-100" },
//   // Noodle
//   { id: '4001', name: 'Wonton Noodle', category: 'noodle', price: 850, image: '../images/noodle.png' ,emoji:'🍜' , bgClass : "bg-purple-100" },
//   { id: '4002', name: 'Beef Noodle', category: 'noodle', price: 900, image: '../images/noodle.png' ,emoji:'🍜', bgClass : "bg-blue-100"  },
//   { id: '4003', name: 'Prawn Dumpling', category: 'noodle', price: 750, image: '../images/noodle.png' ,emoji:'🍜' ,  bgClass : "bg-amber-100" },
//   // Porridge
//   { id: '5001', name: 'Pork Congee', category: 'porridge', price: 700, image: '../images/egg.png',emoji:'🍨' , bgClass : "bg-green-100"  },
//   { id: '5002', name: 'Century Egg Congee', category: 'porridge', price: 750, image: '../images/egg-bread.png' ,emoji:'🍨' ,bgClass : "bg-pink-100"},
// ]

// Quick Cash amounts shown on bottom bar
export const quickCashAmounts = [2, 5, 10, 20, 50]