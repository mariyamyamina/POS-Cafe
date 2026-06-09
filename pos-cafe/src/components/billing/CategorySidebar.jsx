import { menuCategories } from '../../data/billingData'
import { Icons } from '../../constants/icons'
import { COLORS } from '../../constants/colors'

const CatIcon = ({ id, active }) => {
  const cls = `w-5 h-5`
  const map = {
    beverage: Icons.cafe,
    steamed:  Icons.steam,
    streamed: Icons.stream,
    deepfry:  Icons.fry,
    bake:     Icons.bake,
    noodle:   Icons.noodle,
    porridge: Icons.porridge,
    all:      Icons.all,
  }
  const I = map[id] ?? Icons.cafe
  return <I className={`${cls} ${active ? 'text-white' : 'text-text'}`} />
}

export const CategorySidebar = ({ activeCategory, setActiveCategory }) => (
  
  <div
    className="flex-shrink-0 bg-white rounded-lg flex flex-col overflow-y-auto overflow-x-hidden p-1 "

  >
    {menuCategories.map((cat) => {
      const isActive = activeCategory === cat.id
      return (
        <button
          key={cat.id}
          onClick={() => setActiveCategory(cat.id)}
          className={`
            w-full h-[10%] px-3 flex items-center gap-1
            border-b border-gray-50 flex-shrink-0
            transition-all duration-200 rounded-lg 
            ${isActive ? 'text-white' : 'text-gray-700'}
          `}
          style={isActive ? { background: COLORS.gradient } : {}}
        >
          <div className="w-9 h-9 flex items-center justify-center rounded-lg flex-shrink-0">
            <CatIcon id={cat.id} active={isActive} />
          </div>
          <span className="text-[11px] font-semibold leading-tight text-left">{cat.label}</span>
        </button>
      )
    })}
  </div>
)

export default CategorySidebar
