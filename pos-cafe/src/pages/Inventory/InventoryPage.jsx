import { useState, useMemo } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { selectAllItems } from '../../store/inventorySlice'
import { getStockStatus as getStatus } from '../../data/inventoryData'
import { COLORS } from '../../constants/colors'

import InventoryFilterBar from '../../components/inventory/InventoryFilterBar'
import InventoryTableHeader from '../../components/inventory/InventoryTableHeader'
import InventoryTable from '../../components/inventory/InventoryTable'
import Pagination from '../../components/common/Pagination'
import PageNavbar from '../../components/common/PageNavbar'
import { sortData } from '../../utils/sortData'

const today = new Date().toISOString().split('T')[0]
const DEFAULT_FILTERS = {
  category: 'All Categories',
  itemFilter: 'All Items',
  status: 'All Status',
  dateFrom: '',
  dateTo: '',
}


const InventoryPage = () => {
  const navigate = useNavigate()
  const items = useSelector(selectAllItems) ?? []

  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(5)
  const [sortCol, setSortCol] = useState(null)
  const [sortDir, setSortDir] = useState('asc')

  const itemNames = useMemo(() =>
    ['All Items', ...Array.from(new Set(items.map(i => i.name)))], [items])

  const filtered = useMemo(() => {
    let d = [...items]
    if (filters.category !== 'All Categories') d = d.filter(i => i.category === filters.category)
    if (filters.itemFilter !== 'All Items') d = d.filter(i => i.name === filters.itemFilter)
    if (filters.status !== 'All Status') d = d.filter(i => getStatus(i.inStock) === filters.status)
    
    //Date From Filter
    if(filters.dateFrom){
      d = d.filter(i=>{
        const itemDate = new Date(i.lastUpdated)
        const fromDate = new Date(filters.dateFrom)
        return itemDate >= fromDate
      })
    }

    //Date To Filter
    if(filters.dateTo){
      d = d.filter(i=>{
        const itemDate = new Date(i.lastUpdated)
        const toDate = new Date(filters.dateTo)
        return itemDate<=toDate
      })
    }
    return sortData(d,sortCol,sortDir)

  }, [items, filters, sortCol, sortDir])

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage))
  const currentPage = Math.min(page, totalPages)
  const pageData = filtered.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)

  const handleFilterChange = (key, value) => setFilters(f => ({ ...f, [key]: value }))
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
      <PageNavbar title="Inventory" />

      <div className="flex-1 p-3 sm:p-5 flex flex-col gap-4 overflow-auto">
        <InventoryFilterBar
          filters={filters}
          itemNames={itemNames}
          onChange={handleFilterChange}
          onFilter={handleFilter}
          onReset={handleReset}
        />

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col">
          <InventoryTableHeader
            totalCount={filtered.length}
            onAddItem={() => navigate('/inventory/add')}
          />
          <InventoryTable
            data={pageData}
            sortCol={sortCol}
            sortDir={sortDir}
            onSort={handleSort}
            onEdit={item => navigate(`/inventory/edit/${item.id}`)}
          />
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
    </div>
  )
}

export default InventoryPage
