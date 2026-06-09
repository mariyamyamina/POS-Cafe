import { useMemo, useState, useEffect } from 'react'

import { COLORS } from '../../constants/colors'
import PageNavbar from '../../components/common/PageNavbar'
import Pagination from '../../components/common/Pagination'

import SalesReportFilterBar from '../../components/SalesReport/SalesReportFilterBar'
import SalesReportHeader from '../../components/SalesReport/SalesReportHeader'
import SalesReportTable from '../../components/SalesReport/SalesReportTable'

import { useSelector, useDispatch } from 'react-redux'
import { selectAllSales } from '../../store/salesSlice'
import { sortData } from '../../utils/sortData'
import { clearSales } from '../../store/salesSlice'
import { removeEmptyBills } from '../../store/salesSlice'

const today = new Date().toISOString().split('T')[0]

const DEFAULT_FILTERS = {
  item: 'Select item',
  range: 'Today',
  dateFrom: today,
  dateTo: today
}

const SalesReportPage = () => {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)

  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(5)

  const [sortCol, setSortCol] = useState(null)
  const [sortDir, setSortDir] = useState('asc')

  const [viewMode, setViewMode] = useState('item')

  const salesData = useSelector(selectAllSales)

  const dispatch =useDispatch()
//   useEffect(() => {
//   dispatch(removeEmptyBills())
// }, [])
  // useEffect(()=>{
  //   dispatch(clearSales())
  // },[])
  const itemNames = useMemo(() => {
    const allItems = salesData.flatMap(sale =>
      sale.items.map(i => i.item.name)
    )

    return [
      'Select item',
      ...new Set(allItems)
    ]
  }, [salesData])

  const filtered = useMemo(() => {
    let data = salesData.filter(
      sale => sale.totalAmount > 0
    )

    // Item filter
    if (filters.item !== 'Select item') {
      data = data.filter(sale =>
        sale.items.some(
          i => i.item.name === filters.item
        )
      )
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    switch (filters.range) {
      case 'Today':
        data = data.filter(sale => {
          const saleDate = new Date(sale.date)
          saleDate.setHours(0, 0, 0, 0)

          return saleDate.getTime() === today.getTime()
        })
        break

      case 'Yesterday': {
        const yesterday = new Date(today)
        yesterday.setDate(today.getDate() - 1)

        data = data.filter(sale => {
          const saleDate = new Date(sale.date)
          saleDate.setHours(0, 0, 0, 0)

          return saleDate.getTime() === yesterday.getTime()
        })
        break
      }

      case 'This Week': {
        const weekStart = new Date(today)
        weekStart.setDate(today.getDate() - today.getDay())

        data = data.filter(
          sale => new Date(sale.date) >= weekStart
        )
        break
      }

      case 'This Month': {
        const monthStart = new Date(
          today.getFullYear(),
          today.getMonth(),
          1
        )

        data = data.filter(
          sale => new Date(sale.date) >= monthStart
        )
        break
      }

      case 'Custom':
        if (filters.dateFrom) {
          data = data.filter(
            sale =>
              new Date(sale.date) >=
              new Date(filters.dateFrom)
          )
        }

        if (filters.dateTo) {
          const endDate = new Date(filters.dateTo)
          endDate.setHours(23, 59, 59, 999)

          data = data.filter(
            sale => new Date(sale.date) <= endDate
          )
        }
        break

      default:
        break
    }

    return data
  }, [salesData, filters])

  const flatData = useMemo(() => {
    return filtered.flatMap(sale =>
      sale.items.map(i => ({
        billId: sale.id,
        date: sale.date,
        itemName: i.item.name,
        qty: i.qty,
        price: i.unitPrice,
        total: i.total
      }))
    )
  }, [filtered])

  

  const sortedData = useMemo(() => {
    return sortData(flatData, sortCol, sortDir)
  }, [flatData, sortCol, sortDir])

  const totalPages = Math.ceil(sortedData.length / rowsPerPage)

  const pageData = sortedData.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  )

  const handleSort = (col) => {
    if (sortCol !== col) {
      setSortCol(col)
      setSortDir('asc')
    } else if (sortDir === 'asc') {
      setSortDir('desc')
    } else {
      setSortCol(null)
      setSortDir('asc')
    }
  }

  const handlePrintSaleBill = (sale) => {
  const printWindow = window.open("", "", "width=800,height=800")

  const html = `
    <html>
      <head>
        <title>Bill ${sale.id}</title>
        <style>
          @page { margin: 10mm; }

          body {
            font-family: Arial, sans-serif;
            font-size: 12px;
            padding: 10px;
          }

          h2 { margin-bottom: 10px; }

          table {
            width: 100%;
            border-collapse: collapse;
          }

          th, td {
            border-bottom: 1px solid #ddd;
            padding: 6px;
            text-align: left;
          }

          .header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
          }

         .logo{
           display : flex;
           justify-content :center;
           margin-bottom:10px;
         }
        </style>
      </head>

      <body>

       <div class="logo">
        <h1>POS Cafe</h1>
       </div>

        <div class="header">
          <h2>Bill ID: ${sale.id?.billId || sale.id}</h2>
          <h3>Total: ₹${sale.totalAmount}</h3>
        </div>

        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            ${sale.items.map(item => `
              <tr>
                <td>${item.item.name}</td>
                <td>${item.qty}</td>
                <td>₹${item.total}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>

      </body>
    </html>
  `

  printWindow.document.write(html)
  printWindow.document.close()

  printWindow.focus()
  printWindow.print()

  setTimeout(() => {
    printWindow.close()
  }, 500)
}

  return (

    <div
      className="min-h-full flex flex-col"
      style={{
        background: COLORS.gray[50]
      }}
    >
      <PageNavbar title="Sales Report" />

      <div className="flex-1 p-3 sm:p-5 flex flex-col gap-4 overflow-auto">

        <SalesReportFilterBar
          filters={filters}
          itemNames={itemNames}
          onChange={(k, v) =>
            setFilters(f => ({
              ...f,
              [k]: v
            }))
          }
          onFilter={() => setPage(1)}
          onReset={() => {
            setFilters(DEFAULT_FILTERS)
            setPage(1)
          }}
        />

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">

          <SalesReportHeader
            totalCount={sortedData.length}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          <SalesReportTable
            data={pageData}
            groupedData = {filtered}
            sortCol={sortCol}
            onSort={handleSort}
            viewMode={viewMode}
            handlePrint={handlePrintSaleBill}
          />

          <Pagination
            page={page}
            totalPages={totalPages}
            rowsPerPage={rowsPerPage}
            totalCount={sortedData.length}
            onPageChange={setPage}
            onRowsChange={(r) => {
              setRowsPerPage(r)
              setPage(1)
            }}
          />

        </div>

      </div>
    </div>
  )
}

export default SalesReportPage