import { COLORS } from '../../constants/colors'
import { STATUS_STYLES } from '../../data/itemRequestData'
import { Icons } from '../../constants/icons'

const Row = ({ label, value }) => (
  <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3 border-b border-gray-50 last:border-0">
    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide sm:w-40 flex-shrink-0">{label}</span>
    <span className="text-sm font-medium text-gray-800">{value}</span>
  </div>
)

const ViewRequestModal = ({ request, onClose }) => {
  if (!request) return null
  const s = STATUS_STYLES[request.status] ?? STATUS_STYLES['Pending']

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-md"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h2 className="text-base font-bold text-gray-900">{request.id}</h2>
            <p className="text-xs mt-0.5" style={{ color: COLORS.primaryLight }}>Request Details</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400">
            <Icons.close className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-2">
          <Row label="Subject" value={request.subject} />
          <Row label="Requested By" value={request.requestedBy} />
          <Row label="Requested Date" value={request.requestedDate.replace('\n', ' ')} />
          <Row label="Expecting Delivery" value={request.expectingDelivery} />
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide sm:w-40 flex-shrink-0">Status</span>
            <span
              className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold"
              style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}` }}
            >
              {request.status}
            </span>
          </div>
        </div>

        <div className="px-6 pb-5">
          <button
            onClick={onClose}
            className="w-full h-10 rounded-lg text-white text-sm font-semibold"
            style={{ background: COLORS.gradient }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default ViewRequestModal
