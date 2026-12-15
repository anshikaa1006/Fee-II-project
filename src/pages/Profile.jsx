
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import FormField from '../components/FormField'
import { useAuth } from '../context/AuthContext'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Profile() {
  const { user, updateProfile, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
  })

  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')

  if (!isAuthenticated) {
    return (
      <div className="container">
        <h1>Please log in to view your profile.</h1>
        <button
          type="button"
          className="primary-btn"
          onClick={() => navigate('/login')}
        >
          Go to Login
        </button>
      </div>
    )
  }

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

    setSuccess('')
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

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    updateProfile({
      name: form.name.trim(),
      email: form.email.trim(),
    })

    setSuccess('Your profile has been updated successfully.')
  }

  return (
    <div className="login-page">
      <section className="login-card">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Profile' },
          ]}
        />

        <p className="section-label">Your VIBE account</p>
        <h1>My Profile</h1>
        <p className="login-subtitle">
          View and update your personal information.
        </p>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {success && (
            <p className="profile-success" role="status">
              {success}
            </p>
          )}

          <FormField
            label="Name"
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

          <button type="submit" className="primary-btn login-button">
            Save Changes
          </button>
        </form>
      </section>
    </div>
  )
}

export default Profile
