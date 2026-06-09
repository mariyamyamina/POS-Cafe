import {Icons} from '../../constants/icons'
import { COLORS } from '../../constants/colors'

const InventoryTableHeader = ({ totalCount, onAddItem }) => (
  <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-4">
    <div>
      <h2 className="text-base font-bold text-gray-900">Inventory List</h2>
      <p className="text-xs mt-0.5 text-primary font-semibold">
        Total {totalCount} items found
      </p>
    </div>

    <div className="flex flex-wrap items-center gap-2">
      <button  onClick={onAddItem}
        className="h-9 px-4 rounded-lg bg-gray-50 border border-gray-100 text-primary  text-sm font-semibold flex items-center gap-1.5"
      >
        <Icons.add className="w-4 h-4" />
        Add Item
      </button>

      <button
        className="h-9 px-4 rounded-lg text-white text-sm font-semibold flex items-center gap-1.5 shadow-sm"
        style={{ background: COLORS.gradient }}
      >
        <Icons.download className="w-4 h-4" />
        Request Item
      </button>

      <button className="h-9 px-4 rounded-lg bg-white border border-gray-200 text-sm font-semibold text-gray-600 flex items-center gap-1.5 hover:bg-gray-50">
        <Icons.excel className="w-4 h-4 text-gray-900" />
        Export to Excel
      </button>
    </div>
  </div>
)

export default InventoryTableHeader