"use strict"

import { render, screen, fireEvent } from '@testing-library/react'
import { AuthPage } from './AuthPage'
import { BrowserRouter } from 'react-router-dom'

const renderWithRouter = (component) => {
  return render(component, { wrapper: BrowserRouter })
}

describe('AuthPage Component', () => {
  test('renders login form by default', () => {
    renderWithRouter(<AuthPage />)
    
    expect(screen.getByText('Sign In')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument()
  })

  test('switches to sign up form when clicking account text', () => {
    renderWithRouter(<AuthPage />)
    
    const accountText = screen.getByText('Click here to create an account')
    fireEvent.click(accountText)
    
    expect(screen.getByText('Sign Up')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Full Name')).toBeInTheDocument()
  })

  test('submits form with valid data', () => {
    renderWithRouter(<AuthPage />)
    
    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'test@example.com' }
    })
    fireEvent.change(screen.getByPlaceholderText('Password'), {
      target: { value: 'password123' }
    })
    
    const submitButton = screen.getByRole('button', { name: 'Sign In' })
    fireEvent.click(submitButton)
    
    // Form submission should be handled
    expect(screen.getByPlaceholderText('Email')).toHaveValue('test@example.com')
    expect(screen.getByPlaceholderText('Password')).toHaveValue('password123')
  })

  test('shows social login buttons', () => {
    renderWithRouter(<AuthPage />)
    
    expect(screen.getByRole('link', { name: /Google/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Facebook/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Twitter/i })).toBeInTheDocument()
  })
})