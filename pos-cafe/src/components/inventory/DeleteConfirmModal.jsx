import { Icons } from '../../constants/icons'

const DeleteConfirmModal = ({ open, onClose, onConfirm }) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="w-[420px] bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* Content */}
        <div className="flex flex-col items-center px-8 pt-8 pb-6">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-4">
            <Icons.delete className="w-8 h-8 text-red-500" />
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Delete Inventory
          </h2>

          <p className="text-sm text-center text-gray-500">
            Are you sure you want to delete this inventory item?
          </p>

          <p className="text-sm text-center text-gray-500">
            This action cannot be undone.
          </p>
        </div>

        <div className="border-t border-gray-100 px-6 py-4 flex justify-center gap-4">
          <button
            onClick={onClose}
            className="
              h-11 min-w-[110px]
              border border-gray-300
              rounded-md
              text-sm font-semibold
              text-gray-700
              hover:bg-gray-50
            "
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="
              h-11 min-w-[110px]
              bg-red-500 hover:bg-red-600
              text-white
              rounded-md
              text-sm font-semibold
              flex items-center justify-center gap-2
            "
          >
            <Icons.delete className="w-4 h-4" />
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteConfirmModal