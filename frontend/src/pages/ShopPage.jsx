import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  X,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { addToCart, updateQty, removeFromCart, clearCart } from '../features/cart/cartSlice';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const PRODUCTS = [
  {
    id: 'joint-chews',
    name: 'Vet-Grade Mobility & Joint Chews',
    category: 'Dogs',
    price: 38.0,
    tag: 'Dr. Megan Pick',
    desc: 'Glucosamine, chondroitin & green-lipped mussel support for active and senior dogs.',
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'calming-collar',
    name: 'Feline Calming Pheromone Drops',
    category: 'Cats',
    price: 26.5,
    tag: 'Stress-Free',
    desc: 'Gentle vet-formulated calming blend ideal for multi-cat homes and checkups.',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'equine-electrolyte',
    name: 'Shasta Ranch Equine Electrolytes',
    category: 'Equine',
    price: 44.0,
    tag: 'Summer Essential',
    desc: 'Balanced mineral & hydration formula for trail, ranch, and performance horses.',
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hoof-balm',
    name: 'Herbal Equine Hoof & Coat Balm',
    category: 'Equine',
    price: 32.0,
    tag: 'Bestseller',
    desc: 'Deep-conditioning beeswax and tea tree balm to protect hooves in dry California summers.',
    image: 'https://images.unsplash.com/photo-1534773728080-33d31da27ae5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'goat-mineral',
    name: 'Boer Goat & Small Ruminant Mineral Mix',
    category: 'Livestock',
    price: 29.0,
    tag: 'Ranch Approved',
    desc: 'Targeted copper, selenium, and vitamin E blend formulated for Northern California soils.',
    image: 'https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'dental-kit',
    name: 'Enzymatic Pet Dental Care Kit',
    category: 'Dogs',
    price: 24.0,
    tag: 'Clinic Favorite',
    desc: 'Poultry-flavored enzymatic toothpaste with dual-angle brush for between-cleaning care.',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
  },
];

const CATEGORIES = ['All', 'Dogs', 'Cats', 'Equine', 'Livestock'];

export default function ShopPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [category, setCategory] = useState('All');
  const [cartOpen, setCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filtered =
    category === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const totalCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  const handleCheckout = () => {
    setOrderPlaced(true);
    dispatch(clearCart());
  };

  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <Navbar />

      {/* Shop Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-lux px-4 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/30 bg-gold-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-400">
              <Sparkles className="h-3.5 w-3.5" /> Vet-Curated Apothecary
            </span>
            <h1 className="font-serif mt-3 text-4xl font-bold sm:text-5xl">
              Country Roads Clinic Shop
            </h1>
            <p className="mt-2 max-w-xl text-sm text-stone-200 sm:text-base">
              Vet-approved supplements, grooming essentials, and ranch supplies—available for delivery on your next mobile visit or local pickup.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setOrderPlaced(false);
              setCartOpen(true);
            }}
            className="btn-coral inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg"
          >
            <ShoppingBag className="h-4 w-4" />
            View Cart ({totalCount}) • ${subtotal.toFixed(2)}
          </button>
        </div>
      </section>

      {/* Category Filters & Product Grid */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2">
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="glass-light group flex flex-col overflow-hidden rounded-3xl shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="glass-dark absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold text-gold-400">
                  {product.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-lux">
                    {product.category}
                  </span>
                  <h2 className="font-serif mt-1 text-xl font-bold text-emerald-950">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm text-stone-600">{product.desc}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-stone-200/80 pt-4">
                  <span className="text-xl font-extrabold text-emerald-950">
                    ${product.price.toFixed(2)}
                  </span>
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
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Slide-Over Glass Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-emerald-950/50 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col bg-ivory p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <h2 className="font-serif text-2xl font-bold text-emerald-950">
                Your Cart
              </h2>
              <button
                type="button"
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
                    Emily will confirm your items and coordinate delivery with your next farm call or pickup.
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
                        className="h-16 w-16 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-bold text-emerald-950">{item.name}</p>
                        <p className="text-xs font-semibold text-teal-lux">
                          ${(item.price * item.qty).toFixed(2)}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => dispatch(updateQty({ id: item.id, delta: -1 }))}
                            className="rounded-lg border border-stone-300 p-1 hover:bg-stone-100"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-bold">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => dispatch(updateQty({ id: item.id, delta: 1 }))}
                            className="rounded-lg border border-stone-300 p-1 hover:bg-stone-100"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="text-stone-400 hover:text-red-600"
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