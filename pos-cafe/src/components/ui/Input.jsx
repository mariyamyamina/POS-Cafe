import { useState } from 'react'
import { Icons } from '../../constants/icons'

export const Input = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  icon,
  error,
  required = false,
  className = '',
  disabled = false,
}) => {
  const [showPassword, setShowPassword] = useState(false)
  const Icon = icon ? Icons[icon] : null
  const EyeIcon = showPassword ? Icons.view : Icons.hide
  const isPassword = type === 'password'
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-xs font-semibold text-gray-800 mb-2">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`
            w-full px-3 py-2 border rounded-lg text-sm text-gray-700 placeholder:text-text
            focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary
            transition-all duration-200
            ${Icon ? 'pl-10' : ''}
            ${isPassword ? 'pr-10' : ''}
            ${error ? 'border-red-400 focus:ring-red-200 focus:border-red-400' : 'border-gray-200'}
            ${disabled ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'}
          `}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <EyeIcon className="w-4 h-4" />
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}

export const Checkbox = ({ label, checked, onChange, linkText, linkHref, afterLink, className = '' }) => {
  const Icon = checked ? Icons.checked : Icons.unchecked
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button type="button" onClick={() => onChange(!checked)} className="text-primary">
        <Icon className="w-5 h-5" />
      </button>
      <span className="text-xs text-gray-600">
        {label}
        {linkText && (
          <>
            {' '}
            <a href={linkHref || '#'} className="text-primary text-xs font-semibold hover:underline">
              {linkText}
            </a>
          </>
        )}
        {afterLink && ` ${afterLink}`}
      </span>
    </div>
  )
}

export const Select = ({ label, options, value, onChange, icon, className = '' }) => {
  const Icon = icon ? Icons[icon] : null
  return (
    <div className={`w-full ${className}`}>
      {label && <label className="block text-xs font-semibold text-gray-800 mb-2">{label}</label>}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <select
          value={value}
          onChange={onChange}
          className={`w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200 appearance-none ${Icon ? 'pl-10' : ''}`}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
          {(() => { const D = Icons.arrowDropDown; return <D className="w-5 h-5" /> })()}
        </div>
      </div>
    </div>
  )
}

export default Input
