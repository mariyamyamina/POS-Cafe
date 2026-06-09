import { Icons } from '../../constants/icons'
import { COLORS } from '../../constants/colors'

const Divider = () => (
  <div className="w-px self-stretch flex-shrink-0" style={{ background: COLORS.primaryVeryLight }} />
)


const LeftSection = ({ onNewBill, setActiveView, setTender , setModal  , onPriceAmendment}) => {
  const AddIcon = Icons.add
  const TagIcon = Icons.badge
  const GiftIcon = Icons.check
  const cashAmounts = [2, 5, 10, 20, 50]

  const handleCashClick = (amount) => {
    setTender(prev => String((Number(prev) || 0) + amount))
  }


  return (
    <div
      className="flex items-stretch overflow-hidden rounded-lg flex-shrink-0 ml-3"
      style={{ minWidth: '40%', background: COLORS.primaryVeryLight }}
    >
      {/* New Bill */}
      <button
        onClick={() => {
          setModal({type:"newBill"})
        }}
        className="flex flex-col items-center justify-center gap-1 px-4 text-white transition-colors flex-shrink-0 min-w-[76px] rounded-md transition-all duration-150 active:scale-95 active:brightness-40"
        style={{ backgroundColor: COLORS.primaryLight }}
      >
        <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
          <AddIcon className="w-4 h-4" />
        </div>

        <span className="text-[10px] whitespace-nowrap">
          New Bill
        </span>
      </button>

      <Divider />

      {/* Price Amendment */}
      <button
        className="flex flex-col items-center justify-center gap-1 px-4 text-white transition-colors flex-shrink-0 min-w-[76px] rounded-md transition-all duration-150 active:scale-95 active:brightness-40"
        style={{ backgroundColor: COLORS.primaryLight }}
        onClick={onPriceAmendment}
      >
        <TagIcon className="w-5 h-5" />
        <span className="text-[10px] text-center leading-tight">Price<br />Amendment</span>
      </button>

      <Divider />

      {/* Quick cash 2×3 */}
      <div className="flex-1 grid grid-cols-3 grid-rows-2 gap-px" style={{ background: COLORS.primaryVeryLight }}>
        {cashAmounts.map((amt) => (
          <button
            key={amt}
            onClick={() => handleCashClick(amt)}
            className="text-white text-xs flex items-center justify-center rounded-md transition-all duration-150 active:scale-95 active:brightness-40"
            style={{ backgroundColor: COLORS.primaryLight }}
          >
            ₹{amt}
          </button>
        ))}
        <button
          className="text-white transition-colors flex flex-col items-center justify-center gap-0.5 rounded-md"
          style={{ backgroundColor: COLORS.primaryLight }}
        >
          <GiftIcon className="w-3.5 h-3.5" />
          <span className="text-[9px] leading-none">Gift Voucher</span>
        </button>
      </div>
    </div>
  )
}

const CentreGap = () => (
  <div className="w-4 flex-shrink-0" />
)

const RightSection = ({ onCancelItem, onAddItem, onTerminate, onReserve, onRestore, onPrint, onMainMenu , activeView , onDeleteAllReserved }) => {
  
  const greenActions = [
    { label: ['Open Cash', 'Box'], icon: Icons.billing, action: null },
    { label: ['Goods', 'Return'], icon: Icons.refresh, action: null },
    { label: ['Cancel', 'Item'], icon: Icons.close, action: onCancelItem },
    { label: ['Add', 'Item'], icon: Icons.add, action: onAddItem },
  ]
  const orangeRow1 = [
    { id: 'terminate', label: 'Terminate\nTransaction', icon: Icons.close, action: onTerminate },
    {  id: 'print',label: 'Print', icon: Icons.print, action: onPrint },
    {  id: 'reserve',label: 'Reserved\nTransaction', icon: Icons.billing, action: onReserve },
    {id: 'deleteAll', label: 'Delete All\nTransaction', icon: Icons.delete, action : onDeleteAllReserved  },
  ]
  const orangeRow2 = [
    { label: 'Restore', icon: Icons.refresh, action: onRestore },
    { label: 'Main Menu', icon: Icons.dashboard, action: onMainMenu },
  ]

  return (
    <div
      className="flex-1 min-w-0 flex items-stretch overflow-hidden rounded-lg mr-4"
    >
      {/* Green 2×2 */}
      <div
        className="grid grid-cols-2 grid-rows-2 gap-px flex-shrink-0 rounded-lg"
        style={{ width: '30%', background: COLORS.lightGreen }}
      >
        {greenActions.map(({ label, icon: Icon, action }) => (
          <button
            key={label.join('')}
            onClick={action}
            className="text-white flex flex-col items-center justify-center gap-0.5 px-2 transition-colors rounded-md w-full h-full transition-all duration-150 active:scale-95 active:brightness-40"
            style={{ backgroundColor: COLORS.green }}
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            <span className="text-[9px] text-center leading-tight">
              {label.map((l, i) => <span key={i} className="block">{l}</span>)}
            </span>
          </button>
        ))}
      </div>

      <div className="w-px flex-shrink-0 ml-4" />

      {/* Orange rows */}
      <div className="flex-1 min-w-0 flex flex-col gap-px rounded-lg" style={{ background: COLORS.lightOrange }}>
        <div className="flex flex-1 gap-px min-w-0">
          {orangeRow1.map(({ id , label, icon: Icon, action }) => {

            return (
              <button
                key={id}
                onClick={action}
                className={`flex-1 min-w-0 text-white flex items-center justify-start gap-2 px-2 transition-colors rounded-md transition-all duration-150 active:scale-95 active:brightness-40
                 
           `}
                style={{ backgroundColor: COLORS.orange }}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />

                <span className="text-[9px] leading-tight text-left break-words">
                  {label.split("\n").map((l, i) => (
                    <span key={i} className="block">
                      {l}
                    </span>
                  ))}
                </span>
              </button>
            )
          })}
        </div>
        <div className="flex flex-1 gap-px">
          {orangeRow2.map(({ label, icon: Icon, action }) => (
            <button
              key={label}
              onClick={action}
              className="flex-1 hover:bg-orange-600 text-white flex flex-row gap-2 items-center justify-center px-2 transition-colors rounded-md transition-all duration-150 active:scale-95 active:brightness-40"
              style={{ backgroundColor: COLORS.orange }}
            >
              <Icon className="w-4 h-4 flex-shrink-0 " />
              <span className="text-[9px] text-center leading-tight">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export const BottomActionBar = ({ onNewBill,
  onCancelItem,
  onAddItem,
  activeView,
  setActiveView,
  tender,
  setTender,
  onTerminate,
  onReserve,
  onRestore,
  onPrint,
  onMainMenu,
  onDeleteAllReserved,
  setModal,
  onPriceAmendment
   }) => (
  <div
    className="h-[100px] pt-3 mb-5 flex flex-shrink-0 overflow-hidden"
  >
    <LeftSection onNewBill={onNewBill} setActiveView={setActiveView} setTender={setTender} setModal={setModal} onPriceAmendment={onPriceAmendment} />
    <CentreGap />
    <RightSection onCancelItem={onCancelItem} onAddItem={onAddItem} onTerminate={onTerminate} onReserve={onReserve} onRestore={onRestore} onPrint={onPrint} onMainMenu={onMainMenu} activeView={activeView}  onDeleteAllReserved={onDeleteAllReserved} />
  </div>
)

export default BottomActionBar
