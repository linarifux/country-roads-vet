import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CalendarCheck,
  ShoppingBag,
  ShieldCheck,
  Heart,
} from 'lucide-react';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();

    if (sectionId === 'home') {
      if (location.pathname !== '/' || location.hash) {
        navigate('/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-emerald-950 to-[#031611] text-stone-300">
      {/* Top Gold Hairline Accent */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />

      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-teal-lux/10 blur-[110px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-gold-400/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Mission */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              onClick={(e) => handleNavClick(e, 'home')}
              className="group inline-flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-900 to-teal-lux text-gold-400 shadow-lg ring-1 ring-white/15 transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
                <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7">
                  <circle cx="13" cy="14" r="2.8" fill="currentColor" />
                  <circle cx="20" cy="10.5" r="3" fill="currentColor" />
                  <circle cx="27" cy="14" r="2.8" fill="currentColor" />
                  <path
                    d="M20 17C14.8 17 11 20.8 11 25.2C11 28.5 13.8 30.5 17 30.5H23C26.2 30.5 29 28.5 29 25.2C29 20.8 25.2 17 20 17Z"
                    fill="currentColor"
                  />
                  <path
                    d="M19.2 30.5C19.5 27.2 21.8 25.5 20.2 22.2"
                    stroke="#041f18"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="leading-tight">
                <span className="font-serif block text-xl font-bold tracking-tight text-white">
                  Country Roads
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold-400">
                  Mobile Veterinary Service
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-300">
              No better way for your animals&apos; health. Hospital-grade mobile
              care for pets, horses, and livestock across Cottonwood, Anderson,
              Redding, Palo Cedro, and outlying Shasta County.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/client-portal"
                className="btn-coral inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-md"
              >
                <CalendarCheck className="h-4 w-4" />
                Book a Visit
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition hover:border-gold-400/40 hover:bg-white/10"
              >
                <ShoppingBag className="h-4 w-4 text-gold-400" />
                Clinic Shop
              </Link>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Our Services', id: 'services' },
                { label: 'How We Operate', id: 'how-we-operate' },
                { label: 'About Our Clinic', id: 'about' },
                { label: 'Client Reviews', id: 'reviews' },
                { label: 'Clinic FAQs', id: 'faq' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={item.id === 'home' ? '/' : `/#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className="text-stone-300 transition hover:text-gold-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Client Hub */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
              Client Hub
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/client-portal"
                  className="text-stone-300 transition hover:text-gold-400"
                >
                  Existing Client Portal
                </Link>
              </li>
              <li>
                <Link
                  to="/waitlist"
                  className="text-stone-300 transition hover:text-gold-400"
                >
                  New Client Priority List
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  className="text-stone-300 transition hover:text-gold-400"
                >
                  Vet-Curated Clinic Shop
                </Link>
              </li>
              <li>
                <a
                  href="/#emergency"
                  onClick={(e) => handleNavClick(e, 'emergency')}
                  className="font-semibold text-coral-500 transition hover:text-coral-400"
                >
                  24/7 Emergency Info
                </a>
              </li>
              <li className="pt-2">
                <Link
                  to="/admin/login"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-400 transition hover:text-white"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-teal-lux" />
                  Staff Portal Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours Glass Card */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                Contact &amp; Hours
              </h3>

              <ul className="mt-4 space-y-3 text-xs text-stone-200">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>
                    Dr. Megan C. Hillyard, DVM
                    <br />
                    P.O. Box 1645, Cottonwood, CA 96022
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-coral-500" />
                  <a
                    href="tel:5303560031"
                    className="font-bold text-white transition hover:text-gold-400"
                  >
                    530-356-0031
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                  <a
                    href="mailto:mobilevet@countryroads.vet"
                    className="truncate transition hover:text-gold-400"
                  >
                    mobilevet@countryroads.vet
                  </a>
                </li>
              </ul>

              <div className="mt-4 border-t border-white/10 pt-3.5 text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-gold-400">
                  <Clock className="h-3.5 w-3.5" />
                  Monday – Thursday
                </div>
                <p className="mt-0.5 text-stone-200">8:00 AM – 5:00 PM</p>
                <p className="mt-1 text-[11px] text-stone-400">
                  Closed Saturday &amp; Sunday
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-stone-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Country Roads Mobile Veterinary
            Service, A Professional Corporation. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 text-stone-400">
            Caring for Shasta County with
            <Heart className="h-3.5 w-3.5 fill-coral-500 text-coral-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}