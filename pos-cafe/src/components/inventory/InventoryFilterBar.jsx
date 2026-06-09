import  {Icons} from '../../constants/icons'
import { COLORS } from '../../constants/colors'
import { inventoryCategories, inventoryStatuses } from '../../data/inventoryData'
import { useRef } from 'react' 
import { applyDateFilter } from '../../utils/dateFilter'

const SelectField = ({ label, value, options, icon, onChange }) => (
  <div className="flex flex-col gap-1 min-w-[130px] flex-1">
    {label && <label className="text-xs font-semibold text-primary tracking-wide">{label}</label>}
    <div className="relative">
      {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2">{icon}</span>}
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`w-full h-10 ${icon ? 'pl-8' : 'pl-3'} pr-8 text-xs text-gray-700 bg-white border border-gray-200 rounded-lg appearance-none focus:outline-none`}
      >
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      <Icons.arrowDropDown className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 pointer-events-none" />
    </div>
  </div>
)

const DateField = ({ label, value, onChange }) => {
  const dateRef = useRef(null)

  const openDatePicker = () => {
    if (dateRef.current?.showPicker) {
      dateRef.current.showPicker()
    } else {
      dateRef.current.focus()
    }
  }

  return (
    <div className="flex flex-col gap-1 min-w-[140px] flex-1">
      <label className="text-xs font-semibold text-primary tracking-wide">
        {label}
      </label>

      <div className="relative">
        <input
          ref={dateRef}
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="date-input w-full h-10 pl-3 pr-9 text-xs text-gray-700 bg-white border border-gray-200 rounded-lg focus:outline-none "
        />

        <Icons.calendar
          onClick={openDatePicker}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-900 cursor-pointer"
        />
      </div>
    </div>
  )
}

const InventoryFilterBar = ({ filters, onChange, onFilter, onReset, itemNames }) => {
  const { category, itemFilter, status, dateFrom, dateTo } = filters


  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
      <div className="flex flex-wrap gap-3 items-end">

        <SelectField
          label="Category"
          value={category}
          options={inventoryCategories}
          icon={<Icons.dashboard className ="text-base"/>}
          onChange={v => onChange('category', v)}
        />

        <SelectField
          label="Item Name"
          value={itemFilter}
          options={itemNames}
          icon={<Icons.brand className="text-base"/>}
          onChange={v => onChange('itemFilter', v)}
        />

        <SelectField
          label="Status"
          value={status}
          options={inventoryStatuses}
          onChange={v => onChange('status', v)}
        />

        <DateField label="Date From" value={dateFrom} onChange={v => onChange('dateFrom', v)} />
        <DateField label="Date To"   value={dateTo}   onChange={v => onChange('dateTo', v)} />

        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={onFilter}
            className="h-10 px-5 rounded-lg text-white text-sm font-semibold flex items-center gap-2 shadow-sm"
            style={{ background: COLORS.gradient }}
          >
            <Icons.filter className="w-4 h-4" />
            Filter
          </button>
          <button
            onClick={onReset}
            className="h-10 px-4 rounded-lg bg-white border border-gray-200 text-sm font-semibold text-gray-600 flex items-center gap-2 hover:bg-gray-50"
          >
            <Icons.refresh className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default InventoryFilterBar