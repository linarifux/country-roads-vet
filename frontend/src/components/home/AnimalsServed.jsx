import { HeartHandshake, Sparkles } from 'lucide-react';

const animals = [
  { name: 'Cattle & Herd Health', desc: 'Preg checks, vaccinations, deworming, and routine herd management.' },
  { name: 'Horses & Equine', desc: 'Wellness exams, Coggins testing, dental floats, and mobile digital X-rays.' },
  { name: 'Goats & Sheep', desc: 'Small ruminant exams, parasite control, and preventative farm care.' },
  { name: 'Swine & Poultry', desc: 'Backyard flock and pig health consultations right on your property.' },
  { name: 'Dogs & Cats', desc: 'Calm, in-home exams, vaccinations, and compassionate senior pet care.' },
  { name: 'Mobile Diagnostics', desc: 'On-site digital radiography and lab work without hauling your animals.' },
];

export default function AnimalsServed() {
  return (
    <section id="animals" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700">
          <HeartHandshake className="h-4 w-4" /> Mixed-Animal Practice
        </span>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-pine-900">
          Animals We Care For
        </h2>
        <p className="mt-3 text-stone-600">
          From ranch livestock to family pets, Dr. Megan Hillyard brings practical, affordable veterinary care directly to your doorstep.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {animals.map((item) => (
          <div
            key={item.name}
            className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:border-pine-700/40 hover:shadow-md"
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-pine-100 text-pine-900">
              <Sparkles className="h-5 w-5 text-amber-600" />
            </div>
            <h3 className="text-lg font-bold text-pine-900">{item.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}