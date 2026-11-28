import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import {
  Star,
  Plus,
  Minus,
  ShoppingBag,
  CheckCircle2,
  Truck,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { addToCart } from '../../features/cart/cartSlice';

export default function ProductPurchasePanel({ product }) {
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);
  const [fulfillment, setFulfillment] = useState('mobile');
  const [activeTab, setActiveTab] = useState('benefits');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setQty(1);
    setActiveTab('benefits');
    setAddedFeedback(false);
  }, [product.id]);

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, qty }));
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2200);
  };

  return (
    <div className="glass-light rounded-3xl p-6 shadow-2xl sm:p-9">
      {/* Category & Rating */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-teal-lux/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-lux">
          {product.category}
        </span>

        <a
          href="#product-reviews"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-950 transition hover:text-teal-lux"
        >
          <Star className="h-4 w-4 fill-gold-500 text-gold-500" />
          <span>{product.rating.toFixed(1)}</span>
          <span className="font-medium text-stone-500">
            ({product.reviewCount} local reviews)
          </span>
        </a>
      </div>

      <h1 className="font-serif mt-3 text-3xl font-bold text-emerald-950 sm:text-4xl">
        {product.name}
      </h1>
      <p className="mt-1.5 text-xs font-semibold text-stone-500">
        {product.size}
      </p>

      {/* Price & Stock */}
      <div className="mt-5 flex items-baseline gap-3">
        <span className="text-3xl font-extrabold text-emerald-950">
          ${product.price.toFixed(2)}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-lux">
          <CheckCircle2 className="h-3.5 w-3.5" />
          In Stock &amp; Ready
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
        {product.longDesc}
      </p>

      {/* Interactive Fulfillment Selector */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setFulfillment('mobile')}
          className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-left text-xs transition ${
            fulfillment === 'mobile'
              ? 'border-emerald-950 bg-emerald-950 text-white shadow-md'
              : 'border-stone-200 bg-white/80 text-emerald-950 hover:border-teal-lux/50'
          }`}
        >
          <Truck
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              fulfillment === 'mobile' ? 'text-gold-400' : 'text-teal-lux'
            }`}
          />
          <span>
            <strong className="block">Next Mobile Visit</strong>
            <span
              className={
                fulfillment === 'mobile' ? 'text-stone-300' : 'text-stone-500'
              }
            >
              Delivered by our van
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setFulfillment('pickup')}
          className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-left text-xs transition ${
            fulfillment === 'pickup'
              ? 'border-emerald-950 bg-emerald-950 text-white shadow-md'
              : 'border-stone-200 bg-white/80 text-emerald-950 hover:border-teal-lux/50'
          }`}
        >
          <MapPin
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              fulfillment === 'pickup' ? 'text-gold-400' : 'text-coral-500'
            }`}
          />
          <span>
            <strong className="block">Cottonwood Pickup</strong>
            <span
              className={
                fulfillment === 'pickup' ? 'text-stone-300' : 'text-stone-500'
              }
            >
              Local arrangement
            </span>
          </span>
        </button>
      </div>

      {/* Quantity & Add to Cart */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="inline-flex items-center justify-between rounded-xl border border-stone-300 bg-white px-2 py-1.5 sm:w-36">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="rounded-lg p-2 text-emerald-950 transition hover:bg-stone-100"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="text-sm font-extrabold text-emerald-950">{qty}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQty((q) => q + 1)}
            className="rounded-lg p-2 text-emerald-950 transition hover:bg-stone-100"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="btn-coral inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg"
        >
          {addedFeedback ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Added to Cart!
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" />
              Add to Cart • ${(product.price * qty).toFixed(2)}
            </>
          )}
        </button>
      </div>

      {/* Trust Strip */}
      <div className="mt-5 flex flex-wrap items-center gap-4 border-y border-stone-200/80 py-4 text-xs font-semibold text-stone-600">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-gold-600" />
          Vet-Approved Formula
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4 text-teal-lux" />
          No Prescription Required
        </span>
      </div>

      {/* Interactive Info Tabs */}
      <div className="mt-6">
        <div className="flex flex-wrap gap-2 border-b border-stone-200/80 pb-3">
          {[
            { id: 'benefits', label: 'Key Benefits' },
            { id: 'ingredients', label: 'Ingredients' },
            { id: 'usage', label: 'Dosage & Use' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                activeTab === tab.id
                  ? 'bg-emerald-950 text-gold-400 shadow-xs'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-emerald-950'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-4 text-sm leading-relaxed text-stone-600">
          {activeTab === 'benefits' && (
            <ul className="space-y-2.5">
              {product.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-lux" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {activeTab === 'ingredients' && <p>{product.ingredients}</p>}
          {activeTab === 'usage' && <p>{product.usage}</p>}
        </div>
      </div>
    </div>
  );
}