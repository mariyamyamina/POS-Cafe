import {Icons} from '../../constants/icons'
import { COLORS } from '../../constants/colors'

const ROWS_OPTIONS = [5,8,10, 25, 50]

const Pagination = ({ page, totalPages, rowsPerPage, totalCount, onPageChange, onRowsChange }) => {
  // Build page pill array: [1, 2, 3, '...', last]
  const pills = []
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pills.push(i)
  } else {
    pills.push(1, 2, 3)
    if (page > 4) pills.push('...')
    if (page > 3 && page < totalPages - 2) pills.push(page)
    pills.push('...')
    pills.push(totalPages)
  }

  const from = totalCount === 0 ? 0 : (page - 1) * rowsPerPage + 1
  const to   = Math.min(page * rowsPerPage, totalCount)

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3">

      {/* Show X entries */}
      <div className="flex items-center gap-2 text-sm text-primary">
        <span>Show</span>
        <div className="relative">
          <select
            value={rowsPerPage}
            onChange={e => onRowsChange(Number(e.target.value))}
            className="h-8 pl-2 pr-7 text-sm border border-gray-200 rounded-lg appearance-none bg-white focus:outline-none"
          >
            {ROWS_OPTIONS.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <Icons.arrowDropDown className="absolute right-1 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
        <span>entries</span>
      </div>

      {/* Page pills */}
      <div className="flex items-center gap-1">
        <NavBtn onClick={() => onPageChange(1)}            disabled={page === 1}          icon={<Icons.firstPage   className="w-4 h-4" />} />
        <NavBtn onClick={() => onPageChange(page - 1)}     disabled={page === 1}          icon={<Icons.chevronLeft className="w-4 h-4" />} />

        {pills.map((pill, i) =>
          pill === '...'
            ? <span key={`e${i}`} className="w-8 h-8 flex items-center justify-center text-gray-400 text-sm">...</span>
            : <button
                key={pill}
                onClick={() => onPageChange(pill)}
                className="w-8 h-8 rounded-lg text-sm font-semibold transition-all"
                style={pill === page ? { background: COLORS.primaryLight, color: '#fff' } : { color: '#374151' }}
              >{pill}</button>
        )}

        <NavBtn onClick={() => onPageChange(page + 1)}     disabled={page === totalPages} icon={<Icons.chevronRight className="w-4 h-4" />} />
        <NavBtn onClick={() => onPageChange(totalPages)}   disabled={page === totalPages} icon={<Icons.lastPage    className="w-4 h-4" />} />
      </div>

      {/* Showing X to Y */}
      <p className="text-sm text-primary hidden sm:block">
        Showing {from} to {to} of {totalCount} entries
      </p>
    </div>
  )
}

const NavBtn = ({ onClick, disabled, icon }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-30"
  >
    {icon}
  </button>
)

export default Pagination