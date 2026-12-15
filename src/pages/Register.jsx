
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import FormField from '../components/FormField'
import { useAuth } from '../context/AuthContext'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Register() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }))

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: '',
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.'
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email.'
    } else if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!form.password) {
      nextErrors.password = 'Please enter a password.'
    } else if (form.password.length < 6) {
      nextErrors.password = 'Password must contain at least 6 characters.'
    }

    if (!form.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.'
    } else if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    login({
      name: form.name.trim(),
      email: form.email.trim(),
    })

    navigate('/')
  }

  return (
    <div className="login-page">
      <div className="login-visual" aria-hidden="true">
        <span>VIBE</span>
        <strong>
          Make every
          <br />
          moment
          <br />
          <em>count.</em>
        </strong>
      </div>

      <section className="login-card">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Register' },
          ]}
        />

        <p className="section-label">Join VIBE</p>
        <h1>Create Account</h1>
        <p className="login-subtitle">
          Create your account and start booking your favourite events.
        </p>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <FormField
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            autoComplete="name"
            error={errors.name}
            required
          />

          <FormField
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
            error={errors.email}
            required
          />

          <FormField
            label="Password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="At least 6 characters"
            autoComplete="new-password"
            error={errors.password}
            required
          />

          <FormField
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            error={errors.confirmPassword}
            required
          />

          <button type="submit" className="primary-btn login-button">
            Create Account <span aria-hidden="true">→</span>
          </button>
        </form>

        <p className="login-note">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>
    </div>
  )
}

export default Register
