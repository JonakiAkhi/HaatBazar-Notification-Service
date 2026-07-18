import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="bg-white border border-ink/10 rounded-xl p-4 flex flex-col gap-3 shadow-sm hover:shadow-md transition">
      <div className="aspect-square bg-cream rounded-lg flex items-center justify-center text-ink/30 text-sm">
        {product.name}
      </div>
      <div>
        <h3 className="font-display text-lg">{product.name}</h3>
        <p className="text-ink/60 text-sm">{product.description}</p>
      </div>
      <div className="flex items-center justify-between mt-auto">
        <span className="font-semibold text-terracotta-dark">
          ৳{product.price}
        </span>
        <button
          onClick={() => addToCart(product)}
          className="bg-terracotta text-cream px-3 py-1.5 rounded-lg text-sm hover:bg-terracotta-dark transition"
        >
          Add to cart
        </button>
      </div>
    </div>
  )
}
