import { Icons } from '../../constants/icons'

const SalesReportHeader = ({
  totalCount,
  viewMode,
  onViewModeChange
}) => {
  return (
    <div className="flex items-center justify-between p-5">

      <div>
        <h2 className="text-lg font-extrabold text-gray-900">
          Sales Reports
        </h2>

        <p className="text-xs font-bold mt-1 text-primary">
          Total {totalCount} reports
        </p>
      </div>

      <div className="flex items-center gap-3">

        <div className='relative flex items-center'>
          <select
            value={viewMode}
            onChange={(e) => onViewModeChange(e.target.value)}

            className="h-9 pl-3 pr-8 border rounded-lg text-xs font-semibold text-primary focus:outline-none appearance-none bg-white"
          >
            <option value="item">Item Wise</option>
            <option value="bill">Bill Wise</option>
          </select>
          <Icons.arrowDropDown className='absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none' />
        </div>


        <button
          className="h-9 px-5 border rounded-lg flex items-center gap-2 font-semibold text-primary border-primary text-xs"
        >
          <Icons.excel className="w-4 h-4" />
          Export to Excel
        </button>

      </div>

    </div>
  )
}

export default SalesReportHeader