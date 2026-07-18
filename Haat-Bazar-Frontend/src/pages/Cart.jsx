import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { items, removeFromCart, totalPrice, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-ink/60 mb-4">Your cart is empty.</p>
        <Link to="/products" className="text-terracotta-dark underline">
          Browse products
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl mb-6">Your cart</h1>
      <div className="flex flex-col gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white border border-ink/10 rounded-lg px-4 py-3"
          >
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-ink/60">
                ৳{item.price} &times; {item.quantity}
              </p>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-600 text-sm hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-8 border-t border-ink/10 pt-4">
        <span className="text-lg font-semibold">Total: ৳{totalPrice}</span>
        <div className="flex gap-3">
          <button
            onClick={clearCart}
            className="px-4 py-2 rounded-lg border border-ink/20 hover:bg-ink/5 transition"
          >
            Clear cart
          </button>
          <button className="bg-terracotta text-cream px-4 py-2 rounded-lg hover:bg-terracotta-dark transition">
            Checkout
          </button>
        </div>
      </div>
      <p className="text-xs text-ink/40 mt-2">
        Checkout will call order-service once that part is connected.
      </p>
    </div>
  )
}
