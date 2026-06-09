import { useState } from 'react'
import { COLORS } from '../../constants/colors'
import { Icons } from '../../constants/icons'


const RANGE_OPTIONS = [
  'Today',
  'Yesterday',
  'This Week',
  'This Month',
  'Custom'
]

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
      <label className="text-xs font-semibold text-text tracking-wide">
        {label}
      </label>

      <div className="relative">
        <input
          ref={dateRef}
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="date-input w-full h-10 pl-3 pr-9 text-xs text-primary bg-white border border-gray-200 rounded-lg focus:outline-none "
        />

        <Icons.calendar
          onClick={openDatePicker}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-900 cursor-pointer"
        />
      </div>
    </div>
  )
}

const SalesReportFilterBar = ({
  filters,
  itemNames,
  onChange,
  onFilter,
  onReset
}) => {

  const [isVisible, setIsVisible] = useState(false)
  return (
    <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-5">

      <div className="grid lg:grid-cols-[310px_1fr_auto_auto] gap-7">

        {/* Item */}

        <div>
          <label className="block text-xs font-bold mb-2">
            Item
          </label>

          <div className='relative'>
            <select
              value={filters.item}
              onChange={(e) => onChange('item', e.target.value)}
              className="w-full h-9 pl-3 pr-8 text-xs text-primary  bg-white border border-gray-200 rounded-lg appearance-none focus:outline-none"
            >
              {itemNames.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <Icons.arrowDropDown className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Range */}

        <div>
          <label className="block text-xs font-bold mb-2">
            Reported Date
          </label>

          <div className="flex flex-wrap">
            {RANGE_OPTIONS.map(option => (
              <button
                key={option}
                onClick={() => onChange('range', option)}
                className="h-9 px-6 border text-xs font-semibold rounded-[4px]"
                style={{
                  background:
                    filters.range === option
                      ? COLORS.primaryLight
                      : '#fff',
                  color:
                    filters.range === option
                      ? '#fff'
                      : COLORS.primaryLight
                }}
              >
                {option}
              </button>
            ))}
          </div>

         
        </div>

        <button
          onClick={onFilter}
          className="self-end h-9 px-6 rounded-lg text-xs text-white font-semibold"
          style={{ background: COLORS.primaryLight }}
        >
          Filter
        </button>

        <button
          onClick={onReset}
          className="self-end h-9 px-6 border rounded-lg text-xs font-semibold"
          style={{
            color: COLORS.primaryLight,
            borderColor: COLORS.primaryLight
          }}
        >
          Reset
        </button>        

      </div>

       {filters.range == 'Custom' && (
            <div className="grid md:grid-cols-2 gap-4 mt-5 w-[60%] mx-auto">

              <div>
                <label className="block text-xs font-bold mb-2">
                  Reported Date From
                </label>

                <input
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => onChange('dateFrom', e.target.value)}
                  className="w-full h-9 border text-xs rounded-lg px-3"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-2">
                  Reported Date To
                </label>

                <input
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => onChange('dateTo', e.target.value)}
                  className="w-full h-9 border text-xs rounded-lg px-3"
                />
              </div>

            </div>
          )}

    </div>
  )
}

export default SalesReportFilterBar