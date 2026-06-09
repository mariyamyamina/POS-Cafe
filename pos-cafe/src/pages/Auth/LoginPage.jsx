import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import AuthLayout from '../../components/layout/AuthLayout'
import { Input, Checkbox } from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { Icons } from '../../constants/icons'
import { ROUTES } from '../../constants/routes'
import { useAuth } from '../../hooks/useAuth'
import {COLORS} from '../../constants/colors'

const LoginPage = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const BrandIcon = Icons.brand

  const [form, setForm] = useState({
    username: '',
    password: '',
  })

  const [remember, setRemember] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (field) => (e) =>
    setForm((p) => ({
      ...p,
      [field]: e.target.value,
    }))

const handleSubmit = async () => {

  if (!form.username || !form.password) {
    setError('Please fill in all fields.')
    return
  }

  setError('')
  setLoading(true)

  await new Promise((r) => setTimeout(r, 800))

  const result = login({
    username: form.username,
    password: form.password,
  })

  setLoading(false)

  if (result.success) {
    navigate(ROUTES.dashboard)
  } else {
    setError(result.message)
  }
}

  return (
    <AuthLayout>
      <div className="w-full flex flex-col justify-center">
        {/* TOP SECTION */}
        <div className="flex flex-col items-center mb-5 sm:mb-6">
          {/* ICON */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mb-3 sm:mb-4" style={{ background: COLORS.primaryLight }}>
            <BrandIcon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
          </div>

          {/* TITLE */}
          <h1 className="text-[clamp(1rem,1.5vw,2.2rem)] font-extrabold text-gray-900 text-center leading-tight">
            Welcome Back!
          </h1>

          {/* SUBTITLE */}
          <p className="text-text font-semibold text-sm text-center mt-1">
            Sign in to continue to POS Cafe
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-4 px-4 py-2.5 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl">
            {error}
          </div>
        )}

        {/* FORM */}
        <div className="space-y-3 sm:space-y-4">
          <Input
            label="Username"
            placeholder="Enter your username"
            icon="person"
            value={form.username}
            onChange={handleChange('username')}
            
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            icon="lock"
            value={form.password}
            onChange={handleChange('password')}
          />
        </div>

        {/* OPTIONS */}
        <div className="flex items-center justify-between mt-3 sm:mt-4 mb-5">
          <Checkbox
            label="Remember me"
            checked={remember}
            onChange={setRemember}
          />

          <Link
            to="#"
            className="text-xs sm:text-sm text-primary font-semibold hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        {/* LOGIN BUTTON */}
        <Button
          fullWidth
          icon="lock"
          loading={loading}
          onClick={handleSubmit}
          style={{ background: COLORS.primaryLight }}
        >
          Sign In
        </Button>

        {/* DIVIDER */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-gray-200" />

          <span className="text-xs text-gray-400 font-medium">
            or
          </span>

          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* REGISTER BUTTON */}
        <Link to={ROUTES.register}>
          <Button
            variant="secondary"
            fullWidth
            icon="badge"
          >
            Register
          </Button>
        </Link>
      </div>
    </AuthLayout>
  )
}

export default LoginPage