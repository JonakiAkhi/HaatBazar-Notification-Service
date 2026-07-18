import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginUser } from '../api/authApi'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const response = await loginUser({ email, password })
      // Adjust this depending on what auth-service actually returns.
      // Common shape: { token: "...", user: { id, name, email } }
      login(response.data.user, response.data.token)
      navigate('/')
    } catch (err) {
      setError(
        err.response?.data?.message || 'Login failed. Check your credentials.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-sm mx-auto px-4 py-16">
      <h1 className="text-3xl mb-6 text-center">Log in</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
        <button
          type="submit"
          disabled={loading}
          className="bg-terracotta text-cream rounded-lg px-4 py-2 font-medium hover:bg-terracotta-dark transition disabled:opacity-50"
        >
          {loading ? 'Logging in...' : 'Log in'}
        </button>
      </form>
      <p className="text-sm text-center mt-4 text-ink/60">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="text-terracotta-dark underline">
          Register
        </Link>
      </p>
    </div>
  )
}
