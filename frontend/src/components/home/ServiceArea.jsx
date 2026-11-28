import { MapPin, Clock, Check } from 'lucide-react';

const towns = ['Cottonwood', 'Anderson', 'Redding', 'Palo Cedro', 'Shingletown', 'Bella Vista', 'Millville', 'Happy Valley'];

export default function ServiceArea() {
  return (
    <section id="service-area" className="border-y border-stone-200 bg-white py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700">
            <MapPin className="h-4 w-4" /> Mobile Coverage
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-pine-900">
            Proudly Serving Shasta County
          </h2>
          <p className="mt-3 text-stone-600">
            Based in Cottonwood, CA, our mobile clinic travels across rural and residential Shasta County. Grouping farm calls by area helps us keep travel fees fair and predictable.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {towns.map((town) => (
              <div key={town} className="flex items-center gap-2 text-sm font-medium text-stone-700">
                <Check className="h-4 w-4 text-emerald-600" />
                {town}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-pine-100/70 p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-pine-900" />
            <div>
              <h3 className="text-lg font-bold text-pine-900">Scheduling &amp; Response Times</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                Because we are actively treating animals in the field throughout the day, we are often unable to answer live phone calls. Submitting an online request allows Emily and Dr. Hillyard to review your needs and reply between stops.
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-pine-800">
                Mailing Address: PO Box 1645, Cottonwood, CA 96022
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}