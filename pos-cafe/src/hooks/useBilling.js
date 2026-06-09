import { useState, useCallback } from 'react'

export const useBilling = () => {
  const [billItems, setBillItems] = useState([])          // { item, qty, unitPrice, total }
  const [tableNo, setTableNo] = useState('')
  const [coverNo, setCoverNo] = useState('')      
  const [itemNumber, setItemNumber] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [activeNumTarget, setActiveNumTarget] = useState('item') // 'item' | 'table' | 'cover' | 'qty'

  //  Computed 
  const totalAmount = billItems.reduce((sum, r) => sum + r.total, 0)

  //  Add item from menu grid 
  const addItemFromMenu = useCallback((menuItem, qty = 1) => {
    setBillItems((prev) => {
      const idx = prev.findIndex((r) => r.item.id === menuItem.id)
      if (idx >= 0) {
        const updated = [...prev]
        updated[idx] = {
          ...updated[idx],
          qty: updated[idx].qty + qty,
          total: (updated[idx].qty + qty) * updated[idx].unitPrice,
        }
        return updated
      }
      return [...prev, { item: menuItem, qty, unitPrice: menuItem.price, total: menuItem.price * qty }]
    })
  }, [])

  //  Add item by item number (numpad) 
  const addByItemNumber = useCallback((allItems) => {
    if (!itemNumber) return
    const found = allItems.find((i) => i.id.toLowerCase() === itemNumber.toLowerCase())
    if (found) {
      addItemFromMenu(found, quantity)
      setItemNumber('')
      setQuantity(1)
    }
  }, [itemNumber, quantity, addItemFromMenu])

  //  Update qty directly in bill ───────────────────────────────
  const updateQty = useCallback((itemId, delta) => {
    setBillItems((prev) =>
      prev
        .map((r) =>
          r.item.id === itemId
            ? { ...r, qty: r.qty + delta, total: (r.qty + delta) * r.unitPrice }
            : r
        )
        .filter((r) => r.qty > 0)
    )
  }, [])

  const removeItem = useCallback((itemId) => {
    setBillItems((prev) => prev.filter((r) => r.item.id !== itemId))
  }, [])

  //  Numpad key press 
const handleNumKey = useCallback((key) => {

  //  GLOBAL RESET 
  if (key === 'AC') {
    if (activeNumTarget === 'item') setItemNumber('')
    if (activeNumTarget === 'table') setTableNo('')
    if (activeNumTarget === 'cover') setCoverNo('')
    if (activeNumTarget === 'quantity') setQuantity(1)
    return
  }

  if (key === 'Clear') {
  setItemNumber('')
  setTableNo('')
  setCoverNo('')
  setQuantity(1)
  return
}

  //  ALWAYS GLOBAL QUANTITY CONTROL
  if (key === '+') {
    setQuantity((v) => v + 1)
    return
  }

  if (key === '-') {
    setQuantity((v) => Math.max(1, v - 1))
    return
  }

  // TABLE INPUT
  if (activeNumTarget === 'table') {
    if (key === 'AC') return setTableNo('')
    if (key === '⌫') return setTableNo((v) => v.slice(0, -1))
    if (key === '.') return
    return setTableNo((v) => v + key)
  }

  // COVER INPUT
  if (activeNumTarget === 'cover') {
    if (key === 'AC') return setCoverNo('')
    if (key === '⌫') return setCoverNo((v) => v.slice(0, -1))
    if (key === '.') return
    return setCoverNo((v) => v + key)
  }

  // ITEM INPUT
  if (activeNumTarget === 'item') {
    if (key === 'AC' || key === 'Clear') return setItemNumber('')
    if (key === '⌫') return setItemNumber((v) => v.slice(0, -1))
    if (['+', '-', '.'].includes(key)) return
    return setItemNumber((v) => v + key)
  }

  // QUANTITY INPUT
  if (activeNumTarget === 'quantity') {

    if (key === 'AC') return setQuantity(1)

    if (key === '⌫') {
      return setQuantity((v) => Math.max(1, Math.floor(v / 10)))
    }

    if (!/^\d$/.test(key)) return

    return setQuantity((v) =>
      v === 1 ? Number(key) : Number(String(v) + key)
    )
  }

}, [activeNumTarget])
  // ── New bill ─────────────────────────────────────────────────
  const newBill = useCallback(() => {
    setBillItems([])
    setTableNo('')
    setCoverNo('')
    setItemNumber('')
    setQuantity(1)
  }, [])

  // ── Cancel last item ─────────────────────────────────────────
  const cancelLastItem = useCallback(() => {
    setBillItems((prev) => prev.slice(0, -1))
  }, [])

  return {
    billItems, totalAmount,
    tableNo, setTableNo,
    coverNo, setCoverNo,
    itemNumber, setItemNumber,
    quantity, setQuantity,
    activeNumTarget, setActiveNumTarget,
    addItemFromMenu, addByItemNumber,
    updateQty, removeItem,
    handleNumKey, newBill, cancelLastItem,
  }
}

export default useBilling