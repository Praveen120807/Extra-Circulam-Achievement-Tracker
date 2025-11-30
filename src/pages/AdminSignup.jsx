import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { addUser, findUser, ensureDefaultAdmin } from '../utils/localStorageUtils'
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

export default function AdminSignup(){
  const nav = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', name: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    ensureDefaultAdmin()
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  function validateForm() {
    const newErrors = {}
    if (!form.name?.trim()) newErrors.name = 'Full name is required'
    if (!form.email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Please enter a valid email'
    if (!form.password) newErrors.password = 'Password is required'
    if (form.password && form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      const existing = findUser(form.email, 'admin')
      if (existing) {
        setErrors({ submit: 'An account with this email already exists' })
        return
      }

      addUser({
        email: form.email,
        password: form.password,
        role: 'admin',
        name: form.name.trim()
      })
      nav('/admin-login')
    } catch (err) {
      setErrors({ submit: 'Signup failed. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <FormWrap style={{'--bg-gradient-1': '#eef2ff', '--bg-gradient-2': '#f8fafc'}}>
      <FormBox>
        <Title>Create Admin Account</Title>
        
        <form onSubmit={handleSubmit}>
          <Field>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              $error={errors.name}
              disabled={isSubmitting}
            />
            {errors.name && <FormError>{errors.name}</FormError>}
          </Field>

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
              placeholder="Choose a password"
              value={form.password}
              onChange={handleChange}
              $error={errors.password}
              disabled={isSubmitting}
            />
            {errors.password && <FormError>{errors.password}</FormError>}
          </Field>

          {errors.submit && <FormError style={{marginBottom: 16}}>{errors.submit}</FormError>}

          <SubmitButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </SubmitButton>
        </form>

        <Footer>
          <div style={{marginBottom: '8px'}}>
            Already have an account? <Link to="/admin-login">Sign in</Link>
          </div>
          <div>
            <Link to="/" style={{color: 'var(--muted)', fontSize: '0.8rem', textDecoration: 'none'}}>
              ← Back to Home
            </Link>
          </div>
        </Footer>
      </FormBox>
    </FormWrap>
  )
}
