// src/__tests__/LoginForm.test.jsx
import { render, screen, fireEvent } from '@testing-library/react'
import LoginForm from '../components/LoginForm'

describe('LoginForm', () => {
  test('renders the login form with inputs and button', () => {
    render(<LoginForm />)

    expect(screen.getByRole('heading', { name: /Login/i })).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Email/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Login/i })).toBeInTheDocument()
  })

  test('shows error when fields are empty', () => {
    render(<LoginForm />)
    fireEvent.click(screen.getByRole('button', { name: /Login/i }))
    expect(screen.getByText(/All fields are required/i)).toBeInTheDocument()
  })

  test('shows success message on valid input', () => {
    render(<LoginForm />)

    fireEvent.change(screen.getByPlaceholderText(/Email/i), {
      target: { value: 'test@example.com' },
    })
    fireEvent.change(screen.getByPlaceholderText(/Password/i), {
      target: { value: 'password123' },
    })

    fireEvent.click(screen.getByRole('button', { name: /Login/i }))
    expect(screen.getByText(/Logged in as test@example.com/i)).toBeInTheDocument()
  })
})
