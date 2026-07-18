import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { items } = useCart()
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="bg-terracotta text-cream sticky top-0 z-10 shadow-md">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="text-2xl font-display font-bold">
          Haat-Bazar
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          <Link to="/products" className="hover:text-marigold transition">
            Products
          </Link>
          <Link to="/cart" className="hover:text-marigold transition relative">
            Cart
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-marigold text-ink text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
          <Link to="/notifications" className="hover:text-marigold transition">
            Notifications
          </Link>

          {user ? (
            <button
              onClick={logout}
              className="hover:text-marigold transition"
            >
              Logout ({user.name})
            </button>
          ) : (
            <Link to="/login" className="hover:text-marigold transition">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  )
}
