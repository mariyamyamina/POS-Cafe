import { Icons } from '../../constants/icons'
import { COLORS } from '../../constants/colors'


const EmptyBill = () => (
  <div className="flex-1 flex flex-col items-center justify-center text-center gap-[2%]">

    {/* Icon Box */}
    <div
      className="
        flex items-center justify-center
        rounded-2xl bg-gray-100

        w-[12%] aspect-square
        min-w-[45px]
        max-w-[80px]
      "
    >
      {(() => {
        const I = Icons.notepad

        return (
          <I
            className="
              w-[45%] h-[45%]
            "
            style={{ color: COLORS.primaryDark }}
          />
        )
      })()}
    </div>

    {/* Text */}
    <div className="w-full">
      <p
        className="
          font-bold text-text
          text-[0.7rem]
          md:text-[0.8rem]
          lg:text-[0.95rem]
        "
      >
        No items added yet
      </p>

      <p
        className="
          text-text mt-[1%]
          text-[0.55rem]
          md:text-[0.65rem]
          lg:text-[0.75rem]
        "
      >
        Select items from the menu to add to the bill
      </p>
    </div>
  </div>
)

export const BillTable = ({ billItems, updateQty, removeItem, selectedItemId, setSelectedItemId }) => {
  const DelIcon = Icons.delete

  return (
    <div className="h-full flex flex-col" style={{ background: COLORS.gray[50] }}>

      {/* Header */}
      <div className="grid grid-cols-12 text-xs rounded-t-lg font-bold text-text px-3 py-2 border-b border-gray-100 bg-white flex-shrink-0">
        <div className="col-span-5">Item</div>
        <div className="col-span-2 text-center">Qty</div>
        <div className="col-span-2 text-right">Unit Price</div>
        <div className="col-span-2 text-right">Total</div>
        <div className="col-span-1" />
      </div>

      {/* Scrollable rows */}
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide bg-white flex flex-col rounded-b-lg">
        {billItems.length === 0 ? (
          <EmptyBill />
        ) : (
          billItems.map((row) => (
            <div
              key={row.item.id}
              onClick={() => setSelectedItemId(row.item.id)}
              className={`grid grid-cols-12 items-center px-3 py-2 text-sm  cursor-pointer
              ${selectedItemId === row.item.id ? 'bg-purple-50' : 'hover:bg-violet-50'}`}
            >
              <div className="flex items-center col-span-5 min-w-0">
                <span
                  className={`text-md w-7 h-7 flex-shrink-0 flex items-center justify-center rounded-md ${row.item.bgClass}`}
                >
                  {row.item.image ? (
                    <img
                      src={row.item.image}
                      alt={row.item.name}
                      className="w-5 h-5 object-cover rounded-md"
                    />
                  ) : (
                    <Icons.brand className="text-gray-600 text-sm" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-gray-800 pl-2 truncate text-xs leading-tight">{row.item.name}</p>
                  <p className="text-[10px] pl-2 text-gray-400">{row.item.id}</p>
                </div>
              </div>

              <div className="col-span-2 flex items-center justify-center">
                <span className="w-5 text-center border py-2 px-5 rounded-md text-xs font-bold text-gray-900">
                  {row.qty}
                </span>
              </div>

              <div className="col-span-2 text-right text-xs font-bold text-gray-600">
                ₹{row.unitPrice.toFixed(2)}
              </div>

              <div className="col-span-2 text-right text-xs font-bold text-gray-800">
                ₹{row.total.toFixed(2)}
              </div>

              <div className="col-span-1 flex justify-end">
                <button
                  onClick={() => removeItem(row.item.id)}
                  className="w-5 h-5 rounded hover:bg-gray-100 flex items-center justify-center"
                >
                  <DelIcon className="w-3 h-3 text-text" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Sticky info footer */}
      {billItems.length > 0 && (
        <div className="flex-shrink-0 bg-gray-100 border-t rounded-md p-2 text-[10px] text-black flex items-start gap-2">
          <span className="text-primary text-lg mt-[2px] flex-shrink-0"><Icons.info /></span>
          <span>
            Click item to create billing entry. If item already exists, quantity will increase.
            Cancel removes last item. Delete All clears data. Main menu redirects to home screen.
          </span>
        </div>
      )}
    </div>
  )
}

export default BillTable
