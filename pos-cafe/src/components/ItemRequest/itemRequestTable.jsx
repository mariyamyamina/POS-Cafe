import { COLORS } from '../../constants/colors'
import { STATUS_STYLES } from '../../data/itemRequestData'
import TableHeader from '../common/TableHeader'
import {Icons} from '../../constants/icons'
import { useNavigate } from 'react-router-dom'
import { formatDate } from '../../utils/dateTime'

const COLS = [
  { key: 'id', label: 'Request ID', sortable: true },
  { key: 'subject', label: 'Subject', sortable: true },
  { key: 'requestedBy', label: 'Requested By', sortable: true },
  { key: 'requestedDate', label: 'Requested Date', sortable: true },
  { key: 'expectingDelivery', label: 'Expecting Delivery', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'action', label: 'Action', sortable: false },
]

const StatusBadge = ({ status }) => {
  const s = STATUS_STYLES[status] ?? STATUS_STYLES['Pending']
  return (
    
    <span
      className="inline-flex items-center justify-center px-3 py-1 rounded-md text-xs font-bold whitespace-nowrap"
      style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}` }}
    >
      {status || 'Pending'}    
    </span>
  )
}

const SortIcon = ({ active, color }) => (
  <Icons.sortArrow
    className="w-3.5 h-3.5 flex-shrink-0 text-primary"

  />
)

const ItemRequestTable = ({ data, sortCol, sortDir, onSort, onView }) => {
  const Navigate = useNavigate()
   
  return(
  <div className='p-3'>
  <div className="overflow-x-auto w-full border border-gray-100 rounded-lg">
    <table className="w-full min-w-[750px] text-xs">

      {/* Header */}
      <TableHeader
        columns={COLS}
        sortCol={sortCol}
        onSort={onSort}
        className="border-b-2 border-gray-100"
        headerClass="px-4 sm:px-4 py-3.5 text-xs font-bold text-text text-center whitespace-nowrap "
        renderSortIcon={(col) => (
          <Icons.sortArrow
            className="w-3.5 h-3.5 text-primary"
          />
        )}
      />

      {/* Body */}
      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan={8} className="py-16 text-center text-gray-400 text-xs">
              No requests found
            </td>
          </tr>
        ) : data.map((row, idx) => (
          <tr
            key={`${row.id}-${idx}`}
            className="border-b border-gray-50 hover:bg-purple-50/20 transition-colors"
          >
            {/* Request ID */}
            <td className="px-4 py-4">
              <span className="font-bold text-xs text-primary">
                {row.id}
              </span>
            </td>

            {/* Subject */}
            <td className="px-4 py-4">
              <span className="text-gray-900 text-xs">{row.subject}</span>
            </td>

            {/* Requested By */}
            <td className="px-4 py-4">
              <span className="text-gray-900 text-xs">{row.requestedBy}</span>
            </td>

            {/* Requested Date - two lines */}
            <td className="px-4 py-4">
              <span className='text-gray-900 text-xs'>{formatDate(row.requestedDate)}</span><br/>
               <span className = 'text-xs text-gray-800'>
                {new Date (row.createdAt).toLocaleTimeString('en-US',{
                  hour : '2-digit',
                  minute :'2-digit',
                })}
                
              </span>
              
            </td>

            {/* Expecting Delivery */}
            <td className="px-4 py-4">
              <span className="text-gray-900 text-xs">{formatDate(row.expectingDelivery)}</span>
            </td>

            {/* Status badge */}
            <td className="px-4 py-4">
              <StatusBadge status={row.status} />
            </td>

            {/* Action — eye icon */}
            <td className="px-4 py-4 text-center">
              <button
                onClick={() => onView(row)}
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center hover:bg-purple-50 transition-colors"
                style={{ color: COLORS.primaryLight }}
                title="View request"
              >
                <Icons.eye className="w-5 h-5" />
              </button>
            </td>

             {/* Edit action */}
              <td className="px-3 sm:px-4 py-3 text-center">
                <button
                  onClick={() => Navigate(`/item_request/edit/${row.id}`)}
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
  )
}

export default ItemRequestTable
