import { Icons } from '../../constants/icons'

const ActionConfirmModal = ({
  open,
  title,
  message,
  icon: Icon,
  confirmText = "Confirm",
  confirmColor = "bg-orange-500",
  onClose,
  onConfirm
}) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="w-[420px] bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* CONTENT */}
        <div className="flex flex-col items-center px-8 pt-8 pb-6">

          <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-4">
            {Icon && <Icon className="w-8 h-8 text-orange-500" />}
          </div>

          <h2 className="text-xl text-center font-bold text-gray-900 mb-2">
            {title}
          </h2>

          <p className="text-sm text-center text-gray-500">
            {message}
          </p>

        </div>

        {/* ACTIONS */}
        <div className="border-t border-gray-100 px-6 py-4 flex justify-center gap-4">

          <button
            type="button"
            onClick={onClose}
            className="h-11 min-w-[110px] border border-gray-300 rounded-md text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => onConfirm?.()}
            className={`h-11 min-w-[110px] text-white rounded-md text-sm font-semibold flex items-center justify-center gap-2 ${confirmColor}`}
          >
            {Icon && <Icon className="w-4 h-4" />}
            {confirmText}
          </button>

        </div>
      </div>
    </div>
  )
}

export default ActionConfirmModal