import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import AuthLayout from '../../components/layout/AuthLayout'
import { Input, Checkbox } from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { Icons } from '../../constants/icons'
import { ROUTES } from '../../constants/routes'
import { useAuth } from '../../hooks/useAuth'

const RegisterPage = () => {
  const navigate = useNavigate()
  const { register } = useAuth()
  const BrandIcon = Icons.brand

  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [agreed, setAgreed] = useState(true)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (field) => (e) =>
    setForm((p) => ({
      ...p,
      [field]: e.target.value,
    }))

  const validate = () => {
    const errs = {}

    if (!form.fullName)
      errs.fullName = 'Full name is required'

    if (!form.username)
      errs.username = 'Username is required'

    if (!form.email)
      errs.email = 'Email is required'

    if (!form.password)
      errs.password = 'Password is required'

    if (form.password !== form.confirmPassword)
      errs.confirmPassword = 'Passwords do not match'

    if (!agreed)
      errs.agreed = 'You must agree to the terms'

    return errs
  }

  const handleSubmit = async () => {
    const errs = validate()

    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setErrors({})

    setLoading(true)

    await new Promise((r) => setTimeout(r, 800))

    register(form)

    setLoading(false)

    navigate(ROUTES.dashboard)
  }

  return (
    <AuthLayout>
      <div className="w-full flex flex-col justify-center min-h-0">
        {/* HEADER */}
        <div className="flex flex-col items-center mb-4 sm:mb-5" style={{
          marginBottom: 'clamp(0.8rem, 2vh, 1.5rem)',
        }}>
          {/* ICON */}
          <div
            className="rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/20"
            style={{
              width: 'clamp(3rem, 7vh, 4rem)',
              height: 'clamp(3rem, 7vh, 4rem)',
              marginBottom: 'clamp(0.5rem, 1.5vh, 1rem)',
            }}
          >
            <BrandIcon
              className="text-white"
              style={{
                width: 'clamp(1.3rem, 3vh, 2rem)',
                height: 'clamp(1.3rem, 3vh, 2rem)',
              }}
            />
          </div>

          {/* TITLE */}
          <h1
            className="font-extrabold text-gray-900 text-center leading-tight"
            style={{
              fontSize: 'clamp(1.2rem, 3vh, 2.2rem)',
            }}
          >
            Create Your Account
          </h1>

          {/* SUBTITLE */}
          <p
            className="text-text font-semibold text-center max-w-sm"
            style={{
              fontSize: 'clamp(0.75rem, 1.5vh, 0.95rem)',
              marginTop: '0.2rem',
            }}
          >
            Join POS Cafe and start managing your business smarter.
          </p>
        </div>

        {/* FORM */}
        <div
          className="flex flex-col"
          style={{
            gap: 'clamp(0.5rem, 1vh, 0.8rem)',
          }}
        >
          <Input
            label="Full Name"
            placeholder="Enter your full name"
            icon="person"
            value={form.fullName}
            onChange={handleChange('fullName')}
            error={errors.fullName}
          />

          <Input
            label="Username"
            placeholder="Enter your username"
            icon="person"
            value={form.username}
            onChange={handleChange('username')}
            error={errors.username}
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="Enter your email address"
            icon="email"
            value={form.email}
            onChange={handleChange('email')}
            error={errors.email}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Create a password"
            icon="lock"
            value={form.password}
            onChange={handleChange('password')}
            error={errors.password}
          />

          <Input
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password"
            icon="lock"
            value={form.confirmPassword}
            onChange={handleChange('confirmPassword')}
            error={errors.confirmPassword}
          />
        </div>

        {/* TERMS */}
        <div
          style={{
            marginTop: 'clamp(0.5rem, 1vh, 0.8rem)',
            marginBottom: 'clamp(0.7rem, 1.5vh, 1rem)',
          }}
        >
          <div className="flex items-center 
          gap-2 text-[11px]
           sm:text-xs text-gray-600 mt-3 mb-3">
            <button type="button"
              onClick={() => setAgreed(!agreed)}
              className="text-primary flex-shrink-0" >
              {agreed ? (<Icons.checked className="w-4 h-4" />)
                : (<Icons.unchecked className="w-4 h-4" />)}
            </button> <span> I agree to the{' '}
              <Link to="#" className="text-primary 
            font-semibold hover:underline" >
                Terms and Conditions </Link> {' '}and{' '}
              <Link to="#" className="text-primary
                 font-semibold hover:underline" > Privacy Policy </Link>
            </span> </div>

          {!agreed && errors.agreed && (
            <p className="text-xs text-red-500 mt-1">
              {errors.agreed}
            </p>
          )}


        </div>

        {/* BUTTON */}
        <Button
          variant="primary"
          fullWidth
          icon="badge"
          loading={loading}
          onClick={handleSubmit}
        >
          Create Account
        </Button>

        {/* DIVIDER */}
        <div
          className="flex items-center gap-3"
          style={{
            marginTop: 'clamp(0.8rem, 1.5vh, 1rem)',
            marginBottom: 'clamp(0.8rem, 1.5vh, 1rem)',
          }}
        >
          <div className="flex-1 h-px bg-gray-200" />

          <span className="text-xs text-gray-400 font-medium">
            or
          </span>

          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* LOGIN */}
        <p className="text-center text-sm text-gray-500">
          Already have an account?{' '}

          <Link
            to={ROUTES.login}
            className="text-primary font-bold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}

export default RegisterPage