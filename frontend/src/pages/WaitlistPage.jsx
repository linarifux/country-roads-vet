import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Sparkles,
  MapPin,
  Heart,
  Clock,
  ArrowRight,
  RotateCcw,
  Truck,
  Phone,
} from 'lucide-react';
import {
  submitWaitlist,
  resetWaitlistState,
} from '../features/waitlist/waitlistSlice';
import StatusBanner from '../components/layout/StatusBanner';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const SHASTA_TOWNS = [
  'Cottonwood',
  'Anderson',
  'Redding',
  'Palo Cedro',
  'Shingletown',
  'Bella Vista',
  'Happy Valley',
];

const SPECIES_PRESETS = [
  'Dog',
  'Cat',
  'Horse / Equine',
  'Goat / Sheep',
  'Cattle',
  'Swine / Poultry',
];

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  city: '',
  animalTypes: '',
};

export default function WaitlistPage() {
  const dispatch = useDispatch();
  const { loading, submitted, error } = useSelector((state) => state.waitlist);
  const { acceptingNewClients, bannerText } = useSelector(
    (state) => state.settings
  );

  const [form, setForm] = useState(INITIAL_FORM);
  const [selectedSpecies, setSelectedSpecies] = useState([]);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    return () => dispatch(resetWaitlistState());
  }, [dispatch]);

  const toggleSpecies = (species) => {
    setSelectedSpecies((prev) => {
      const next = prev.includes(species)
        ? prev.filter((item) => item !== species)
        : [...prev, species];

      setForm((curr) => ({
        ...curr,
        animalTypes: next.join(', '),
      }));
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    if (!form.fullName.trim() || !form.phone.trim() || !form.city.trim()) {
      setValidationError(
        'Please enter your full name, phone number, and town/area.'
      );
      return;
    }

    if (!form.animalTypes.trim()) {
      setValidationError(
        'Please select or enter the animal(s) you would like care for.'
      );
      return;
    }

    dispatch(submitWaitlist(form));
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSelectedSpecies([]);
    setValidationError('');
    dispatch(resetWaitlistState());
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-ivory selection:bg-gold-400/40 selection:text-emerald-950">
      {/* Ambient Luxury Glows */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-1/4 h-[460px] w-[460px] rounded-full bg-teal-lux/12 blur-[120px]" />
        <div className="absolute -right-32 bottom-1/4 h-[460px] w-[460px] rounded-full bg-gold-400/15 blur-[120px]" />
      </div>

      <StatusBanner
        acceptingNewClients={acceptingNewClients}
        bannerText={bannerText}
      />
      <Navbar />

      {/* Luxury Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-lux px-4 pt-14 pb-24 text-white sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl" />
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-gold-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-400">
            <Sparkles className="h-3.5 w-3.5" />
            New Client Priority List
          </span>
          <h1 className="font-serif mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Join Our Shasta County Route
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-200 sm:text-base">
            We love welcoming new pets, horses, and livestock into the Country
            Roads family. Share your details below so we can match you with our
            next available route opening in your neighborhood.
          </p>
        </div>
      </section>

      {/* Main Split Content */}
      <main className="mx-auto -mt-14 w-full max-w-7xl flex-1 px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Mobile Clinic Showcase + Welcoming Info */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="/images/van-exterior.avif"
                alt="Country Roads Mobile Veterinary Service van with golden retriever"
                className="h-80 w-full object-cover object-center"
              />
              <div className="glass-dark absolute right-4 bottom-4 left-4 rounded-2xl p-4 text-white">
                <p className="font-serif text-lg font-bold text-gold-400">
                  Mobile Care Built Around Your Area
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-200">
                  Grouping visits by town helps us keep travel fees fair while
                  giving every animal unhurried, one-on-one attention.
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-emerald-950 to-emerald-900 p-6 text-white shadow-xl">
              <h2 className="font-serif text-xl font-bold text-gold-400">
                Why Join the Priority List?
              </h2>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-stone-200 sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>
                    <strong className="text-white">First Notice:</strong> When
                    we add stops in Cottonwood, Anderson, Redding, or Palo
                    Cedro, we reach out to our priority list first.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Heart className="mt-0.5 h-4 w-4 shrink-0 text-coral-500" />
                  <span>
                    <strong className="text-white">Mixed-Animal Care:</strong>{' '}
                    Dogs, cats, horses, goats, cattle, and backyard flocks—all
                    cared for by Dr. Megan Hillyard, DVM.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>
                    <strong className="text-white">Already a client?</strong>{' '}
                    Head straight to our{' '}
                    <Link
                      to="/client-portal"
                      className="font-bold text-gold-400 hover:underline"
                    >
                      Existing Client Portal
                    </Link>
                    .
                  </span>
                </li>
              </ul>
            </div>
          </aside>

          {/* Right Column: Glassmorphic Priority Waitlist Form */}
          <section className="glass-light rounded-3xl p-6 shadow-2xl sm:p-10 lg:col-span-7">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-lux/15 text-teal-lux">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h2 className="font-serif mt-4 text-3xl font-bold text-emerald-950">
                  You&apos;re on Our Priority List!
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-600">
                  Thank you,{' '}
                  <strong className="text-emerald-950">{form.fullName}</strong>.
                  Emily and Dr. Megan have your details for{' '}
                  <strong className="text-emerald-950">{form.city}</strong> and
                  will reach out as soon as a route spot opens up.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-luxury inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white"
                  >
                    <RotateCcw className="h-4 w-4 text-gold-400" />
                    Add Another Entry
                  </button>
                  <Link
                    to="/shop"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-950/15 bg-white px-6 py-3 text-sm font-bold text-emerald-950 transition hover:bg-stone-50"
                  >
                    Explore Clinic Shop
                    <ArrowRight className="h-4 w-4 text-coral-500" />
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="border-b border-stone-200/80 pb-4">
                  <h2 className="font-serif text-2xl font-bold text-emerald-950 sm:text-3xl">
                    Reserve Your Spot on Our Route
                  </h2>
                  <p className="mt-1 text-sm text-stone-600">
                    Takes less than a minute—no obligation, just priority notice.
                  </p>
                </div>

                {(error || validationError) && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                  >
                    {validationError || error}
                  </div>
                )}

                {/* Contact Info */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-stone-700">
                      Full Name *
                    </label>
                    <input
                      required
                      placeholder="Jane Doe"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      className="w-full rounded-xl border border-stone-300/90 bg-white/90 px-4 py-3 text-sm text-emerald-950 placeholder-stone-400 focus:border-teal-lux focus:ring-2 focus:ring-teal-lux/20 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-stone-700">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="(530) 555-0199"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-stone-300/90 bg-white/90 px-4 py-3 text-sm text-emerald-950 placeholder-stone-400 focus:border-teal-lux focus:ring-2 focus:ring-teal-lux/20 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-stone-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-stone-300/90 bg-white/90 px-4 py-3 text-sm text-emerald-950 placeholder-stone-400 focus:border-teal-lux focus:ring-2 focus:ring-teal-lux/20 focus:outline-none"
                  />
                </div>

                {/* Town / Area Quick Chips */}
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-emerald-950">
                    Your Town / Area *
                  </label>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {SHASTA_TOWNS.map((town) => {
                      const active = form.city === town;
                      return (
                        <button
                          key={town}
                          type="button"
                          onClick={() => setForm({ ...form, city: town })}
                          className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                            active
                              ? 'bg-emerald-950 text-gold-400 shadow-sm'
                              : 'border border-stone-200 bg-white text-stone-700 hover:border-teal-lux/50'
                          }`}
                        >
                          <MapPin className="h-3 w-3" />
                          {town}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    required
                    placeholder="Or type your town / outlying Shasta County area *"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full rounded-xl border border-stone-300/90 bg-white/90 px-4 py-3 text-sm text-emerald-950 placeholder-stone-400 focus:border-teal-lux focus:ring-2 focus:ring-teal-lux/20 focus:outline-none"
                  />
                </div>

                {/* Animal Species Quick Chips */}
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-emerald-950">
                    Animals You Have *
                  </label>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {SPECIES_PRESETS.map((species) => {
                      const active = selectedSpecies.includes(species);
                      return (
                        <button
                          key={species}
                          type="button"
                          onClick={() => toggleSpecies(species)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                            active
                              ? 'bg-teal-lux text-white shadow-sm'
                              : 'border border-stone-200 bg-white text-stone-700 hover:border-teal-lux/50'
                          }`}
                        >
                          {active ? `✓ ${species}` : `+ ${species}`}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    required
                    placeholder="e.g., 2 horses, 1 senior dog, 4 Boer goats *"
                    value={form.animalTypes}
                    onChange={(e) =>
                      setForm({ ...form, animalTypes: e.target.value })
                    }
                    className="w-full rounded-xl border border-stone-300/90 bg-white/90 px-4 py-3 text-sm text-emerald-950 placeholder-stone-400 focus:border-teal-lux focus:ring-2 focus:ring-teal-lux/20 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                  <a
                    href="tel:5303560031"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 transition hover:text-emerald-950"
                  >
                    <Phone className="h-3.5 w-3.5 text-coral-500" />
                    Questions? Call 530-356-0031
                  </a>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-coral inline-flex w-full items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-sm font-bold text-white shadow-lg disabled:opacity-60 sm:w-auto"
                  >
                    {loading ? 'Saving...' : 'Join Priority List'}
                    {!loading && <ArrowRight className="h-4 w-4" />}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}