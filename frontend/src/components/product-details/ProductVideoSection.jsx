import { useState } from 'react';
import { Play, X, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ProductVideoSection({ product }) {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="mt-20">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-lux p-6 text-white shadow-2xl sm:p-10 lg:p-12">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Interactive Video Thumbnail / Player */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black/40 shadow-2xl">
              {playing ? (
                <div className="relative aspect-video w-full">
                  <iframe
                    className="h-full w-full"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
                    title={`${product.name} Vet Guide`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  <button
                    type="button"
                    aria-label="Close video"
                    onClick={() => setPlaying(false)}
                    className="absolute top-3 right-3 rounded-full bg-emerald-950/80 p-2 text-white backdrop-blur-sm transition hover:bg-coral-500"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  className="group relative block aspect-video w-full overflow-hidden text-left"
                >
                  <img
                    src={product.image}
                    alt={`Watch how to use ${product.name}`}
                    className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/30 to-transparent" />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gold-400 text-emerald-950 shadow-2xl transition duration-300 group-hover:scale-110">
                      <Play className="ml-1 h-8 w-8 fill-current" />
                    </span>
                  </div>

                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between text-xs font-semibold text-stone-200">
                    <span>Vet Care Walkthrough • 1:45</span>
                    <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
                      Click to Watch
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Right: Informative Vet Guide Highlights */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-gold-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-400">
              <Sparkles className="h-3.5 w-3.5" />
              See It In Action
            </span>
            <h2 className="font-serif mt-3 text-3xl font-bold sm:text-4xl">
              How to Get the Best Results
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-200">
              Watch our quick clinic walkthrough on introducing{' '}
              <strong className="text-white">{product.name}</strong> into your
              daily routine for {product.category.toLowerCase()}.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-stone-100">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>Start with the recommended daily portion with food or water.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>Store in a cool, dry place away from direct barn sunlight.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>Ask Dr. Megan at your next mobile visit for custom dosing.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}