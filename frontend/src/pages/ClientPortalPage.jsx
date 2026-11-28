import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CheckCircle2 } from 'lucide-react';
import { submitClientRequest, resetRequestState } from '../features/requests/requestsSlice';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function ClientPortalPage() {
  const dispatch = useDispatch();
  const { loading, submitted, error } = useSelector((state) => state.requests);

  const [form, setForm] = useState({
    clientName: '',
    phone: '',
    email: '',
    address: '',
    requestType: 'Farm Call / Appointment',
    animalType: '',
    notes: '',
  });

  useEffect(() => {
    return () => dispatch(resetRequestState());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(submitClientRequest(form));
  };

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Navbar />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-extrabold text-pine-900">Existing Client Request</h1>
          <p className="mt-1 text-sm text-stone-600">
            Request a routine mobile visit or prescription refill. Emily or Dr. Hillyard will follow up to confirm.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-xl bg-emerald-50 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h2 className="mt-2 text-lg font-bold text-emerald-900">Request Received!</h2>
              <p className="mt-1 text-sm text-emerald-800">
                Thank you. We will review your request between farm calls and get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder="Your Full Name *"
                  value={form.clientName}
                  onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                  className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-pine-900 focus:outline-none"
                />
                <input
                  required
                  placeholder="Phone Number *"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-pine-900 focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-pine-900 focus:outline-none"
                />
                <select
                  value={form.requestType}
                  onChange={(e) => setForm({ ...form, requestType: e.target.value })}
                  className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-pine-900 focus:outline-none"
                >
                  <option>Farm Call / Appointment</option>
                  <option>Prescription Refill</option>
                  <option>Mobile X-Ray / Diagnostics</option>
                </select>
              </div>

              <input
                required
                placeholder="Property Address & Gate Code (if applicable) *"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-pine-900 focus:outline-none"
              />

              <input
                required
                placeholder="Animal(s) & Species (e.g., 2 horses, 1 senior dog) *"
                value={form.animalType}
                onChange={(e) => setForm({ ...form, animalType: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-pine-900 focus:outline-none"
              />

              <textarea
                rows={4}
                required
                placeholder="How can we help? (Symptoms, vaccine needs, or medication name) *"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-pine-900 focus:outline-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-pine-900 py-3 text-sm font-bold text-white transition hover:bg-pine-800 disabled:opacity-60"
              >
                {loading ? 'Submitting...' : 'Submit Client Request'}
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}