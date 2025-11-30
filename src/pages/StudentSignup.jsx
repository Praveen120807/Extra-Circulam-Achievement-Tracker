import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { addUser, findUser } from '../utils/localStorageUtils'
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

export default function StudentSignup(){
  const nav = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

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
    if (!form.name.trim()) newErrors.name = 'Full name is required'
    if (!form.email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Please enter a valid email'
    
    if (!form.password) newErrors.password = 'Password is required'
    else if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    
    if (!form.confirmPassword) newErrors.confirmPassword = 'Please confirm your password'
    else if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      const existing = findUser(form.email, 'student')
      if (existing) {
        setErrors({ submit: 'An account with this email already exists' })
        return
      }

      await addUser({ 
        name: form.name.trim(),
        email: form.email,
        password: form.password,
        role: 'student'
      })
      nav('/student-login')
    } catch (err) {
      setErrors({ submit: err.message || 'Failed to create account. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <FormWrap>
      <FormBox>
        <Title>Create Student Account</Title>
        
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
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              $error={errors.password}
              disabled={isSubmitting}
            />
            {errors.password && <FormError>{errors.password}</FormError>}
          </Field>

          <Field>
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              value={form.confirmPassword}
              onChange={handleChange}
              $error={errors.confirmPassword}
              disabled={isSubmitting}
            />
            {errors.confirmPassword && <FormError>{errors.confirmPassword}</FormError>}
          </Field>

          {errors.submit && <FormError style={{marginBottom: 12}}>{errors.submit}</FormError>}

          <SubmitButton type="submit" disabled={isSubmitting} $variant="student" style={{padding: '8px 0'}}>
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </SubmitButton>
        </form>

        <Footer>
          <div style={{marginBottom: '8px'}}>
            Already have an account? <Link to="/student-login">Sign in</Link>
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
