import { Icons } from '../../constants/icons'
import { COLORS } from '../../constants/colors'
import { getStockStatus } from '../../data/inventoryData'
import TableHeader from '../common/TableHeader'

const COLS = [
  { key: 'name', label: 'Item Name', sortable: true },
  { key: 'category', label: 'Category', sortable: true },
  { key: 'price', label: 'Price', sortable: true },
  { key: 'unit', label: 'Unit', sortable: true },
  { key: 'purchased', label: 'Purchased', sortable: true },
  { key: 'sold', label: 'Sold', sortable: true },
  { key: 'inStock', label: 'In Stock', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'lastUpdated', label: 'Last Updated', sortable: true },
  { key: 'actions', label: '', sortable: false },
]

const STATUS_STYLES = {
  'In Stock': { bg: '#dcfce7', color: '#16a34a', border: '#bbf7d0' },
  'Low Stock': { bg: '#fff7ed', color: '#ea580c', border: '#fed7aa' },
  'Out of Stock': { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' },
}

const StatusBadge = ({ inStock }) => {
  const status = getStockStatus(inStock)
  const s = STATUS_STYLES[status]
  return (
    <span
      className="inline-flex items-center justify-center px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-semibold whitespace-nowrap"
      style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}` }}
    >
      {status}
    </span>
  )
}

const StockNumber = ({ inStock }) => {
  const status = getStockStatus(inStock)
  const color = status === 'In Stock' ? '#16a34a' : status === 'Low Stock' ? '#ea580c' : '#dc2626'
  return <span className="font-bold text-sm" style={{ color }}>{inStock}</span>
}


const InventoryTable = ({ data, sortCol, sortDir, onSort, onEdit }) => {
   const formatLastUpdated = (date) =>
    new Date(date).toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })

  return(
  
  <div className='p-5'>
    <div className="w-full min-w-0 overflow-x-auto rounded-lg border border-gray-100">
      <table className="w-full min-w-[750px] text-sm">
        <TableHeader
          columns={COLS}
          sortCol={sortCol}
          onSort={onSort}
          className="border-b-2 border-gray-100"
          headerClass="px-4 py-3.5 text-xs font-bold text-text text-left whitespace-nowrap"
          renderSortIcon={(col) => (
            <Icons.sortArrow active={sortCol === col.key} />
          )}
        />

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={10} className="py-16 text-center text-gray-400 text-sm">No items found</td>
            </tr>
          ) : data.map((item, idx) => (
            <tr key={`${item.id}-${idx}`} className="border-b border-gray-50 hover:bg-purple-50/30 transition-colors">

              <td className=" flex items-center px-3 sm:px-4 py-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg overflow-hidden bg-white flex-shrink-0">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                      <Icons.brand className="w-8 h-8 text-primary font-bold" />
                    </div>

                  )}
                </div>

                <span className="text-xs sm:text-xs font-bold text-text truncate ml-3">
                  {item.name}
                </span>
              </td>

              <td className="px-3 sm:px-4 py-3 text-center">
                <span className="text-sm sm:text-xs font-semibold" style={{ color: COLORS.primaryLight }}>{item.category}</span>
              </td>

              <td className="px-3 sm:px-4 py-3 text-center font-bold text-text text-sm sm:text-xs">
                ₹{item.price.toFixed(2)}
              </td>

              <td className="px-3 sm:px-4 py-3 text-center font-semibold text-sm sm:text-xs" style={{ color: COLORS.primaryLight }}>
                {item.unit}
              </td>

              <td className="px-3 sm:px-4 py-3 text-center font-bold text-text  text-sm sm:text-xs">
                {item.purchased}
              </td>

              <td className="px-3 sm:px-4 py-3 text-center font-bold text-text text-sm sm:text-xs">
                {item.sold}
              </td>

              <td className="px-3 sm:px-4 py-3 text-center text-sm sm:text-xs">
                <StockNumber inStock={item.inStock} />
              </td>

              <td className="px-3 sm:px-4 py-3 text-center">
                <StatusBadge inStock={item.inStock} />
              </td>

              <td className="px-3 sm:px-4 py-3 text-center text-sm sm:text-xs text-primary font-semibold whitespace-nowrap">
                {formatLastUpdated(item.lastUpdated)}
              </td>

              {/* Edit action */}
              <td className="px-3 sm:px-4 py-3 text-center">
                <button
                  onClick={() => onEdit(item)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-purple-50"
                  style={{ color: COLORS.primaryLight }}
                  title="Edit item"
                >
                  <Icons.edit className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)}

export default InventoryTable
