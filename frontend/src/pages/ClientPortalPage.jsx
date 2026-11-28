import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Sparkles,
  CalendarCheck,
  Pill,
  Stethoscope,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  ArrowRight,
  RotateCcw,
  Heart,
} from 'lucide-react';
import {
  submitClientRequest,
  resetRequestState,
} from '../features/requests/requestsSlice';
import StatusBanner from '../components/layout/StatusBanner';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const REQUEST_TYPES = [
  {
    value: 'Farm Call / Appointment',
    label: 'Mobile Visit',
    sub: 'Wellness, vaccines & exams',
    icon: CalendarCheck,
  },
  {
    value: 'Prescription Refill',
    label: 'Rx Refill',
    sub: 'Medications & preventatives',
    icon: Pill,
  },
  {
    value: 'Mobile X-Ray / Diagnostics',
    label: 'Diagnostics',
    sub: 'X-ray, ultrasound & lab work',
    icon: Stethoscope,
  },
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
  clientName: '',
  phone: '',
  email: '',
  address: '',
  requestType: 'Farm Call / Appointment',
  animalType: '',
  preferredWindow: 'Morning (8 AM – 12 PM)',
  notes: '',
};

export default function ClientPortalPage() {
  const dispatch = useDispatch();
  const { loading, submitted, error } = useSelector((state) => state.requests);
  const { acceptingNewClients, bannerText } = useSelector(
    (state) => state.settings
  );

  const [form, setForm] = useState(INITIAL_FORM);
  const [selectedSpecies, setSelectedSpecies] = useState([]);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    return () => dispatch(resetRequestState());
  }, [dispatch]);

  const toggleSpecies = (species) => {
    setSelectedSpecies((prev) => {
      const next = prev.includes(species)
        ? prev.filter((item) => item !== species)
        : [...prev, species];

      setForm((curr) => ({
        ...curr,
        animalType: next.join(', '),
      }));
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    if (!form.clientName.trim() || !form.phone.trim() || !form.address.trim()) {
      setValidationError('Please fill in your name, phone number, and property address.');
      return;
    }

    if (!form.animalType.trim()) {
      setValidationError('Please select or enter the animal(s) we will be caring for.');
      return;
    }

    const payload = {
      ...form,
      notes: `[Preferred Time: ${form.preferredWindow}]\n${form.notes.trim()}`,
    };

    dispatch(submitClientRequest(payload));
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSelectedSpecies([]);
    setValidationError('');
    dispatch(resetRequestState());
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

      {/* Luxury Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-lux px-4 pt-14 pb-24 text-white sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl" />
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-gold-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-400">
            <Sparkles className="h-3.5 w-3.5" />
            Shasta County Client Care Hub
          </span>
          <h1 className="font-serif mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Request a Mobile Visit or Refill
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-200 sm:text-base">
            Skip the phone tag while we&apos;re out on the road. Share your pet or
            livestock details below and Dr. Megan or Emily will follow up to
            confirm your visit right at your door.
          </p>
        </div>
      </section>

      {/* Main Split Content */}
      <main className="mx-auto -mt-14 w-full max-w-7xl flex-1 px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Visual Trust Panel + Real Photos */}
          <aside className="space-y-6 lg:col-span-5">
            {/* Team & Mobile Van Card */}
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="/images/van-team-steps.avif"
                alt="Dr. Megan Hillyard and Emily Watson on the steps of the Country Roads mobile vet van"
                className="h-80 w-full object-cover object-center"
              />
              <div className="glass-dark absolute right-4 bottom-4 left-4 rounded-2xl p-4 text-white">
                <p className="font-serif text-lg font-bold text-gold-400">
                  Calm Care, Right in Your Driveway
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-200">
                  No stressful car rides or crowded waiting rooms—our mobile
                  unit comes straight to your home, barn, or pasture.
                </p>
              </div>
            </div>

            {/* Mini Pet Gallery Strip */}
            <div className="glass-light rounded-3xl p-5 shadow-md">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-lux">
                  <Heart className="h-3.5 w-3.5 text-coral-500" />
                  All Species Welcome
                </span>
                <span className="text-[11px] font-semibold text-stone-500">
                  Shasta County Patients
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2.5">
                {[
                  { src: '/images/patient-puppy.avif', alt: 'Labrador puppy' },
                  { src: '/images/patient-cat.avif', alt: 'Fluffy cat' },
                  { src: '/images/patient-horse.avif', alt: 'Braided horse' },
                  { src: '/images/patient-goat.avif', alt: 'Boer goat' },
                ].map((pet) => (
                  <div
                    key={pet.src}
                    className="h-20 overflow-hidden rounded-2xl border border-white shadow-xs"
                  >
                    <img
                      src={pet.src}
                      alt={pet.alt}
                      className="h-full w-full object-cover transition duration-300 hover:scale-110"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Clinic Details */}
            <div className="rounded-3xl bg-gradient-to-br from-emerald-950 to-emerald-900 p-6 text-white shadow-xl">
              <h2 className="font-serif text-xl font-bold text-gold-400">
                What Happens Next?
              </h2>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-stone-200 sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>
                    <strong className="text-white">Mon – Thu (8 AM – 5 PM):</strong>{' '}
                    Emily reviews online requests between stops and replies to
                    confirm your appointment window.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>
                    <strong className="text-white">Route Grouping:</strong>{' '}
                    Serving Cottonwood, Anderson, Redding, Palo Cedro &amp;
                    surrounding areas.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>
                    <strong className="text-white">Need to call?</strong> Reach
                    us at{' '}
                    <a
                      href="tel:5303560031"
                      className="font-bold text-gold-400 hover:underline"
                    >
                      530-356-0031
                    </a>
                    .
                  </span>
                </li>
              </ul>
            </div>
          </aside>

          {/* Right Column: Interactive Glassmorphic Request Form */}
          <section className="glass-light rounded-3xl p-6 shadow-2xl sm:p-10 lg:col-span-7">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-lux/15 text-teal-lux">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h2 className="font-serif mt-4 text-3xl font-bold text-emerald-950">
                  Request Received!
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-600">
                  Thank you, <strong className="text-emerald-950">{form.clientName}</strong>.
                  Dr. Megan and Emily will review your request between farm calls
                  and reach out to confirm your time.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-luxury inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white"
                  >
                    <RotateCcw className="h-4 w-4 text-gold-400" />
                    Submit Another Request
                  </button>
                  <Link
                    to="/shop"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-950/15 bg-white px-6 py-3 text-sm font-bold text-emerald-950 transition hover:bg-stone-50"
                  >
                    Browse Clinic Shop
                    <ArrowRight className="h-4 w-4 text-coral-500" />
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="border-b border-stone-200/80 pb-4">
                  <h2 className="font-serif text-2xl font-bold text-emerald-950 sm:text-3xl">
                    Tell Us About Your Visit
                  </h2>
                  <p className="mt-1 text-sm text-stone-600">
                    Choose your service type and share a few details below.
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

                {/* Step 1: Interactive Request Type Cards */}
                <div>
                  <label className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-emerald-950">
                    1. How Can We Help? *
                  </label>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {REQUEST_TYPES.map((type) => {
                      const Icon = type.icon;
                      const active = form.requestType === type.value;
                      return (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() =>
                            setForm({ ...form, requestType: type.value })
                          }
                          className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? 'border-emerald-950 bg-emerald-950 text-white shadow-lg'
                              : 'border-stone-200 bg-white/80 text-emerald-950 hover:border-teal-lux/50 hover:bg-white'
                          }`}
                        >
                          <Icon
                            className={`h-5 w-5 ${
                              active ? 'text-gold-400' : 'text-teal-lux'
                            }`}
                          />
                          <span className="mt-2.5 text-sm font-bold">
                            {type.label}
                          </span>
                          <span
                            className={`mt-0.5 text-[11px] ${
                              active ? 'text-stone-300' : 'text-stone-500'
                            }`}
                          >
                            {type.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Quick Species Selector Chips */}
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-emerald-950">
                    2. Who Are We Caring For? *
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
                    placeholder="Animal(s), names & count (e.g., Bella — senior Golden Retriever, 2 Quarter Horses) *"
                    value={form.animalType}
                    onChange={(e) =>
                      setForm({ ...form, animalType: e.target.value })
                    }
                    className="w-full rounded-xl border border-stone-300/90 bg-white/90 px-4 py-3 text-sm text-emerald-950 placeholder-stone-400 focus:border-teal-lux focus:ring-2 focus:ring-teal-lux/20 focus:outline-none"
                  />
                </div>

                {/* Step 3: Contact & Property Details */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-stone-700">
                      Your Full Name *
                    </label>
                    <input
                      required
                      placeholder="Jane Doe"
                      value={form.clientName}
                      onChange={(e) =>
                        setForm({ ...form, clientName: e.target.value })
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

                <div className="grid gap-4 sm:grid-cols-2">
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
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-stone-700">
                      Preferred Time Window
                    </label>
                    <select
                      value={form.preferredWindow}
                      onChange={(e) =>
                        setForm({ ...form, preferredWindow: e.target.value })
                      }
                      className="w-full rounded-xl border border-stone-300/90 bg-white/90 px-4 py-3 text-sm text-emerald-950 focus:border-teal-lux focus:ring-2 focus:ring-teal-lux/20 focus:outline-none"
                    >
                      <option>Morning (8 AM – 12 PM)</option>
                      <option>Afternoon (12 PM – 5 PM)</option>
                      <option>Flexible (Anytime Mon – Thu)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-stone-700">
                    Property Address &amp; Gate Code (if applicable) *
                  </label>
                  <input
                    required
                    placeholder="Street address, Cottonwood / Redding, CA + gate code or parking notes"
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                    className="w-full rounded-xl border border-stone-300/90 bg-white/90 px-4 py-3 text-sm text-emerald-950 placeholder-stone-400 focus:border-teal-lux focus:ring-2 focus:ring-teal-lux/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-stone-700">
                    Visit Notes, Symptoms, or Medication Name *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us what your pet or livestock needs (annual vaccines, Coggins, dental, refill name, etc.)"
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    className="w-full rounded-xl border border-stone-300/90 bg-white/90 px-4 py-3 text-sm text-emerald-950 placeholder-stone-400 focus:border-teal-lux focus:ring-2 focus:ring-teal-lux/20 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                  <p className="inline-flex items-center gap-1.5 text-xs text-stone-500">
                    <Phone className="h-3.5 w-3.5 text-coral-500" />
                    For urgent emergencies, please call immediately.
                  </p>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-coral inline-flex w-full items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-sm font-bold text-white shadow-lg disabled:opacity-60 sm:w-auto"
                  >
                    {loading ? 'Submitting Request...' : 'Submit Visit Request'}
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