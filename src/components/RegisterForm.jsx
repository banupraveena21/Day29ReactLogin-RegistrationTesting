import { useState } from 'react'

export default function RegisterForm() {
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !username || !password || !confirmPassword) {
      setMessage('All fields are required.')
    } else if (password !== confirmPassword) {
      setMessage('Passwords do not match.')
    } else {
      setMessage(`Registered as ${username}`)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-sm">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      {message && <p className="mb-2 text-sm text-red-500">{message}</p>}
      <input
        type="email"
        placeholder="Email"
        className="mb-3 w-full p-2 border border-gray-300 rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="text"
        placeholder="Username"
        className="mb-3 w-full p-2 border border-gray-300 rounded"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="mb-3 w-full p-2 border border-gray-300 rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        type="password"
        placeholder="Confirm Password"
        className="mb-3 w-full p-2 border border-gray-300 rounded"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <button
        type="submit"
        className="bg-green-500 text-white w-full py-2 rounded hover:bg-green-600"
      >
        Register
      </button>
    </form>
  )
}
