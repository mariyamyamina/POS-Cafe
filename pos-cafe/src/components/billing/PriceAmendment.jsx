import { Icons } from '../../constants/icons'
import { COLORS } from '../../constants/colors'

const PriceAmendment = ({ billing }) => {
  const TagIcon = Icons.badge

  return (
    <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 h-full flex flex-col overflow-y-auto">

      {/* Header */}
      <div className="flex items-center gap-1.5 mb-3 flex-shrink-0  border-b border-gray-100 pb-2">
        <TagIcon className="w-3.5 h-3.5 text-violet-500" />

        <h2 className="text-[12px] font-extrabold text-gray-800">
          Price Amendment
        </h2>
      </div>

      {/* Amount Details */}
      <div className="space-y-3">

        {/* Total */}
        <div className="flex items-center justify-between">
          <p className="text-[11px] text-gray-700 font-medium">
            Total Amount
          </p>

          <p className="text-[11px] font-bold text-gray-800">
            ₹{billing.totalAmount.toFixed(2)}
          </p>
        </div>

        {/* GST */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
          <p className="text-[11px] text-gray-700 font-medium">
            GST Amount (7%)
          </p>

          <p className="text-[11px] font-bold text-gray-800">
            ₹{billing.gst.toFixed(2)}
          </p>
        </div>

        {/* Payable */}
        <div className="flex items-center justify-between  border-b border-gray-100 pb-2">
          <p className="text-[13px] font-bold text-gray-900">
            Payable
          </p>

          <p
            className="text-[18px] font-extrabold"
            style={{ color: COLORS.primaryLight }}
          >
            ₹{billing.payable.toFixed(2)}
          </p>
        </div>

        {/* Tender */}
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold text-gray-700">
            Tender
          </p>

          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden w-[100px] h-8">

            <div className="w-5 h-full ml-5 flex items-center justify-center bg-gray-50 text-gray-500 font-bold text-[10px]">
              ₹
            </div>

            <input
              type="number"
              min="0"
              value={billing.tender}
              onChange={(e) => billing.setTender(e.target.value)}
              className="flex-1 outline-none text-left font-semibold text-[10px] text-gray-700 ml-5"
            />

            {billing.tender && parseFloat(billing.tender) <= 0 && (
              <p className="text-[10px] text-red-500 mt-1">
                Tender must be greater than 0
              </p>
            )}
          </div>
        </div>

        {/* Change */}
        <div
          className="rounded-lg px-3 py-3 flex items-center justify-between"
          style={{
            background: '#F3EEFF',
          }}
        >
          <p className="text-[11px] font-semibold text-gray-800">
            Change(Balance)
          </p>

          <p
            className="text-[16px] font-extrabold"
            style={{ color: COLORS.primaryLight }}
          >
            ₹{Math.max(0, billing.change).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  )
}

export default PriceAmendment