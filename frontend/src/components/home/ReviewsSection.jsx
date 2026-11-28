import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah M.',
    location: 'Cottonwood, CA',
    animal: 'Senior Golden Retriever & 2 Horses',
    text: 'Dr. Megan and Emily are a blessing to Shasta County. Having our senior dog examined right on our porch with zero car stress—and getting our horses vaccinated the same afternoon—is priceless.',
  },
  {
    name: 'Travis & Jenna R.',
    location: 'Palo Cedro, CA',
    animal: 'Boer Goats & Cattle',
    text: 'Honest, practical, and genuinely kind. Dr. Hillyard’s mobile ultrasound and herd health work saved us hours of hauling. You can tell she grew up in ranch country.',
  },
  {
    name: 'Linda K.',
    location: 'Anderson, CA',
    animal: '3 Barn Cats & Quarter Horse',
    text: 'Fair pricing, zero rush, and incredible compassion. When it was time to say goodbye to our 17-year-old lab at home, Dr. Megan made it peaceful and dignified.',
  },
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-lux">
            Trusted Across Shasta County
          </span>
          <h2 className="font-serif mt-2 text-4xl font-bold text-emerald-950 sm:text-5xl">
            What Local Families Say
          </h2>
        </div>

        <div className="glass-light inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-emerald-950 shadow-sm">
          <div className="flex text-gold-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <span>5.0 Rating from Local Clients</span>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {reviews.map((rev) => (
          <article
            key={rev.name}
            className="glass-light relative flex flex-col justify-between rounded-3xl p-7 shadow-md transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
          >
            <Quote className="absolute top-6 right-6 h-8 w-8 text-teal-lux/15" />

            <div>
              <div className="mb-4 flex gap-1 text-gold-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-stone-700">
                &ldquo;{rev.text}&rdquo;
              </p>
            </div>

            <div className="mt-6 border-t border-stone-200/80 pt-4">
              <p className="font-serif text-base font-bold text-emerald-950">
                {rev.name}
              </p>
              <p className="text-xs font-medium text-teal-lux">
                {rev.location} • {rev.animal}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}