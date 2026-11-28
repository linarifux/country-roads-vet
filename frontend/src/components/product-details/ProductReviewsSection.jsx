import { useState } from 'react';
import { Star, ShieldCheck, CheckCircle2, MessageSquarePlus } from 'lucide-react';

const INITIAL_REVIEWS = [
  {
    id: 1,
    author: 'Rachel T.',
    location: 'Cottonwood, CA',
    rating: 5,
    date: '2 weeks ago',
    text: 'Dr. Megan recommended this during our last farm call and we noticed a real difference within two weeks. Having it delivered right on the mobile van made it effortless.',
  },
  {
    id: 2,
    author: 'Mark & Kelly D.',
    location: 'Palo Cedro, CA',
    rating: 5,
    date: '1 month ago',
    text: 'Clean ingredients and our animals actually love it. Much better quality than what we were ordering online before.',
  },
  {
    id: 3,
    author: 'Hannah B.',
    location: 'Redding, CA',
    rating: 5,
    date: '2 months ago',
    text: 'Super convenient to add to our routine visit. Emily even texted to remind us when it was time to restock.',
  },
];

export default function ProductReviewsSection({ product }) {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({
    author: '',
    location: 'Shasta County, CA',
    rating: 5,
    text: '',
  });

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReview.author.trim() || !newReview.text.trim()) return;

    setReviews((prev) => [
      {
        id: Date.now(),
        ...newReview,
        date: 'Just now',
      },
      ...prev,
    ]);
    setNewReview({ author: '', location: 'Shasta County, CA', rating: 5, text: '' });
    setShowForm(false);
  };

  return (
    <section id="product-reviews" className="mt-20">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-lux">
            Customer Trust &amp; Reviews
          </span>
          <h2 className="font-serif mt-1 text-3xl font-bold text-emerald-950 sm:text-4xl">
            Loved by Shasta County Pet &amp; Ranch Owners
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="btn-luxury inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white"
        >
          <MessageSquarePlus className="h-4 w-4 text-gold-400" />
          {showForm ? 'Cancel' : 'Write a Review'}
        </button>
      </div>

      {/* Interactive Write-a-Review Form */}
      {showForm && (
        <form
          onSubmit={handleAddReview}
          className="glass-light mb-8 rounded-3xl p-6 shadow-lg"
        >
          <h3 className="font-serif text-xl font-bold text-emerald-950">
            Share Your Experience with {product.name}
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <input
              required
              placeholder="Your Name *"
              value={newReview.author}
              onChange={(e) =>
                setNewReview({ ...newReview, author: e.target.value })
              }
              className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-teal-lux focus:outline-none"
            />
            <input
              placeholder="Town (e.g., Cottonwood, CA)"
              value={newReview.location}
              onChange={(e) =>
                setNewReview({ ...newReview, location: e.target.value })
              }
              className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-teal-lux focus:outline-none"
            />
          </div>
          <textarea
            required
            rows={3}
            placeholder="How did your pet or livestock like this product? *"
            value={newReview.text}
            onChange={(e) =>
              setNewReview({ ...newReview, text: e.target.value })
            }
            className="mt-4 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-teal-lux focus:outline-none"
          />
          <button
            type="submit"
            className="btn-coral mt-4 rounded-xl px-6 py-2.5 text-xs font-bold text-white"
          >
            Post Review
          </button>
        </form>
      )}

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Trust Score Summary Card */}
        <div className="glass-light rounded-3xl p-7 shadow-md lg:col-span-4">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-5xl font-bold text-emerald-950">
              {product.rating.toFixed(1)}
            </span>
            <div>
              <div className="flex text-gold-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-xs font-semibold text-stone-500">
                Based on {product.reviewCount + (reviews.length - INITIAL_REVIEWS.length)} local reviews
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 text-xs">
            {[
              { stars: 5, pct: 92 },
              { stars: 4, pct: 8 },
              { stars: 3, pct: 0 },
            ].map((row) => (
              <div key={row.stars} className="flex items-center gap-3">
                <span className="w-10 font-bold text-emerald-950">
                  {row.stars} ★
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-lux to-gold-500"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
                <span className="w-8 text-right font-semibold text-stone-500">
                  {row.pct}%
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-emerald-950/5 p-4 text-xs text-emerald-950">
            <p className="inline-flex items-center gap-1.5 font-bold">
              <ShieldCheck className="h-4 w-4 text-teal-lux" />
              100% Clinic-Verified Quality
            </p>
            <p className="mt-1 text-stone-600">
              Every product is personally vetted by Dr. Megan Hillyard, DVM for safety and efficacy.
            </p>
          </div>
        </div>

        {/* Right: Review Cards */}
        <div className="space-y-4 lg:col-span-8">
          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="glass-light rounded-2xl p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex text-gold-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-lux">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Verified Client
                  </span>
                </div>
                <span className="text-xs text-stone-400">{rev.date}</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-stone-700">
                &ldquo;{rev.text}&rdquo;
              </p>

              <p className="mt-3 text-xs font-bold text-emerald-950">
                {rev.author}{' '}
                <span className="font-medium text-stone-500">
                  • {rev.location}
                </span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}