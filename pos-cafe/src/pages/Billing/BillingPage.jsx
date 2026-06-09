import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { selectAllItems, increaseQty, decreaseQty } from '../../store/inventorySlice'
import { useNavigate } from "react-router-dom"

import BillTable from '../../components/billing/BillTable'
import NumpadPanel from '../../components/billing/NumpadPanel'
import CategorySidebar from '../../components/billing/CategorySidebar'
import MenuGrid from '../../components/billing/MenuGrid'
import BottomActionBar from '../../components/billing/BottomActionBar'
import PriceAmendment from '../../components/billing/PriceAmendment'

import { Icons } from '../../constants/icons'
import { COLORS } from '../../constants/colors'
import { addToBill, removeBillItem, setItemNumber, setTableNo, setCoverNo, setQuantity, setActiveNumTarget, newBill, loadBillItems } from '../../store/inventorySlice'
import ActionConfirmModal from '../../components/modals/ActionConfirmModal'
import RestoreBillModal from '../../components/modals/RestoreBillModal'
import PrintBill from '../../components/billing/PrintBill'
import { updateInventoryAfterBilling } from '../../store/inventorySlice'
import { useRef } from 'react'

import { toast } from 'react-toastify'
import { addSaleTransaction } from '../../store/salesSlice'

const BillingPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const printRef = useRef(null)

  const menuItems = useSelector(selectAllItems)
  const billItems = useSelector(state => state.inventory?.billItems || [])

  const items = useSelector(selectAllItems)
  //   useEffect(() => {
  //   console.log("Bill Items:", billItems)
  // }, [billItems])

  const {
    itemNumber,
    tableNo,
    coverNo,
    quantity,
    activeNumTarget,
  } = useSelector(state => state.inventory)

  const [activeCategory, setActiveCategory] = useState('beverage')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeView, setActiveView] = useState('bill')
  const [mobilePanel, setMobilePanel] = useState('menu')

  const [selectedItemId, setSelectedItemId] = useState(null)
  const [tender, setTender] = useState('')

  const [modal, setModal] = useState({ type: null, data: null })
  const [reservedBills, setReservedBills] = useState({})

  const [viewMode, setViewMode] = useState('grid')

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("reservedBills") || "{}")
    setReservedBills(data)
  }, [])

  const SearchIcon = Icons.search
  const GridIcon = Icons.dashboard
  const ListIcon = Icons.billing
  const MenuIcon = Icons.menu

  const totalAmount = (billItems || []).reduce(
    (sum, item) => sum + (item.total || 0),
    0
  )

  const gst = totalAmount * 0.07
  const payable = totalAmount + gst
  const hasBilling = totalAmount > 0


  const handleAddItem = () => {
    if (!selectedItemId) return alert("Select an item first")
    dispatch(increaseQty(selectedItemId))
  }

  const handleCancelItem = () => {
    if (!selectedItemId) return alert("Select an item first")
    dispatch(decreaseQty(selectedItemId))
  }

  const setActiveField = (field) => {
    dispatch(setActiveNumTarget(field))
  }

  const handleNumKey = (key) => {

    // ACTIVE FIELD CLEAR
    if (key === 'AC') {

      if (activeNumTarget === 'item')
        dispatch(setItemNumber(''))

      if (activeNumTarget === 'table')
        dispatch(setTableNo(''))

      if (activeNumTarget === 'cover')
        dispatch(setCoverNo(''))

      if (activeNumTarget === 'quantity')
        dispatch(setQuantity(1))

      return
    }

    // GLOBAL CLEAR
    if (key === 'Clear') {
      dispatch(setItemNumber(''))
      dispatch(setTableNo(''))
      dispatch(setCoverNo(''))
      dispatch(setQuantity(1))
      return
    }

    // BACKSPACE
    if (key === '⌫') {

      if (activeNumTarget === 'item')
        return dispatch(
          setItemNumber(itemNumber.slice(0, -1))
        )

      if (activeNumTarget === 'table')
        return dispatch(
          setTableNo(tableNo.slice(0, -1))
        )

      if (activeNumTarget === 'cover')
        return dispatch(
          setCoverNo(coverNo.slice(0, -1))
        )

      if (activeNumTarget === 'quantity') {
        const next = Math.floor(quantity / 10)
        dispatch(setQuantity(next || 1))
        return
      }
    }

    // QUANTITY +/-
    if (key === '+') {
      dispatch(setQuantity(quantity + 1))
      return
    }

    if (key === '-') {
      dispatch(setQuantity(Math.max(1, quantity - 1)))
      return
    }

    if (key === '.') return

    // ITEM
    if (activeNumTarget === 'item') {
      dispatch(
        setItemNumber(itemNumber + key)
      )
      return
    }

    // TABLE
    if (activeNumTarget === 'table') {
      dispatch(
        setTableNo(tableNo + key)
      )
      return
    }

    // COVER
    if (activeNumTarget === 'cover') {
      dispatch(
        setCoverNo(coverNo + key)
      )
      return
    }

    // QUANTITY
    if (activeNumTarget === 'quantity') {

      const next =
        quantity === 1
          ? Number(key)
          : Number(`${quantity}${key}`)

      dispatch(setQuantity(next))
    }
  }

  const handleAdd = () => {

    if (!tableNo) {
      alert('Enter Table Number')
      return
    }

    if (!coverNo) {
      alert('Enter Cover Number')
      return
    }

    if (!itemNumber) {
      alert('Enter Item Number')
      return
    }

    const item = menuItems.find(
      i => String(i.id) === itemNumber
    )

    if (!item) {
      alert('Item not found')
      return
    }

    dispatch(
      addToBill({
        item,
        qty: quantity,
      })
    )

    dispatch(setItemNumber(''))
    dispatch(setQuantity(1))
    dispatch(setActiveNumTarget('item'))
  }

  const handleNewBill = () => {
    dispatch(newBill())
    billIdRef.current=null
  }

  const handleTerminate = () => {
    console.log("clicked")
    if (activeView !== "price") {
      toast.error("Terminate only allowed in Price Amendment", {
        position: "top-center"
      })
      return
    }
    setModal({ type: "terminate" })
  }

  const handleReserve = () => {
    if (!billItems.length || totalAmount <= 0) {
      toast.error('No bill items to reserve', { position: 'top-center' })
      return
    }

    setModal({ type: "reserve", data: {
      id: getBillId(),
      items: billItems,
      totalAmount,
      gst,
      payable,
      tender
    }})
  }

  const handleRestore = (bill) => {
    setModal({ type: "restore", data: bill })
  }

  const handlePrint = () => {
    const tenderAmount = parseFloat(tender) || 0

    if (tenderAmount < payable) {
      toast.error("Tender amount must be greater than or equal to payable amount", {
        position: "top-center"
      })
      return
    }

    if (!billItems.length || totalAmount <= 0) {
      toast.error('Cannot save empty bill', { position: 'top-center' })
      return
    }

    const printContents = printRef.current?.innerHTML
    if (!printContents) {
      toast.error('Unable to generate receipt for print', { position: 'top-center' })
      return
    }

    const printWindow = window.open('', '_blank', 'width=800,height=800')
    if (!printWindow) {
      toast.error('Unable to open print window. Please allow pop-ups.', { position: 'top-center' })
      return
    }

    const printHtml = `
      <html>
        <head>
          <title>Receipt</title>
          <style>
            @page {
              margin: 0;
            }
            body {
              width: 80%;
              margin: 0 auto;
              padding: 5mm;
              font-family: Arial, sans-serif;
              font-size: 12px;
              color: #000;
            }
            table {
              width: 100%;
              border-collapse: collapse;
            }
            th, td {
              padding: 4px 0;
              text-align: left;
            }
            th {
              font-weight: 600;
            }
            .print-header, .print-footer {
              text-align: center;
            }
          </style>
        </head>
        <body>
          ${printContents}
        </body>
      </html>
    `

    printWindow.document.open()
    printWindow.document.write(printHtml)
    printWindow.document.close()

    const completePrint = () => {
      printWindow.focus()
      printWindow.print()
      dispatch(updateInventoryAfterBilling(billItems))
      dispatch(addSaleTransaction({
        id: getBillId(),
        items: billItems,
        totalAmount,
        gst,
        payable,
        date: new Date().toISOString()
      }))
      dispatch(newBill())
      setTimeout(() => {
        try {
          printWindow.close()
        } catch (error) {
          // ignore if browser blocks auto-close
        }
      }, 1000)
    }

    if (printWindow.document.readyState === 'complete') {
      completePrint()
    } else {
      printWindow.onload = completePrint
    }
  }

  const handleMainMenu = () => {
    navigate("/dashboard")
  }

  const handleRestoreBill = (bill) => {
    dispatch(loadBillItems(bill.items))  // redux needed
    setTender(bill.tender || "")
    setActiveView("bill")

    //remove from storage
    const saved = JSON.parse(localStorage.getItem("reservedBills") || "{}")

    delete saved[bill.id]

    localStorage.setItem("reservedBills", JSON.stringify(saved))

    //update Ui state
    setReservedBills(saved)

    setModal({ type: null, data: null })
  }

  const handleDeleteBill = (id) => {
    const saved = JSON.parse(localStorage.getItem("reservedBills") || "{}")

    delete saved[id]

    localStorage.setItem("reservedBills", JSON.stringify(saved))
    setReservedBills(saved)

    //Auto close if empty
    if (Object.keys(saved).length == 0) {
      setModal({ type: null })
    }
  }

  //Delete All Transaction
  const handleDeleteAllReserved = () => {

    if (!Object.keys(reservedBills).length) {
      alert("No reserved transaction to delete")
      return
    }
    setModal({ type: "deleteAllReserved" })
  }

  //Handle empty Price Amendment
  const handlePriceAmendment = () => {

    if (!hasBilling) {
      setModal({ type: "emptyBill" })
      return
    }

    setActiveView("price")
  }

  //Generating Bill ID
  const generateBillId = () => {
    return 'BILL-' + Math.floor(1000 + Math.random() * 9000)
  }

  const billIdRef = useRef(null);

  const getBillId = () => {
    if (!billIdRef.current) {
      billIdRef.current = generateBillId();
    }
    return billIdRef.current;
  };

  const handleAddToBill = (item, qty) => {
    const inventoryItem = items.find(
      i => i.id === item.id
    )

    const existing = billItems.find(
      i => i.item.id === item.id
    )

    const currentQty = existing ? existing.qty : 0

    if (currentQty + qty > inventoryItem.inStock) {
      toast.error(
        `Only ${inventoryItem.inStock} ${item.name} available`
      )
      return
    }

    dispatch(addToBill({ item, qty }))

  }

  return (
    <div className="h-full w-[100%] flex flex-col overflow-hidden" style={{ background: COLORS.gray[50] }}>

      {/* TOP BAR */}
      <div className="flex items-center h-14 flex-shrink-0 px-3 gap-3">

        <button className="text-text">
          <MenuIcon className="w-5 h-5" />
        </button>

        <div className="hidden sm:block text-base font-extrabold">
          Current Bill
        </div>

        {/* TOTAL */}
        <div className="flex flex-col items-center flex-1">
          <p className="text-[9px] text-text font-semibold tracking-widest">
            Total Amount
          </p>
          <p className="text-lg font-extrabold" style={{ color: COLORS.primaryLight }}>
            ₹{totalAmount.toFixed(2)}
          </p>
        </div>

        {/* SEARCH */}
        <div className="relative flex-1 max-w-[400px] hidden sm:block">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
          <input
            className="w-full pl-9 pr-4 py-2 bg-white rounded-md text-[12px] placeholder:text-primary"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search menu items..."
          />
        </div>

        {/* VIEW BUTTONS */}
        <div className="flex gap-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`w-8 h-8 rounded-md flex items-center justify-center 
      ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-white border'}`}
          >
            <GridIcon className="w-4 h-4" />
          </button>

          <button
            onClick={() => setViewMode('list')}
            className={`w-8 h-8 rounded-md flex items-center justify-center 
      ${viewMode === 'list' ? 'bg-primary text-white' : 'bg-white border'}`}
          >
            <ListIcon className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* MOBILE SWITCH */}
      <div className="flex lg:hidden border-b">
        <button
          onClick={() => setMobilePanel('bill')}
          className="flex-1 py-2 text-xs"
        >
          Bill
        </button>
        <button
          onClick={() => setMobilePanel('menu')}
          className="flex-1 py-2 text-xs"
        >
          Menu
        </button>
      </div>

      {/* MAIN AREA */}
      <div className="flex-1 flex overflow-hidden">

        {/* LEFT PANEL */}
        <div
          className={`
              flex-col
              flex-[4]
              ${mobilePanel === 'bill' ? 'flex' : 'hidden'}
              lg:flex
       `}
        >

          {/* BILL TABLE */}
          <div className="flex-1 overflow-hidden ml-3 mr-4">

            {activeView === 'bill' ? (
              <BillTable
                billItems={billItems}
                selectedItemId={selectedItemId}
                setSelectedItemId={setSelectedItemId}
                removeItem={(id) => dispatch(removeBillItem(id))}
              />
            ) : hasBilling ? (
              <div ref={printRef}>
                <PriceAmendment
                  billing={{
                    totalAmount,
                    gst,
                    payable,
                    tender,
                    setTender,
                    change: (parseFloat(tender) || 0) - payable
                  }}
                />
              </div>
            ) : (null)}

          </div>

          <div className="h-[220px]">
            <NumpadPanel
              itemNumber={itemNumber}
              quantity={quantity}
              tableNo={tableNo}
              coverNo={coverNo}
              activeNumTarget={activeNumTarget}
              setActiveNumTarget={setActiveField}
              handleNumKey={handleNumKey}
              onAdd={handleAdd}
            />
          </div>

        </div>

        {/* RIGHT PANEL */}
        <div
          className={`
               flex-[6]
               flex
               ${mobilePanel === 'menu' ? 'flex' : 'hidden'}
               lg:flex
  `}
        >
          <CategorySidebar
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />

          <MenuGrid
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            onAddItem={(item) =>
              handleAddToBill(item, 1)
            }
            billItems={billItems}
            selectedItemId={selectedItemId}
            setSelectedItemId={setSelectedItemId}
            removeItem={(id) => dispatch(removeBillItem(id))}
            viewMode={viewMode}
          />

        </div>

      </div>

      {/* BOTTOM ACTION BAR */}
      <BottomActionBar
        activeView={activeView}
        onNewBill={handleNewBill}
        onAddItem={handleAddItem}
        onCancelItem={handleCancelItem}
        setActiveView={setActiveView}
        tender={tender}
        setTender={setTender}

        onTerminate={handleTerminate}
        onReserve={handleReserve}
        onRestore={handleRestore}
        onPrint={handlePrint}
        onMainMenu={handleMainMenu}
        onDeleteAllReserved={handleDeleteAllReserved}
        setModal={setModal}
        onPriceAmendment={handlePriceAmendment}
      />

      <ActionConfirmModal
        open={modal.type === "terminate"}
        title="Terminate Transaction"
        message="Are you sure you want to terminate this bill?"
        icon={Icons.close}
        confirmText="Terminate"
        confirmColor="bg-red-500"
        onClose={() => setModal({ type: null })}
        onConfirm={() => {
          setActiveView("bill")
          setModal({ type: null })
        }}
      />

      <ActionConfirmModal
        open={modal.type === "reserve"}
        title="Reserve Transaction"
        message="Save this bill for later retrieval?"
        icon={Icons.billing}
        confirmText="Reserve"
        confirmColor="bg-orange-500"
        onClose={() => setModal({ type: null })}
        onConfirm={() => {
          const id = modal.data?.id

          const billData = {
            id,
            items: billItems,
            totalAmount,
            gst,
            payable,
            tender
          }

          const saved = JSON.parse(localStorage.getItem("reservedBills") || "{}")

          saved[id] = billData

          localStorage.setItem("reservedBills", JSON.stringify(saved))

          setReservedBills(saved)

          dispatch(newBill())

          setSelectedItemId(null)
          setTender("")

          setModal({ type: null, data: null })
        }}
      />


      {/* <ActionConfirmModal
        open={modal.type === "restore"}
        title="Restore Transaction"
        message="Load a previously saved bill?"
        icon={Icons.refresh}
        confirmText="Restore"
        onClick={() => handleRestoreBill(bill)}
        confirmColor="bg-green-500"
        onClose={() => setModal({ type: null })}
        onConfirm={() => {
          const bill = modal.data

          dispatch(loadBillItems(bill.items))
          setTender(bill.tender || "")
          setActiveView("bill")

          setModal({ type: null, data: null })
        }}
      /> */}

      <RestoreBillModal
        open={modal.type === "restore"}
        bills={reservedBills}
        onSelect={handleRestoreBill}
        onDelete={handleDeleteBill}
        onClose={() => setModal({ type: null })}
      />

      {/* Delete All Transaction */}

      <ActionConfirmModal
        open={modal.type === "deleteAllReserved"}
        title="Delete All Reserved Transactions"
        message="Are you sure you want to delete all reserved transactions?"
        icon={Icons.close}
        confirmText="Delete All"
        confirmColor="bg-red-500"
        onClose={() => setModal({ type: null })}
        onConfirm={() => {
          //clear storage
          localStorage.removeItem("reservedBills")

          //clear UI state
          setReservedBills({})

          // close modal
          setModal({ type: null })
        }}
      />

      {/* For New Bill Button */}

      <ActionConfirmModal
        open={modal.type === "newBill"}
        title="Create New Bill"
        message="Are you sure you want to create a new bill? Current bill will be cleared."
        icon={Icons.add}
        confirmText="Create"
        confirmColor="bg-green-500"
        onClose={() => setModal({ type: null })}
        onConfirm={() => {
          handleNewBill()
          setActiveView("bill")
          setModal({ type: null })
        }}
      />

      {/* For Price Amendment Button */}

      <ActionConfirmModal
        open={modal.type === "emptyBill"}
        title="Empty Bill"
        message="No items found. Please add items to continue billing."
        icon={Icons.warning}
        confirmText="OK"
        confirmColor="bg-gray-600"
        onClose={() => setModal({ type: null })}
        onConfirm={() => setModal({ type: null })}
      />


      <div className="hidden">
        <div ref={printRef}>
          <PrintBill
            billId={getBillId()}
            tableNo={tableNo}
            billItems={billItems}
            totalAmount={totalAmount}
            gst={gst}
            payable={payable}
            tender={tender}
          />
        </div>
      </div>

    </div>
  )
}

export default BillingPage