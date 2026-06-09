import { useState, useMemo, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { selectAllItems } from '../../store/inventorySlice'
import { COLORS } from '../../constants/colors'
import { Icons } from '../../constants/icons'

// Map inventory billingCategory → billing sidebar category id
const CATEGORY_MAP = {
  beverage: 'beverage',
  steamed: 'steamed',
  streamed: 'streamed',
  deepfry: 'deepfry',
  bake: 'bake',
  noodle: 'noodle',
  porridge: 'porridge',
}

const MenuCard = ({ item, onAdd, count }) => (
  <button
    onClick={() => onAdd(item)}
    className="
      relative
      group flex flex-col justify-between
      bg-white rounded-md border border-gray-50
      hover:border-primary/40 hover:shadow-md
      transition-all duration-150 active:scale-95
      h-full p-2
    "
  >
    {count > 0 && (
      <div
        className="
      absolute top-1 left-1
      min-w-[20px] h-5
      px-1.5
      flex items-center justify-center
      rounded-sm
      text-[10px] font-bold text-white
      bg-primary
      z-10
    "
      >
        {count}
      </div>
    )}
    {/* Image or emoji fallback */}
    <div className="w-full flex-1 flex items-center justify-center overflow-hidden rounded-md bg-white">
      {item.image ? (
        <img
          src={item.image}
          alt={item.name}
          className="max-w-full max-h-full object-contain"
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
      ) : (
        <div
          className={`w-full h-full flex items-center justify-center text-3xl bg-white rounded-md`}
        >
          <Icons.brand className="text-primary font-bold" />
        </div>
      )}
    </div>

    <div className="w-full flex flex-col items-center gap-[2px] pt-1">
      <p className="text-[10px] font-semibold text-gray-800 text-center leading-tight truncate w-full">
        {item.name}
      </p>
      <p className="text-[10px] font-bold text-text">
        ₹{item.price.toFixed(2)}
      </p>
    </div>
  </button>
)

export const MenuGrid = ({ activeCategory, searchQuery, onAddItem, billItems, viewMode }) => {
  const [page, setPage] = useState(0)
  const allItems = useSelector(selectAllItems) ?? []

  const ITEMS_PER_PAGE = viewMode ==='grid'? 20 : 8

  const itemCounts = useMemo(() => {
    return (billItems || []).reduce((acc, billItem) => {
      acc[billItem.item.id] = billItem.qty
      return acc
    }, {})
  }, [billItems])

  useEffect(() => {
    setPage(0)
  }, [activeCategory, searchQuery])

  const filtered = useMemo(() => {
    // Map inventory items to billing-compatible shape
    let items = allItems.map(i => ({
      ...i,
      // use billingCategory from slice, fall back to category
      category: i.billingCategory ?? CATEGORY_MAP[i.category?.toLowerCase()] ?? 'beverage',
    }))

    if (activeCategory !== 'all') {
      items = items.filter(i => i.category === activeCategory)
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      items = items.filter(i =>
        i.name.toLowerCase().includes(q) || i.id.toLowerCase().includes(q)
      )
    }

    return items
  }, [allItems, activeCategory, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const currentPage = Math.min(page, totalPages - 1)
  const visible = filtered.slice(currentPage * ITEMS_PER_PAGE, (currentPage + 1) * ITEMS_PER_PAGE)

  return (
    <div className="flex-1 flex flex-col min-h-0" style={{ background: COLORS.gray[50] }}>

      <div className="flex-1 min-h-0 pl-4 pr-4 overflow-hidden">
        {visible.length === 0 ? (
  <div className="flex items-center justify-center h-full text-gray-400">
    <p className="text-sm">No items found</p>
  </div>
) : viewMode === 'grid' ? (
  <div className="grid grid-cols-4 grid-rows-5 gap-2.5 h-full bg-white">
    {visible.map((item) => (
      <MenuCard
        key={item.id}
        item={item}
        onAdd={onAddItem}
        count={itemCounts[item.id] || 0}
      />
    ))}
  </div>
) : (
  <div className="grid gap-1 h-full bg-white auto-rows-min overflow-auto">
    {visible.map((item) => (
      <div
        key={item.id}
        onClick={() => onAddItem(item)}
        className="flex items-center justify-between p-2 lg:p-3 h-14 lg:h-16 border border-gray-50 rounded-md bg-white hover:border-primary/40"
      >
        <div className="flex items-center gap-2">
          {item.image ? (
            <img src={item.image} className="w-8 h-8 lg:h-10 lg:w-10 object-contain flex-shrink-0" />
          ) : (
            <Icons.brand className="text-primary w-5 h-5  lg:w-6 lg:h-6 flex-shrink-0" />
          )}

          <div className="flex flex-col">
            <p className="text-xs lg:text-xs font-semibold truncate">
              {item.name}
            </p>
            <p className="text-[10px] text-text font-bold  lg:text-xs text-gray-500">
              ₹{item.price.toFixed(2)}
            </p>
          </div>
        </div>

        {itemCounts[item.id] > 0 && (
          <span className="bg-primary text-white text-xs px-2 py-0.5 rounded">
            {itemCounts[item.id]}
          </span>
        )}
      </div>
    ))}
  </div>
)}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 py-3 bg-white border-t border-gray-100">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`rounded-full transition-all ${i === currentPage
                ? 'w-2.5 h-2.5 bg-primary'
                : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'
                }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default MenuGrid
