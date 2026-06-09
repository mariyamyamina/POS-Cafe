import { COLORS } from '../../constants/colors'
import { Icons } from '../../constants/icons'
import { useSidebar } from '../../hooks/useSidebar'
import { getCurrentDateTime } from '../../utils/dateTime'

const PageNavbar = ({ title }) => {
  const { toggleMobile } = useSidebar()

   const {dateStr ,dayStr ,timeStr} = getCurrentDateTime()

  return (
    <div className="flex-shrink-0 flex items-center justify-between h-14 px-4 sm:px-6 mt-3">

      {/* Left side */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleMobile}
          className="hover:text-primary flex-shrink-0 text-text"
        >
          <Icons.menu className="w-5 h-5" />
        </button>

        <h1 className="text-xl font-extrabold text-gray-900">
          {title}
        </h1>
      </div>

      {/* Right side */}
      <div className="hidden lg:flex items-center bg-white shadow rounded-lg px-4 py-2 gap-4">

        {/* Date */}
        <div className="flex items-center gap-2">
          <Icons.calendar
            className="w-4 h-4"
            style={{ color: COLORS.primaryLight }}
          />

          <div>
            <p className="text-xs font-bold text-gray-800 leading-tight">
              {dateStr}
            </p>
            <p className="text-[10px] text-text">
              {dayStr}
            </p>
          </div>
        </div>

        <div className="w-px h-8 bg-gray-200" />

        {/* Time */}
        <div className="flex items-center gap-2">
          <Icons.time
            className="w-4 h-4"
            style={{ color: COLORS.primaryLight }}
          />

          <p className="text-xs font-bold text-gray-800">
            {timeStr}
          </p>
        </div>

      </div>
    </div>
  )
}

export default PageNavbar