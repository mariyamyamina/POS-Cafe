import { createSlice } from '@reduxjs/toolkit'
// import { inventoryItems } from '../data/inventoryData'
import { Icons } from '../constants/icons'

// Map inventoryData items → billing-compatible shape
// Each item gets a billingCategory so MenuGrid can filter by it
const CATEGORY_MAP = {
  'Beverage': 'beverage',
  'Steamed Bun': 'steamed',
  'Steamed Timsum': 'streamed',
  'Deep Fry Timsum': 'deepfry',
  'Bake': 'bake',
  'Noodle/Dumplings': 'noodle',
  'Porridge': 'porridge',
}


const BG_CLASSES = [
  'bg-pink-100', 'bg-green-100', 'bg-blue-100', 'bg-amber-100',
  'bg-orange-100', 'bg-purple-100', 'bg-yellow-100',
]

const toBillingItem = (item, index) => ({
  ...item,
  billingCategory: CATEGORY_MAP[item.category] ?? 'beverage',
  bgClass: BG_CLASSES[index % BG_CLASSES.length],
  image: item.image ?? '',

})

const inventorySlice = createSlice({
  name: 'inventory',
  initialState: {
    items:[],
    billItems: [], // { item, qty, unitPrice, total }

    itemNumber: '',
    tableNo: '',
    coverNo: '',
    quantity: 1,
    activeNumTarget: 'item',
  },
  reducers: {

    newBill: (state) => {
      state.billItems = []
      state.itemNumber = ''
      state.tableNo = ''
      state.coverNo = ''
      state.quantity = 1
      state.activeNumTarget = 'item'
    },

    loadBillItems: (state, action) => {
      state.billItems = action.payload
    },

    addItem: (state, action) => {
      const index = state.items?.length || 0
      state.items.unshift(toBillingItem(action.payload, index))
    },
    updateItem: (state, action) => {
      const idx = state.items.findIndex(i => i.id === action.payload.id)
      if (idx !== -1) {
        state.items[idx] = toBillingItem(action.payload, idx)
      }
    },
    deleteItem: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload)
    },

    addToBill: (state, action) => {
      const { item, qty } = action.payload


      const existing = state.billItems.find(
        i => i.item.id === item.id
      )

      if (existing) {
        existing.qty += qty
        existing.total = existing.qty * existing.unitPrice
      } else {
        state.billItems.push({
          item,
          qty,
          unitPrice: item.price,
          total: item.price * qty,
        })
      }
    },
    removeBillItem: (state, action) => {
      state.billItems = state.billItems.filter(i => i.item.id !== action.payload)
    },

    increaseQty: (state, action) => {
      const row = state.billItems.find(
        i => i.item.id === action.payload
      )

      const inventoryItem = state.items.find(
        i => i.id === row.item.id
      )
      
      if(!row) return

      if (row.qty + 1 > inventoryItem.inStock) return

      row.qty += 1
      row.total = row.qty * row.unitPrice
    },

    decreaseQty: (state, action) => {
      const index = state.billItems.findIndex(
        i => i.item.id === action.payload
      )

      if (index === -1) return

      state.billItems[index].qty -= 1

      if (state.billItems[index].qty <= 0) {
        state.billItems.splice(index, 1)
      } else {
        state.billItems[index].total =
          state.billItems[index].qty *
          state.billItems[index].unitPrice
      }
    },

    setItemNumber: (state, action) => {
      state.itemNumber = action.payload
    },

    setTableNo: (state, action) => {
      state.tableNo = action.payload
    },

    setCoverNo: (state, action) => {
      state.coverNo = action.payload
    },

    setQuantity: (state, action) => {
      state.quantity = action.payload
    },

    setActiveNumTarget: (state, action) => {
      state.activeNumTarget = action.payload
    },

    updateInventoryAfterBilling: (state, action) => {
      action.payload.forEach(billedItem => {
        const inventoryItem = state.items.find(
          item => item.id === billedItem.item.id
        )

        if (!inventoryItem) return

        if (inventoryItem.inStock < billedItem.qty) {
          return
        }

        inventoryItem.sold += billedItem.qty
        inventoryItem.inStock -= billedItem.qty
      })
    },

    receiveItemFromRequest : (state,action) => {
        const {itemId , qty} = action.payload
        const inventoryItem = state.items.find(i=>i.id === itemId)

        inventoryItem.inStock+=qty
        inventoryItem.purchased = (inventoryItem.purchased || 0) + qty
    }
  },
})

export const { addItem,
  updateItem,
  deleteItem,
  increaseQty,
  decreaseQty,
  addToBill,
  removeBillItem,
  setItemNumber,
  setTableNo,
  setCoverNo,
  setQuantity,
  setActiveNumTarget,
  newBill,
  loadBillItems,
  updateInventoryAfterBilling,
  receiveItemFromRequest } = inventorySlice.actions

// Selectors
export const selectAllItems = state => state.inventory.items // used by EditItemModal to check for duplicate item numbers
export const selectItemById = (state, id) => state.inventory.items.find(i => i.id === id) // used by EditItemModal
export const selectMenuItems = state => state.inventory.items  // used by MenuGrid
export const selectBillingItems = (category) => state => // used by BillingGrid to filter items by category
  category === 'all'
    ? state.inventory.items
    : state.inventory.items.filter(i => i.billingCategory === category)

export default inventorySlice.reducer // used by store.js
