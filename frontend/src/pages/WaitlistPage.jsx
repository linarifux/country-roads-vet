import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CheckCircle2 } from 'lucide-react';
import { submitWaitlist, resetWaitlistState } from '../features/waitlist/waitlistSlice';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function WaitlistPage() {
  const dispatch = useDispatch();
  const { loading, submitted, error } = useSelector((state) => state.waitlist);

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    animalTypes: '',
  });

  useEffect(() => {
    return () => dispatch(resetWaitlistState());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(submitWaitlist(form));
  };

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Navbar />
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-12">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-extrabold text-pine-900">New Client Waitlist</h1>
          <p className="mt-1 text-sm text-stone-600">
            Leave your details below and we will reach out as soon as space opens up on our Shasta County route.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-xl bg-emerald-50 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h2 className="mt-2 text-lg font-bold text-emerald-900">You&apos;re on the Waitlist!</h2>
              <p className="mt-1 text-sm text-emerald-800">
                Thank you for your patience. We will contact you when we can welcome new clients.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

              <input
                required
                placeholder="Full Name *"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-pine-900 focus:outline-none"
              />
              <input
                required
                placeholder="Phone Number *"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-pine-900 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-pine-900 focus:outline-none"
              />
              <input
                required
                placeholder="Town / Area (e.g., Cottonwood, Anderson) *"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-pine-900 focus:outline-none"
              />
              <input
                required
                placeholder="Animals you have (e.g., goats, horses, dogs) *"
                value={form.animalTypes}
                onChange={(e) => setForm({ ...form, animalTypes: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-pine-900 focus:outline-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-pine-900 transition hover:bg-amber-400 disabled:opacity-60"
              >
                {loading ? 'Saving...' : 'Join Waitlist'}
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}