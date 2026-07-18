import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser } from '../api/authApi'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await registerUser({ name, email, password })
      setSuccess(true)
      setTimeout(() => navigate('/login'), 1200)
    } catch (err) {
      setError(
        err.response?.data?.message || 'Registration failed. Try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-sm mx-auto px-4 py-16">
      <h1 className="text-3xl mb-6 text-center">Create account</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="border border-ink/20 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-terracotta"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="border border-ink/20 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-terracotta"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="border border-ink/20 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-terracotta"
        />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        {success && (
          <p className="text-sage text-sm">Account created! Redirecting...</p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="bg-terracotta text-cream rounded-lg px-4 py-2 font-medium hover:bg-terracotta-dark transition disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Register'}
        </button>
      </form>
      <p className="text-sm text-center mt-4 text-ink/60">
        Already have an account?{' '}
        <Link to="/login" className="text-terracotta-dark underline">
          Log in
        </Link>
      </p>
    </div>
  )
}
