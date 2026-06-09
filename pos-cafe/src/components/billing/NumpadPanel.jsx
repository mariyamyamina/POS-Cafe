import { COLORS } from '../../constants/colors'

const NUMPAD_ROWS = [
  ['7', '8', '9'],
  ['4', '5', '6'],
  ['1', '2', '3'],
  ['0', '.', '⌫'],
]

const actionBtnClass = `w-full h-8 rounded-md text-white text-[10px] font-semibold`

export const NumpadPanel = ({
  itemNumber,
  quantity,
  tableNo,
  coverNo,
  activeNumTarget,
  setActiveNumTarget,
  handleNumKey,
  onAdd,
}) => {
  return (
    <div className="h-full pt-2 pl-3 pr-3  overflow-hidden" style={{ background: COLORS.gray[50] }}>
      <div className="h-full bg-white rounded-md p-2 pt-3 flex flex-col gap-2 overflow-hidden">

        <div className="grid grid-cols-12 gap-2 flex-1 min-h-0">

          {/* LEFT CONTENT */}
          <div className="col-span-10 flex flex-col gap-2 min-h-0">

            {/* Row 1: Item number + Qty */}
            <div className="grid grid-cols-12 gap-2 flex-shrink-0">

              {/* Item Number */}
              <div className="col-span-7">
                <label className="block text-[10px] font-semibold text-text mb-1">Item Number</label>
                <div className="relative">
                  <input
                    readOnly
                    value={itemNumber}
                    onClick={() => setActiveNumTarget('item')}
                    placeholder="Scan / Enter item number"
                    className="w-full h-8 rounded-md border border-gray-200 bg-white px-2 pr-7 text-[10px] focus:outline-none placeholder:text-primary"
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2">
                    <svg viewBox="0 0 24 24" className="w-3 h-3 text-text" fill="currentColor">
                      <path d="M2 4h2v16H2V4zm3 0h1v16H5V4zm2 0h2v16H7V4zm3 0h1v16h-1V4zm2 0h2v16h-2V4zm3 0h1v16h-1V4zm3 0h2v16h-2V4z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Quantity */}
              <div className="col-span-5">
                <label className="block text-[10px] font-semibold text-text mb-1">Quantity</label>
                <div className="grid grid-cols-3 gap-1">
                  <button onClick={() => handleNumKey('-')} className="h-8 rounded-md bg-gray-50 hover:bg-gray-100 text-[10px] font-bold">−</button>
                  <div
                    onClick={() => setActiveNumTarget('quantity')}
                    className={`h-8 rounded-md border flex items-center justify-center text-[10px] font-semibold cursor-pointer
                         ${activeNumTarget === 'quantity'
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 bg-gray-50'
                      }`}
                  >
                    {quantity}
                  </div>
                  <button onClick={() => handleNumKey('+')} className="h-8 rounded-md bg-gray-50 hover:bg-gray-100 text-[10px] font-bold">+</button>
                </div>
              </div>
            </div>

            {/* Row 2: Table/Cover inputs + Numpad */}
            <div className="grid grid-cols-12 gap-2 flex-1 min-h-0">

              {/* Inputs */}
              <div className="col-span-6 flex flex-col gap-2">
                <div>
                  <label className="block text-[10px] font-semibold text-text mb-1 mt-2">Table No</label>
                  <input
                    readOnly value={tableNo}
                    onClick={() => setActiveNumTarget('table')}
                    placeholder="Enter table no"
                    className="w-full h-8 rounded-md border border-gray-200 bg-white px-2 text-[10px] focus:outline-none placeholder:text-primary"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-text mb-1 mt-2">No of Cover</label>
                  <input
                    readOnly value={coverNo}
                    onClick={() => setActiveNumTarget('cover')}
                    placeholder="Enter no of cover"
                    className="w-full h-8 rounded-md border border-gray-200 bg-white px-2 text-[10px] focus:outline-none placeholder:text-primary"
                  />
                </div>
              </div>

              {/* Numpad grid */}
              <div className="col-span-6">
                <div className="grid grid-cols-3 gap-2">
                  {NUMPAD_ROWS.flat().map((key, i) => (
                    <button
                      key={i}
                      onClick={() => handleNumKey(key)}
                      className="w-full h-7 rounded-md bg-gray-50 hover:bg-gray-100 text-[10px] font-bold text-text"
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Add / AC / Clear */}
          <div className="col-span-2 flex flex-col gap-2 pt-5">
            <button onClick={onAdd} className={actionBtnClass} style={{ background: COLORS.gradient }}>Add</button>
            <button onClick={() => handleNumKey('AC')} className={actionBtnClass} style={{ background: COLORS.gradient }}>AC</button>
            <button onClick={() => handleNumKey('Clear')} className={actionBtnClass} style={{ background: COLORS.gradient }}>Clear</button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default NumpadPanel
