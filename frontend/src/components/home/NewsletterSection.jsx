import { useState } from 'react';
import { Mail, CheckCircle2, Sparkles } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-lux p-8 text-white shadow-2xl sm:p-14">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-coral-500/20 blur-3xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/30 bg-gold-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-400">
              <Sparkles className="h-3.5 w-3.5" /> Seasonal Care &amp; Route Updates
            </span>
            <h2 className="font-serif mt-3 text-3xl font-bold sm:text-4xl">
              Join the Country Roads Newsletter
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-200 sm:text-base">
              Get seasonal vaccine reminders for pets and livestock, Shasta County route openings, and new-client waitlist alerts—sent only when it matters.
            </p>
          </div>

          <div className="lg:col-span-5">
            {subscribed ? (
              <div className="glass-dark flex items-center gap-3 rounded-2xl p-5 text-emerald-200">
                <CheckCircle2 className="h-7 w-7 shrink-0 text-gold-400" />
                <div>
                  <p className="font-bold text-white">You&apos;re subscribed!</p>
                  <p className="text-xs text-stone-200">
                    Thank you for joining the Country Roads community.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-dark flex flex-col gap-3 rounded-2xl p-3 sm:flex-row"
              >
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-300" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full rounded-xl bg-white/10 py-3 pr-4 pl-10 text-sm text-white placeholder-stone-300 focus:bg-white/15 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-coral shrink-0 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-md"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}