import TableHeader from '../../components/common/TableHeader'
import { Icons } from '../../constants/icons'
import { COLORS } from '../../constants/colors'
import React, { Fragment } from 'react'
// import SalesReportData from '../../data/SalesReportData'

const COLS = [
  {
    key: 'itemName',
    label: 'Item Name',
    sortable: true
  },
  {
    key: 'soldQty',
    label: 'Sold Quantity',
    sortable: true
  },
  {
    key: 'totalPrice',
    label: 'Total Price',
    sortable: true
  }
]

const BILL_COLS = [
  {
    key: 'billId',
    label: 'Bill ID',
    sortable: true
  },
  {
    key: 'itemCount',
    label: 'Items',
    sortable: true
  },
  {
    key: 'totalAmount',
    label: 'Bill Amount',
    sortable: true
  }
]

const SalesReportTable = ({
  data,
  groupedData,
  sortCol,
  onSort,
  viewMode,
  handlePrint
}) => {

  const columns = viewMode === 'item' ? COLS : BILL_COLS

  return (
    <div className="px-5">

      <div className="overflow-x-auto">
        <table className="w-full">

          <TableHeader
            columns={columns}
            sortCol={sortCol}
            onSort={onSort}
            className="border-b border-gray-100 bg-gray-50"
            headerClass="px-5 py-4 text-left text-xs font-bold"
            renderSortIcon={(col) => (
              <Icons.sortArrow
                className="w-4 h-4 text-primary"
              />
            )}
          />

          <tbody>
            {viewMode === 'item' ? (
              data.map(row => (
                <tr
                  key={`${row.billId}-${row.itemName}`}
                  className="border-b border-gray-100 text-xs"
                >
                  <td className="px-5 py-4 font-semibold text-primary">
                    {row.itemName}
                  </td>

                  <td className="px-5 py-4 font-semibold text-primary">
                    {row.qty}
                  </td>

                  <td className="px-5 py-4 font-semibold text-primary">
                    ₹{row.total}
                  </td>
                </tr>
              ))
            ) : (
              groupedData.map(sale => (
                <React.Fragment key={typeof sale.id === 'object' ? sale.id.billId : sale.id}>
                  <tr
                    className="bg-gray-50 border-b"
                  >
                    <td
                      colSpan={3}
                      className="px-5 py-3 font-bold text-xs text-primary"
                    >
                      <div className="flex justify-between">
                        <span>Bill ID: {typeof sale.id === 'object' ? sale.id?.billId : sale.id}</span>
                        {/* <span>Items: {sale.items.length}</span> */}
                        <div className='flex item-center gap-2'>
                        <span>Bill Amount: ₹{sale.totalAmount.toFixed(2)}</span>

                        {/* Print Button */}
                        <button
                          onClick={() => handlePrint(sale)}
                          className="text-primary hover:text-text transition"
                          title="Print Bill"
                        >
                          <Icons.print className="w-4 h-4" />
                        </button>
                        </div>
                      </div>
                    </td>
                  </tr>

                  {sale.items.map((item, index) => (
                    <tr
                      key={`${sale.id}-${index}`}
                      className="border-b border-gray-100 text-xs"
                    >
                      <td className="px-5 py-4 font-semibold text-primary">
                        {item.item.name}
                      </td>

                      <td className="px-5 py-4 font-semibold text-primary">
                        {item.qty}
                      </td>

                      <td className="px-5 py-4 font-semibold text-primary">
                        ₹{item.total}
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))
            )}
          </tbody>

        </table>
      </div>

    </div>
  )
}

export default SalesReportTable