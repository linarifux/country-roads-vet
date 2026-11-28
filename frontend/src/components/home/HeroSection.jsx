import { Link } from 'react-router-dom';
import {
  CalendarPlus,
  ClipboardList,
  MapPin,
  Clock,
  Sparkles,
  Phone,
  Heart,
  ArrowRight,
} from 'lucide-react';

const HERO_VET_IMAGE =
  'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1920&q=85';
const FALLBACK_PET_IMAGE =
  'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1920&q=85';

const PATIENT_AVATARS = [
  { src: '/images/patient-puppy.avif', alt: 'Labrador puppy patient' },
  { src: '/images/patient-cat.avif', alt: 'Feline patient' },
  { src: '/images/patient-horse.avif', alt: 'Equine patient' },
  { src: '/images/patient-goat.avif', alt: 'Boer goat patient' },
];

const SPECIES_TAGS = ['Dogs & Cats', 'Horses', 'Goats & Livestock'];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative -mt-20 flex min-h-[88svh] items-center overflow-hidden pt-24 pb-10 sm:min-h-[92vh] sm:pt-28 sm:pb-16"
    >
      {/* Full-Bleed Background Pet Vet Image */}
      <img
        src={HERO_VET_IMAGE}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = FALLBACK_PET_IMAGE;
        }}
        alt="Veterinarian gently examining a dog"
        className="absolute inset-0 h-full w-full object-cover object-[65%_center] sm:object-center"
      />

      {/* Responsive Contrast Scrim (Vertical on Mobile, Horizontal on Desktop) */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/85 via-emerald-950/70 to-emerald-950/90 lg:bg-gradient-to-r lg:from-emerald-950/90 lg:via-emerald-950/65 lg:to-emerald-950/25" />

      <div className="relative mx-auto grid w-full max-w-7xl items-end gap-5 px-4 sm:gap-8 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Main Glassmorphic Hero Card */}
        <div className="glass-dark rounded-3xl p-5 text-white shadow-2xl sm:p-9 lg:col-span-7 lg:p-11">
          {/* Top Luxury Pill */}
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-gold-400/10 px-3 py-1 text-[10px] font-bold tracking-wider text-gold-400 uppercase sm:mb-5 sm:gap-2 sm:px-4 sm:py-1.5 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>No Better Way For Your Animals&apos; Health</span>
          </div>

          {/* Responsive Serif Headline */}
          <h1 className="font-serif text-[2rem] leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Welcome to{' '}
            <span className="italic text-gold-400">Country Roads</span>
          </h1>

          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-stone-200 sm:mt-5 sm:text-base lg:text-lg">
            Calm, hospital-grade veterinary care right at your door. Serving{' '}
            <span className="font-semibold text-white">
              Cottonwood, Anderson, Redding, Palo Cedro
            </span>
            , and outlying Shasta County.
          </p>

          {/* Pet-Friendly Species Chips */}
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
            {SPECIES_TAGS.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-stone-100 backdrop-blur-sm"
              >
                <Heart className="h-3 w-3 fill-coral-500 text-coral-500" />
                {tag}
              </span>
            ))}
          </div>

          {/* Thumb-Friendly CTA Stack */}
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-3.5">
            <Link
              to="/client-portal"
              className="btn-coral inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-xs font-bold tracking-wide text-white uppercase shadow-lg transition active:scale-[0.98] sm:w-auto sm:px-7 sm:py-4 sm:text-sm"
            >
              <CalendarPlus className="h-4 w-4 shrink-0" />
              Book an Appointment
            </Link>

            <Link
              to="/waitlist"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/20 active:scale-[0.98] sm:w-auto sm:py-4 sm:text-sm"
            >
              <ClipboardList className="h-4 w-4 shrink-0 text-gold-400" />
              New Client Priority List
            </Link>

            {/* Mobile-Only One-Tap Call Action */}
            <a
              href="tel:5303560031"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold-400/30 bg-emerald-950/60 px-5 py-3 text-xs font-bold text-gold-400 backdrop-blur-md transition hover:bg-emerald-950/80 active:scale-[0.98] sm:hidden"
            >
              <Phone className="h-3.5 w-3.5 text-coral-500" />
              Tap to Call: 530-356-0031
            </a>
          </div>
        </div>

        {/* Floating Quick-Info Glass Card (Compact & Balanced on Mobile) */}
        <div className="glass-dark rounded-3xl p-4 text-white shadow-2xl sm:p-6 lg:col-span-5">
          {/* Real Patients Trust Strip */}
          <div className="mb-3.5 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5 sm:mb-4">
            <div className="flex -space-x-2.5">
              {PATIENT_AVATARS.map((pet) => (
                <img
                  key={pet.src}
                  src={pet.src}
                  alt={pet.alt}
                  className="h-8 w-8 rounded-full border-2 border-emerald-950 object-cover sm:h-9 sm:w-9"
                />
              ))}
            </div>
            <div className="min-w-0 flex-1 text-right">
              <p className="text-xs font-bold text-white">
                Zero Waiting-Room Stress
              </p>
              <p className="truncate text-[11px] text-stone-300">
                Trusted across Shasta County
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-2xl bg-white/5 p-3.5 sm:p-4">
              <Clock className="mb-1.5 h-4 w-4 text-gold-400 sm:mb-2 sm:h-5 sm:w-5" />
              <p className="text-[10px] font-semibold uppercase tracking-wider text-stone-300 sm:text-xs">
                Clinic Hours
              </p>
              <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                Mon – Thu
              </p>
              <p className="text-[11px] text-stone-300 sm:text-xs">
                8:00 AM – 5:00 PM
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 p-3.5 sm:p-4">
              <MapPin className="mb-1.5 h-4 w-4 text-gold-400 sm:mb-2 sm:h-5 sm:w-5" />
              <p className="text-[10px] font-semibold uppercase tracking-wider text-stone-300 sm:text-xs">
                Service Area
              </p>
              <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                Shasta County
              </p>
              <p className="text-[11px] text-stone-300 sm:text-xs">
                100% Mobile Unit
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 text-xs text-stone-200 sm:mt-4 sm:px-4">
            <span className="font-medium">Led by Dr. Megan C. Hillyard, DVM</span>
            <a
              href="#about"
              className="inline-flex items-center gap-1 font-bold text-gold-400 hover:underline"
            >
              Meet the Team
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}