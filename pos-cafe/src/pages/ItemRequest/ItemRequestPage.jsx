import { useState, useMemo, useEffect } from 'react'
import { COLORS } from '../../constants/colors'
import { RiFileExcel2Line } from 'react-icons/ri'
import { MdAdd } from 'react-icons/md'
import PageNavbar from '../../components/common/PageNavbar'
import ItemRequestFilterBar from '../../components/itemRequest/ItemRequestFilterBar'
import ItemRequestTable from '../../components/itemRequest/ItemRequestTable'
import ViewRequestModal from '../../components/itemRequest/ViewRequestModal'
import Pagination from '../../components/common/Pagination'
import { sortData } from '../../utils/sortData'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { selectRequestWithStatus, processReceivedRequests } from '../../store/itemRequestSlice'

const today = new Date().toISOString().split('T')[0]
const DEFAULT_FILTERS = { requestId: 'Select request ID', subject: '', requestedBy: '', dateFrom: '', dateTo: '' }

// // Generate next REQ ID from current list
// const getNextId = (items) => {
//   const nums = items.map(i => parseInt(i.id.replace('REQ-', '')) || 0)
//   const next = Math.max(...nums) + 1
//   return `REQ-${String(next).padStart(5, '0')}`
// }

const ItemRequestPage = () => {
  const dispatch = useDispatch()
  const requests = useSelector(selectRequestWithStatus)
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(5)
  const [sortCol, setSortCol] = useState(null)
  const [sortDir, setSortDir] = useState('asc')
  const [viewItem, setViewItem] = useState(null)

  const navigate = useNavigate()

  useEffect(() => {
    dispatch(processReceivedRequests())
  }, [dispatch])

  /* ── Filter + sort ── */
  const filtered = useMemo(() => {
    let d = [...requests]
    if (filters.requestId && filters.requestId !== 'Select request ID')
      d = d.filter(r => r.id === filters.requestId)
    if (filters.subject.trim())
      d = d.filter(r => r.subject.toLowerCase().includes(filters.subject.toLowerCase()))
    if (filters.requestedBy)
      d = d.filter(r => r.requestedBy === filters.requestedBy)


    // From Date
    if (filters.dateFrom) {
      const fromDate = new Date(filters.dateFrom)

      d = d.filter(r => {
        const requestDate = new Date(r.requestedDate)
        return requestDate >= fromDate
      })
    }

    // To Date
    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo)
      toDate.setHours(23, 59, 59, 999)

      d = d.filter(r => {
        const requestDate = new Date(r.requestedDate)
        return requestDate <= toDate
      })
    }

    return sortData(d, sortCol, sortDir)
  }, [requests, filters, sortCol, sortDir])

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage))
  const currentPage = Math.min(page, totalPages)
  const pageData = filtered.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)

  const handleFilterChange = (key, val) => setFilters(f => ({ ...f, [key]: val }))
  const handleFilter = () => setPage(1)
  const handleReset = () => { setFilters(DEFAULT_FILTERS); setPage(1) }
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


  return (
    <div className="min-h-full flex flex-col" style={{ background: COLORS.gray[50] }}>

      <PageNavbar title="Item Request" />

      <div className="flex-1 p-3 sm:p-5 flex flex-col gap-4 overflow-auto">

        {/* Filter bar */}
        <ItemRequestFilterBar
          filters={filters}
          onChange={handleFilterChange}
          onFilter={handleFilter}
          onReset={handleReset}
        />

        {/* Table card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col">

          {/* Table header */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 ">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Item Request List</h2>
              <p className="text-xs font-semibold mt-0.5 text-primary">
                Total {filtered.length} requests
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => navigate('/item_request/add')}
                className="h-9 px-4 rounded-lg text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm"
                style={{ background: COLORS.gradient }}
              >
                <MdAdd className="w-5 h-5" />
                New Item Request
              </button>
              <button className="h-9 px-4 rounded-lg bg-white border border-primary text-xs font-semibold text-primary flex items-center gap-1.5 hover:bg-gray-50">
                <RiFileExcel2Line className="w-4 h-4 text-primary" />
                Export to Excel
              </button>
            </div>
          </div>

          {/* Table */}
          <ItemRequestTable
            data={pageData}
            sortCol={sortCol}
            sortDir={sortDir}
            onSort={handleSort}
            onView={setViewItem}
          />

          {/* Pagination */}
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            rowsPerPage={rowsPerPage}
            totalCount={filtered.length}
            onPageChange={setPage}
            onRowsChange={r => { setRowsPerPage(r); setPage(1) }}
          />
        </div>
      </div>

      {viewItem && (
        <ViewRequestModal
          request={viewItem}
          onClose={() => setViewItem(null)}
        />
      )}
    </div>
  )
}

export default ItemRequestPage
