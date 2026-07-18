import { useEffect, useState } from 'react'
import { getAllProducts } from '../api/productApi'
import ProductCard from '../components/ProductCard'

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getAllProducts()
      .then((res) => setProducts(res.data))
      .catch(() =>
        setError(
          'Could not load products. Is Product-service running on the gateway?'
        )
      )
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <p className="text-center py-16 text-ink/60">Loading products...</p>
  }

  if (error) {
    return <p className="text-center py-16 text-red-600">{error}</p>
  }

  if (products.length === 0) {
    return (
      <p className="text-center py-16 text-ink/60">
        No products yet. Once Product-service has data, it will show up here.
      </p>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl mb-6">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
