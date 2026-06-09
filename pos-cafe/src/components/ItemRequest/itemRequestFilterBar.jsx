import {Icons} from '../../constants/icons'
import { COLORS } from '../../constants/colors'
import { itemRequestData, requesters } from '../../data/itemRequestData'
import { useRef } from 'react' 

const requestIds = ['Select request ID', ...itemRequestData.map(r => r.id)]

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

const ItemRequestFilterBar = ({ filters, onChange, onFilter, onReset }) => {
  const { requestId, subject, requestedBy, dateFrom, dateTo } = filters

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-xs px-5 py-4">
      {/* Labels row */}
      <div className="grid grid-cols-2 xs:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-3 items-end">

        {/* Request ID */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-text">Request ID</label>
          <div className="relative">
            <select
              value={requestId}
              onChange={e => onChange('requestId', e.target.value)}
              className="w-full h-10 pl-3 pr-8 text-xs text-primary bg-white border border-gray-200 rounded-lg appearance-none focus:outline-none"
            >
              {requestIds.map(id => <option key={id} value={id}>{id}</option>)}
            </select>
            <Icons.arrowDropDown className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Subject */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-text">Subject</label>
          <input
            type="text"
            value={subject}
            onChange={e => onChange('subject', e.target.value)}
            placeholder="Enter subject"
            className="w-full h-10 px-3 text-xs placeholder:text-primary bg-white border border-gray-200 rounded-lg focus:outline-none placeholder:text-gray-400"
          />
        </div>

        {/* Requested By */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-600">Requested By</label>
          <div className="relative">
            <select
              value={requestedBy}
              onChange={e => onChange('requestedBy', e.target.value)}
              className="w-full h-10 pl-3 pr-8 text-xs text-primary bg-white border border-gray-200 rounded-lg appearance-none focus:outline-none"
            >
              <option value="">Select requested by</option>
              {requesters.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            <Icons.arrowDropDown className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>

       <DateField label="Date From" value={dateFrom} onChange={v => onChange('dateFrom', v)} />
       <DateField label="Date To"   value={dateTo}   onChange={v => onChange('dateTo', v)} />

        {/* Buttons */}
        <div className="flex gap-2 items-end">
          <button
            onClick={onFilter}
            className="flex-1 h-10 rounded-lg text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs"
            style={{ background: COLORS.gradient }}
          >
            <Icons.filter className="w-4 h-4" />
            Filter
          </button>
          <button
            onClick={onReset}
            className="flex-1 h-10 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-gray-600 flex items-center justify-center gap-1.5 hover:bg-gray-50"
          >
            <Icons.refresh className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default ItemRequestFilterBar
