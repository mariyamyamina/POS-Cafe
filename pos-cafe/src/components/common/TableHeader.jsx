// components/common/TableHeader.jsx

const TableHeader = ({
  columns,
  sortCol,
  onSort,
  className = '',
  headerClass = '',
  renderSortIcon
}) => {
  return (
    <thead>
      <tr className={className}>
        {columns.map(col => (
          <th
            key={col.label}
            onClick={() => col.sortable && onSort(col.key)}
            className={headerClass}
          >
            <span className="inline-flex items-center gap-1">
              {col.label}
              {col.sortable && renderSortIcon?.(col)}
            </span>
          </th>
        ))}
      </tr>
    </thead>
  )
}

export default TableHeader