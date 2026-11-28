import { Link } from 'react-router-dom';
import { CalendarPlus, ClipboardList, MapPin, Clock, Sparkles } from 'lucide-react';

const HERO_VET_IMAGE =
  'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1920&q=85';
const FALLBACK_PET_IMAGE =
  'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1920&q=85';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative -mt-20 flex min-h-[92vh] items-center overflow-hidden pt-28 pb-16"
    >
      {/* Full-Bleed Background Pet Vet Image */}
      <img
        src={HERO_VET_IMAGE}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = FALLBACK_PET_IMAGE;
        }}
        alt="Veterinarian gently examining a dog"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/65 to-emerald-950/25" />

      <div className="relative mx-auto grid w-full max-w-7xl items-end gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Main Glassmorphic Hero Card */}
        <div className="glass-dark rounded-3xl p-8 text-white shadow-2xl sm:p-11 lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-gold-400 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            No Better Way For Your Animals&apos; Health
          </div>

          <h1 className="font-serif text-4xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Welcome to{' '}
            <span className="italic text-gold-400">Country Roads</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-200 sm:text-lg">
            Quality veterinary care at your door. We serve{' '}
            <span className="font-semibold text-white">
              Cottonwood, Anderson, Redding, Palo Cedro
            </span>
            , and other outlying areas across Shasta County.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
            <Link
              to="/client-portal"
              className="btn-coral inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-4 text-sm font-bold tracking-wide text-white uppercase shadow-lg"
            >
              <CalendarPlus className="h-4 w-4" />
              Book an Appointment
            </Link>

            <Link
              to="/waitlist"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <ClipboardList className="h-4 w-4 text-gold-400" />
              New Client Waitlist
            </Link>
          </div>
        </div>

        {/* Floating Quick-Info Glass Pill (Right Side) */}
        <div className="glass-dark rounded-3xl p-6 text-white shadow-2xl lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/5 p-4">
              <Clock className="mb-2 h-5 w-5 text-gold-400" />
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-300">
                Clinic Hours
              </p>
              <p className="mt-1 text-sm font-bold text-white">Mon – Thu</p>
              <p className="text-xs text-stone-300">8:00 AM – 5:00 PM</p>
            </div>

            <div className="rounded-2xl bg-white/5 p-4">
              <MapPin className="mb-2 h-5 w-5 text-gold-400" />
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-300">
                Service Area
              </p>
              <p className="mt-1 text-sm font-bold text-white">Shasta County</p>
              <p className="text-xs text-stone-300">100% Mobile Unit</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-stone-200">
            <span>Led by Dr. Megan C. Hillyard, DVM</span>
            <a href="#about" className="font-semibold text-gold-400 hover:underline">
              Meet the Team →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}