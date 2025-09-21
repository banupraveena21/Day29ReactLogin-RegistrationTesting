// src/__tests__/RegisterForm.test.jsx
import { render, screen, fireEvent } from '@testing-library/react'
import RegisterForm from '../components/RegisterForm'

describe('RegisterForm', () => {
  test('renders the register form', () => {
    render(<RegisterForm />)

    expect(screen.getByRole('heading', { name: /Register/i })).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Email/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Username/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Confirm Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Register/i })).toBeInTheDocument()
  })

  test('shows error if fields are empty', () => {
    render(<RegisterForm />)
    fireEvent.click(screen.getByRole('button', { name: /Register/i }))
    expect(screen.getByText(/All fields are required/i)).toBeInTheDocument()
  })

  test('shows error if passwords do not match', () => {
    render(<RegisterForm />)

    fireEvent.change(screen.getByPlaceholderText(/Email/i), {
      target: { value: 'user@example.com' },
    })
    fireEvent.change(screen.getByPlaceholderText(/Username/i), {
      target: { value: 'user123' },
    })
    fireEvent.change(screen.getByPlaceholderText('Password'), {
      target: { value: 'password1' },
    })
    fireEvent.change(screen.getByPlaceholderText('Confirm Password'), {
      target: { value: 'password2' },
    })

    fireEvent.click(screen.getByRole('button', { name: /Register/i }))
    expect(screen.getByText(/Passwords do not match/i)).toBeInTheDocument()
  })

  test('shows success on valid input', () => {
    render(<RegisterForm />)

    fireEvent.change(screen.getByPlaceholderText(/Email/i), {
      target: { value: 'user@example.com' },
    })
    fireEvent.change(screen.getByPlaceholderText(/Username/i), {
      target: { value: 'user123' },
    })
    fireEvent.change(screen.getByPlaceholderText('Password'), {
      target: { value: 'password123' },
    })
    fireEvent.change(screen.getByPlaceholderText('Confirm Password'), {
      target: { value: 'password123' },
    })

    fireEvent.click(screen.getByRole('button', { name: /Register/i }))
    expect(screen.getByText(/Registered as user123/i)).toBeInTheDocument()
  })
})
