import { MapPin, Mail, Phone, Clock } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="glass-light overflow-hidden rounded-3xl shadow-xl">
        <div className="grid lg:grid-cols-12">
          {/* Cat Lounging on the Country Roads Truck Hood */}
          <div className="relative min-h-[300px] lg:col-span-4">
            <img
              src="/images/truck-kitty.avif"
              alt="Cat relaxing on the hood of the Country Roads Mobile Vet truck"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Info & Hours */}
          <div className="grid gap-8 p-8 sm:grid-cols-2 sm:p-12 lg:col-span-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-lux">
                Get In Touch
              </span>
              <h2 className="font-serif mt-2 text-3xl font-bold text-emerald-950">
                Contact Us
              </h2>

              <ul className="mt-6 space-y-4 text-sm text-stone-700">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <span>
                    <strong className="block text-emerald-950">Dr. Megan Hillyard</strong>
                    P.O. Box 1645, Cottonwood, CA 96022
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-gold-600" />
                  <a
                    href="mailto:mobilevet@countryroads.vet"
                    className="transition hover:text-emerald-950 hover:underline"
                  >
                    mobilevet@countryroads.vet
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-coral-500" />
                  <a
                    href="tel:5303560031"
                    className="font-bold text-emerald-950 transition hover:text-teal-lux hover:underline"
                  >
                    530-356-0031
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-emerald-950 to-emerald-900 p-6 text-white shadow-lg">
              <div className="flex items-center gap-2 text-gold-400">
                <Clock className="h-5 w-5" />
                <h3 className="font-serif text-xl font-bold">Opening Hours</h3>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div className="border-b border-white/10 pb-3">
                  <p className="font-semibold text-gold-400">Monday – Thursday</p>
                  <p className="mt-0.5 text-stone-200">8:00 AM – 5:00 PM</p>
                </div>
                <div>
                  <p className="font-semibold text-stone-400">Saturday &amp; Sunday</p>
                  <p className="mt-0.5 text-stone-300">Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}