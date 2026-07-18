import { Link } from 'react-router-dom'

const stalls = [
  {
    to: '/products',
    title: 'The Stalls',
    description: 'Fresh listings from local sellers, browsed like rows at the haat.',
    rotate: '-rotate-2',
  },
  {
    to: '/cart',
    title: 'Your Basket',
    description: "What you've picked up so far, ready when you are.",
    rotate: 'rotate-1',
  },
  {
    to: '/notifications',
    title: 'Town Crier',
    description: 'Word on your orders, the moment something moves.',
    rotate: '-rotate-1',
  },
]

export default function Home() {
  return (
    <div>
      {/* Awning stripe band — the signature motif, like canvas over a market stall */}
      <div
        className="h-4 w-full"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #C1572B 0 24px, #E8A33D 24px 48px)',
        }}
        aria-hidden="true"
      />

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 pt-16 pb-20 text-center">
        <span className="inline-block text-xs uppercase tracking-[0.2em] text-terracotta-dark font-semibold mb-4 border border-terracotta-dark/30 rounded-full px-3 py-1">
          Rooted locally, open online
        </span>
        <h1 className="text-5xl sm:text-6xl leading-[1.1] mb-5">
          The haat,
          <br className="hidden sm:block" /> now in your pocket
        </h1>
        <p className="text-ink/60 max-w-md mx-auto mb-9 text-lg">
          Same sellers, same goods, same trust — just no need to walk to the
          square.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            to="/products"
            className="bg-terracotta text-cream px-6 py-3 rounded-lg font-medium hover:bg-terracotta-dark transition"
          >
            Browse the stalls
          </Link>
          <Link
            to="/register"
            className="px-6 py-3 rounded-lg font-medium border border-ink/20 hover:bg-ink/5 transition"
          >
            Become a seller
          </Link>
        </div>
      </section>

      {/* Signature element: signboards hanging from a line, like at a real haat */}
      <section className="max-w-5xl mx-auto px-4 pb-20">
        <div
          className="border-t border-dashed border-ink/25"
          aria-hidden="true"
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 -mt-px">
          {stalls.map((stall) => (
            <Link
              key={stall.to}
              to={stall.to}
              className={`group block ${stall.rotate} hover:rotate-0 transition-transform duration-200`}
            >
              <div className="w-0.5 h-8 bg-ink/25 mx-auto" aria-hidden="true" />
              <div className="bg-white border border-ink/10 rounded-xl shadow-sm group-hover:shadow-md transition px-5 py-6 text-left">
                <h3 className="text-xl mb-1">{stall.title}</h3>
                <p className="text-sm text-ink/60">{stall.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}