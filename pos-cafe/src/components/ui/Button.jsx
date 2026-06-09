import { Icons } from '../../constants/icons'

const sizeClasses = {
  sm: 'py-1.5 px-3 text-xs',
  md: 'py-2.5 px-5 text-sm',
  lg: 'py-3 px-6 text-base', //16px or 1 rem
}

const variantClasses = {
  primary: 'bg-primary hover:bg-primary-light text-white font-semibold rounded-xl',
  secondary: 'border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-xl',
  outline: 'border border-gray-200 text-gray-600 hover:border-primary hover:text-primary font-medium rounded-lg',
  danger: 'bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg',
  ghost: 'text-gray-600 hover:bg-gray-100 font-medium rounded-lg',
  success: 'bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg',
}

export const Button = ({
  children, //content inside btn
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  loading = false,
  disabled = false,
  className = '',
  fullWidth = false,
  onClick,
  type = 'button',
  style,
}) => {
  const IconLeft = icon ? Icons[icon] : null
  const IconRight = iconRight ? Icons[iconRight] : null
  const SpinIcon = Icons.refresh

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={style}
      className={`
        flex items-center justify-center gap-2 transition-all duration-200
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled || loading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
    >
      {loading ? (
        <SpinIcon className="w-4 h-4 animate-spin" />
      ) : IconLeft ? (
        <IconLeft className="w-4 h-4" />
      ) : null}
      {children}
      {IconRight && !loading && <IconRight className="w-4 h-4" />}
    </button>
  )
}

export default Button
