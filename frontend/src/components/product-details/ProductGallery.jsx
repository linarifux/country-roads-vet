import { useState, useEffect } from 'react';
import { Sparkles, Stethoscope } from 'lucide-react';

export default function ProductGallery({ product }) {
  const galleryImages = [
    product.image,
    '/images/van-exterior.avif',
    '/images/team-inside-van.avif',
  ];

  const [activeImg, setActiveImg] = useState(galleryImages[0]);

  useEffect(() => {
    setActiveImg(product.image);
  }, [product.id, product.image]);

  return (
    <div className="space-y-5">
      {/* Main Image Frame */}
      <div className="glass-light relative overflow-hidden rounded-3xl p-3 shadow-2xl">
        <div className="relative overflow-hidden rounded-2xl">
          <img
            src={activeImg}
            alt={product.name}
            className="h-[380px] w-full object-cover transition duration-500 sm:h-[460px]"
          />
          <span className="glass-dark absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-gold-400">
            <Sparkles className="h-3.5 w-3.5" />
            {product.tag}
          </span>
        </div>

        {/* Interactive Thumbnail Strip */}
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {galleryImages.map((img, idx) => (
            <button
              key={img + idx}
              type="button"
              onClick={() => setActiveImg(img)}
              className={`h-20 overflow-hidden rounded-xl border-2 transition ${
                activeImg === img
                  ? 'border-teal-lux shadow-md'
                  : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`${product.name} preview ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Dr. Megan's Clinical Note */}
      <div className="rounded-3xl bg-gradient-to-br from-emerald-950 to-emerald-900 p-6 text-white shadow-xl">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-400">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Dr. Megan&apos;s Clinical Note
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-200">
              &ldquo;{product.vetNote}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}