import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authenticateUser, findUser, ensureDefaultAdmin, setSession, getSavedCredentials, saveCredentials } from '../utils/localStorageUtils'
import {
  FormWrap,
  FormBox,
  Title,
  Field,
  Label,
  Input,
  FormError,
  SubmitButton,
  Footer
} from '../components/FormElements'
import DevTools from '../components/DevTools'

export default function AdminLogin(){
  const nav = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', rememberMe: false })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showDevTools, setShowDevTools] = useState(false)

  useEffect(() => {
    ensureDefaultAdmin()
    // Check for saved credentials
    const saved = getSavedCredentials()
    if (saved && saved.role === 'admin') {
      setForm(prev => ({ ...prev, email: saved.email, rememberMe: true }))
    }
    // Check for dev mode
    const params = new URLSearchParams(window.location.search)
    if (params.get('dev') === 'true') {
      setShowDevTools(true)
    }
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  function validateForm() {
    const newErrors = {}
    if (!form.email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Please enter a valid email'
    if (!form.password) newErrors.password = 'Password is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      const user = authenticateUser(form.email, form.password, 'admin')
      if (!user) {
        const userWithEmail = findUser(form.email, 'admin')
        if (!userWithEmail) {
          setErrors({ submit: 'No admin account found for this email' })
        } else {
          setErrors({ submit: 'Incorrect password. Tip: make sure there are no extra spaces.' })
        }
        return
      }
      // Save credentials if remember me is checked
      saveCredentials(user.email, 'admin', form.rememberMe)
      
      setSession({ 
        email: user.email, 
        role: 'admin', 
        name: user.name
      })
      
      // Navigate to admin dashboard
      console.log('Login successful, redirecting to admin dashboard...')
      nav('/admin-dashboard', { replace: true })
    } catch (err) {
      setErrors({ submit: 'Login failed. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <FormWrap style={{'--bg-gradient-1': '#eef2ff', '--bg-gradient-2': '#f8fafc'}}>
      <FormBox>
        <Title>Admin Login</Title>
        
        <form onSubmit={handleSubmit}>
          <Field>
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              $error={errors.email}
              disabled={isSubmitting}
            />
            {errors.email && <FormError>{errors.email}</FormError>}
          </Field>

          <Field>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              $error={errors.password}
              disabled={isSubmitting}
            />
            {errors.password && <FormError>{errors.password}</FormError>}
          </Field>

          {errors.submit && <FormError style={{marginBottom: 12}}>{errors.submit}</FormError>}

          <SubmitButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </SubmitButton>
        </form>

        <Footer>
          <div style={{marginBottom: '8px'}}>
            Don't have an account? <Link to="/admin-signup">Sign up</Link>
          </div>
          <div>
            <Link to="/" style={{color: 'var(--muted)', fontSize: '0.8rem', textDecoration: 'none'}}>
              ← Back to Home
            </Link>
          </div>
        </Footer>

        {showDevTools && <DevTools />}
      </FormBox>
    </FormWrap>
  )
}
