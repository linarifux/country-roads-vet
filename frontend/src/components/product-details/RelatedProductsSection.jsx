import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

export default function RelatedProductsSection({ products }) {
  return (
    <section className="mt-20">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-lux">
            More Clinic Favorites
          </span>
          <h2 className="font-serif mt-1 text-3xl font-bold text-emerald-950">
            You May Also Like
          </h2>
        </div>
        <Link
          to="/shop"
          className="text-xs font-bold text-teal-lux hover:text-emerald-950 hover:underline"
        >
          View All →
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((item) => (
          <Link
            key={item.id}
            to={`/shop/${item.id}`}
            className="glass-light group overflow-hidden rounded-3xl shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="h-48 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-lux">
                  {item.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-950">
                  <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
                  {item.rating.toFixed(1)}
                </span>
              </div>
              <h3 className="font-serif mt-1 text-lg font-bold text-emerald-950 group-hover:text-teal-lux">
                {item.name}
              </h3>
              <p className="mt-2 text-base font-extrabold text-emerald-950">
                ${item.price.toFixed(2)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}