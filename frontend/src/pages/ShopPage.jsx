import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  X,
  CheckCircle2,
  Sparkles,
  Search,
  Star,
  ArrowUpRight,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import {
  addToCart,
  updateQty,
  removeFromCart,
  clearCart,
} from '../features/cart/cartSlice';
import StatusBanner from '../components/layout/StatusBanner';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const CATEGORIES = ['All', 'Dogs', 'Cats', 'Equine', 'Livestock'];

export default function ShopPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart?.items || []);
  const { acceptingNewClients, bannerText } = useSelector(
    (state) => state.settings
  );

  const [category, setCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Close cart drawer with Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filtered = PRODUCTS.filter((p) => {
    const matchesCategory = category === 'All' || p.category === category;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const totalCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  const handleCheckout = () => {
    setOrderPlaced(true);
    dispatch(clearCart());
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-ivory selection:bg-gold-400/40 selection:text-emerald-950">
      {/* Ambient Luxury Glows */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-1/4 h-[460px] w-[460px] rounded-full bg-teal-lux/12 blur-[120px]" />
        <div className="absolute -right-32 bottom-1/4 h-[460px] w-[460px] rounded-full bg-gold-400/15 blur-[120px]" />
      </div>

      <StatusBanner
        acceptingNewClients={acceptingNewClients}
        bannerText={bannerText}
      />
      <Navbar />

      {/* Shop Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-lux px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-gold-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-400">
              <Sparkles className="h-3.5 w-3.5" /> Vet-Curated Apothecary
            </span>
            <h1 className="font-serif mt-3 text-4xl font-bold sm:text-5xl">
              Country Roads Clinic Shop
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-200 sm:text-base">
              Vet-approved supplements, grooming essentials, and ranch
              supplies—available for delivery on your next mobile visit or local
              pickup.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setOrderPlaced(false);
              setCartOpen(true);
            }}
            className="btn-coral inline-flex shrink-0 items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg"
          >
            <ShoppingBag className="h-4 w-4" />
            View Cart ({totalCount}) • ${subtotal.toFixed(2)}
          </button>
        </div>
      </section>

      {/* Filters, Search & Product Grid */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                  category === cat
                    ? 'bg-emerald-950 text-gold-400 shadow-md'
                    : 'glass-light text-stone-700 hover:bg-white hover:text-emerald-950'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search supplements, equine..."
              className="glass-light w-full rounded-full py-2.5 pr-4 pl-10 text-sm text-emerald-950 placeholder-stone-400 shadow-xs focus:border-teal-lux focus:ring-2 focus:ring-teal-lux/20 focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-light rounded-3xl p-12 text-center shadow-sm">
            <p className="font-serif text-xl font-bold text-emerald-950">
              No products match your search.
            </p>
            <p className="mt-1 text-sm text-stone-600">
              Try clearing your filter or searching for another species.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setSearchQuery('');
              }}
              className="btn-luxury mt-5 rounded-xl px-5 py-2.5 text-xs font-bold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <article
                key={product.id}
                className="glass-light group flex flex-col overflow-hidden rounded-3xl shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Clickable Image -> Product Detail Page */}
                <Link
                  to={`/shop/${product.id}`}
                  className="relative block h-56 overflow-hidden"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="glass-dark absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold text-gold-400">
                    {product.tag}
                  </span>
                  <span className="glass-dark absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 transition duration-200 group-hover:opacity-100">
                    View Details
                    <ArrowUpRight className="h-3 w-3 text-gold-400" />
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-teal-lux">
                        {product.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-950">
                        <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
                        {product.rating.toFixed(1)}
                      </span>
                    </div>

                    <Link to={`/shop/${product.id}`} className="mt-1 block">
                      <h2 className="font-serif text-xl font-bold text-emerald-950 transition group-hover:text-teal-lux">
                        {product.name}
                      </h2>
                    </Link>

                    <p className="mt-1 text-[11px] font-semibold text-stone-400">
                      {product.size}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {product.desc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-stone-200/80 pt-4">
                    <span className="text-xl font-extrabold text-emerald-950">
                      ${product.price.toFixed(2)}
                    </span>

                    <div className="flex items-center gap-2">
                      <Link
                        to={`/shop/${product.id}`}
                        className="rounded-xl border border-emerald-950/15 bg-white px-3 py-2.5 text-xs font-bold text-emerald-950 transition hover:border-teal-lux/50 hover:text-teal-lux"
                      >
                        Details
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          dispatch(addToCart(product));
                          setOrderPlaced(false);
                          setCartOpen(true);
                        }}
                        className="btn-luxury inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white"
                      >
                        <Plus className="h-4 w-4 text-gold-400" />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Slide-Over Glass Cart Drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-[70] flex justify-end bg-emerald-950/55 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-ivory p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <h2 className="font-serif text-2xl font-bold text-emerald-950">
                Your Cart
              </h2>
              <button
                type="button"
                aria-label="Close cart"
                onClick={() => setCartOpen(false)}
                className="rounded-xl p-2 text-stone-600 hover:bg-stone-200/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
              {orderPlaced ? (
                <div className="rounded-2xl bg-emerald-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-teal-lux" />
                  <h3 className="font-serif mt-3 text-xl font-bold text-emerald-950">
                    Order Request Submitted!
                  </h3>
                  <p className="mt-2 text-sm text-stone-600">
                    Emily will confirm your items and coordinate delivery with
                    your next farm call or pickup.
                  </p>
                </div>
              ) : cartItems.length === 0 ? (
                <p className="py-12 text-center text-sm text-stone-500">
                  Your cart is currently empty.
                </p>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/shop/${item.id}`}
                          onClick={() => setCartOpen(false)}
                          className="block truncate text-sm font-bold text-emerald-950 hover:text-teal-lux"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs font-semibold text-teal-lux">
                          ${(item.price * item.qty).toFixed(2)}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(updateQty({ id: item.id, delta: -1 }))
                            }
                            className="rounded-lg border border-stone-300 p-1 hover:bg-stone-100"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-bold">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(updateQty({ id: item.id, delta: 1 }))
                            }
                            className="rounded-lg border border-stone-300 p-1 hover:bg-stone-100"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="p-1.5 text-stone-400 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && !orderPlaced && (
              <div className="border-t border-stone-200 pt-4">
                <div className="mb-4 flex items-center justify-between text-base font-bold text-emerald-950">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="btn-coral w-full rounded-xl py-3.5 text-sm font-bold text-white shadow-lg"
                >
                  Request Order for Next Visit
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}