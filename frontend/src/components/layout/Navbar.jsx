import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  CalendarCheck,
  Sparkles,
  ClipboardList,
  HelpCircle,
  AlertTriangle,
  ShoppingBag,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import { updateQty, removeFromCart, clearCart } from '../../features/cart/cartSlice';

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services' },
  { label: 'About Clinic', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart?.items || []);
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  // Auto-close mobile drawer when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll awareness + active section detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      if (location.pathname === '/') {
        const scrollPos = window.scrollY + 150;
        for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
          const el = document.getElementById(NAV_ITEMS[i].id);
          if (el && el.offsetTop <= scrollPos) {
            setActiveSection(NAV_ITEMS[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Close dropdown/drawers on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setMobileOpen(false);
        setCartOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Always navigates to "/" and smoothly scrolls to the very top
  const handleHomeClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    setMoreOpen(false);
    setActiveSection('home');

    if (location.pathname !== '/' || location.hash) {
      navigate('/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Works seamlessly from both "/" and subpages like "/shop" or "/client-portal"
  const handleSectionClick = (e, sectionId) => {
    if (sectionId === 'home') {
      handleHomeClick(e);
      return;
    }

    e.preventDefault();
    setMobileOpen(false);
    setMoreOpen(false);

    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openCartDrawer = () => {
    setMobileOpen(false);
    setMoreOpen(false);
    setOrderPlaced(false);
    setCartOpen(true);
  };

  const handleCheckout = () => {
    setOrderPlaced(true);
    dispatch(clearCart());
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'px-2 pt-2 sm:px-4' : 'px-3 pt-3 sm:px-6'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-3.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'glass-nav-scrolled py-2 shadow-xl shadow-emerald-950/10'
              : 'glass-nav py-3 shadow-lg shadow-emerald-950/5'
          }`}
        >
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={handleHomeClick}
            className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
          >
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-lux text-gold-400 shadow-md transition-all duration-300 group-hover:rotate-[-6deg] group-hover:scale-105 sm:h-11 sm:w-11">
              <svg viewBox="0 0 40 40" fill="none" className="h-6 w-6 sm:h-7 sm:w-7">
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
              <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral-500" />
              </span>
            </div>

            <div className="leading-tight whitespace-nowrap">
              <span className="font-serif block text-base font-bold tracking-tight text-emerald-950 transition group-hover:text-teal-lux sm:text-lg">
                Country Roads
              </span>
              <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-gold-600 sm:text-[10px]">
                Mobile Veterinary
              </span>
            </div>
          </Link>

          {/* Desktop Pill Menu */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-0.5 rounded-full bg-emerald-950/[0.04] p-1 lg:flex xl:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === '/' && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.id === 'home' ? '/' : `/#${item.id}`}
                  onClick={(e) => handleSectionClick(e, item.id)}
                  className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 xl:px-4 ${
                    isActive
                      ? 'bg-emerald-950 text-gold-400 shadow-sm'
                      : 'text-stone-700 hover:bg-white hover:text-emerald-950'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {/* Shop Link */}
            <Link
              to="/shop"
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 xl:px-4 ${
                location.pathname === '/shop'
                  ? 'bg-emerald-950 text-gold-400 shadow-sm'
                  : 'text-stone-700 hover:bg-white hover:text-emerald-950'
              }`}
            >
              <ShoppingBag className="h-4 w-4 shrink-0 text-coral-500" />
              <span>Shop</span>
            </Link>

            {/* Glass "More" Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                onClick={() => setMoreOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-all xl:px-4 ${
                  moreOpen
                    ? 'bg-white text-emerald-950 shadow-sm'
                    : 'text-stone-700 hover:bg-white hover:text-emerald-950'
                }`}
              >
                <span>More</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    moreOpen ? 'rotate-180 text-teal-lux' : ''
                  }`}
                />
              </button>

              {moreOpen && (
                <div
                  role="menu"
                  className="glass-nav-scrolled absolute right-0 top-full mt-3 w-60 rounded-2xl p-2 shadow-2xl"
                >
                  <Link
                    to="/client-portal"
                    role="menuitem"
                    onClick={() => setMoreOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-emerald-950 transition hover:bg-teal-lux/10"
                  >
                    <Sparkles className="h-4 w-4 shrink-0 text-gold-600" />
                    Existing Client Portal
                  </Link>
                  <Link
                    to="/waitlist"
                    role="menuitem"
                    onClick={() => setMoreOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-emerald-950 transition hover:bg-teal-lux/10"
                  >
                    <ClipboardList className="h-4 w-4 shrink-0 text-teal-lux" />
                    New Client Waitlist
                  </Link>
                  <a
                    href="/#faq"
                    role="menuitem"
                    onClick={(e) => handleSectionClick(e, 'faq')}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-emerald-950 transition hover:bg-teal-lux/10"
                  >
                    <HelpCircle className="h-4 w-4 shrink-0 text-emerald-800" />
                    Clinic FAQs
                  </a>
                  <hr className="my-1.5 border-stone-200/80" />
                  <a
                    href="/#emergency"
                    role="menuitem"
                    onClick={(e) => handleSectionClick(e, 'emergency')}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50"
                  >
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    24/7 Emergency Info
                  </a>
                </div>
              )}
            </div>
          </nav>

          {/* Desktop Right Action Buttons (Phone + Cart + Book Visit) */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <a
              href="tel:5303560031"
              aria-label="Call 530-356-0031"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-emerald-950/10 bg-white/70 px-3 py-2 text-sm font-bold text-emerald-950 transition hover:border-teal-lux/40 hover:bg-white xl:px-3.5"
            >
              <Phone className="h-4 w-4 shrink-0 text-coral-500" />
              <span className="hidden xl:inline">530-356-0031</span>
            </a>

            {/* Cart Button */}
            <button
              type="button"
              onClick={openCartDrawer}
              aria-label={`Open cart with ${cartCount} items`}
              className="relative inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-emerald-950/10 bg-white/70 px-3 py-2 text-sm font-bold text-emerald-950 transition hover:border-teal-lux/40 hover:bg-white"
            >
              <ShoppingCart className="h-4 w-4 shrink-0 text-teal-lux" />
              <span className="hidden xl:inline">Cart</span>
              {cartCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-coral-500 px-1.5 text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <Link
              to="/client-portal"
              className="btn-luxury inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-md xl:px-5"
            >
              <CalendarCheck className="h-4 w-4 shrink-0 text-gold-400" />
              <span>Book Visit</span>
            </Link>
          </div>

          {/* Mobile & Tablet Quick Controls */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <a
              href="tel:5303560031"
              aria-label="Call Country Roads Mobile Vet"
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-emerald-950/10 bg-white/80 text-coral-500 transition hover:bg-white sm:inline-flex"
            >
              <Phone className="h-4 w-4" />
            </a>

            {/* Mobile Cart Button (Opens Drawer Directly) */}
            <button
              type="button"
              onClick={openCartDrawer}
              aria-label={`Open cart with ${cartCount} items`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-950/10 bg-white/80 text-emerald-950 transition hover:bg-white"
            >
              <ShoppingCart className="h-4 w-4 text-teal-lux" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-coral-500 px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-950/5 text-emerald-950 transition hover:bg-emerald-950/10"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Glass Drawer */}
        {mobileOpen && (
          <div className="glass-nav-scrolled mx-auto mt-2 max-h-[calc(100vh-5.5rem)] max-w-7xl overflow-y-auto rounded-2xl p-4 shadow-2xl lg:hidden">
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === '/' && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.id === 'home' ? '/' : `/#${item.id}`}
                    onClick={(e) => handleSectionClick(e, item.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                      isActive
                        ? 'bg-emerald-950 text-gold-400'
                        : 'text-emerald-950 hover:bg-teal-lux/10'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <Link
                to="/shop"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                  location.pathname === '/shop'
                    ? 'bg-emerald-950 text-gold-400'
                    : 'text-emerald-950 hover:bg-teal-lux/10'
                }`}
              >
                <ShoppingBag className="h-4 w-4 text-coral-500" />
                Clinic Shop
              </Link>

              <button
                type="button"
                onClick={openCartDrawer}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-bold text-emerald-950 transition hover:bg-teal-lux/10"
              >
                <span className="inline-flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4 text-teal-lux" />
                  Your Cart
                </span>
                <span className="rounded-full bg-coral-500/15 px-2.5 py-0.5 text-xs font-bold text-coral-600">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </span>
              </button>

              <a
                href="/#faq"
                onClick={(e) => handleSectionClick(e, 'faq')}
                className="rounded-xl px-3.5 py-2.5 text-sm font-bold text-emerald-950 transition hover:bg-teal-lux/10"
              >
                Clinic FAQs
              </a>
              <a
                href="/#emergency"
                onClick={(e) => handleSectionClick(e, 'emergency')}
                className="rounded-xl px-3.5 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50"
              >
                24/7 Emergency Info
              </a>

              <hr className="my-2 border-stone-200" />

              <a
                href="tel:5303560031"
                className="flex items-center justify-center gap-2 rounded-xl border border-emerald-950/15 bg-white py-2.5 text-sm font-bold text-emerald-950"
              >
                <Phone className="h-4 w-4 text-coral-500" />
                Call 530-356-0031
              </a>

              <Link
                to="/client-portal"
                onClick={() => setMobileOpen(false)}
                className="btn-coral rounded-xl py-3 text-center text-sm font-bold text-white shadow-md"
              >
                Book an Appointment
              </Link>
              <Link
                to="/waitlist"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-emerald-950/15 bg-white py-3 text-center text-sm font-bold text-emerald-950"
              >
                Join New Client Waitlist
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Global Slide-Over Cart Drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-[70] flex justify-end bg-emerald-950/55 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-ivory p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="h-5 w-5 text-teal-lux" />
                <h2 className="font-serif text-2xl font-bold text-emerald-950">
                  Your Cart
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close cart"
                onClick={() => setCartOpen(false)}
                className="rounded-xl p-2 text-stone-600 transition hover:bg-stone-200/70"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
              {orderPlaced ? (
                <div className="rounded-2xl bg-emerald-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-teal-lux" />
                  <h3 className="font-serif mt-3 text-xl font-bold text-emerald-950">
                    Order Request Submitted!
                  </h3>
                  <p className="mt-2 text-sm text-stone-600">
                    Emily will confirm your items and coordinate delivery with your next mobile visit or local pickup.
                  </p>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-950/5 text-teal-lux">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-stone-600">
                    Your cart is currently empty.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setCartOpen(false)}
                    className="btn-luxury mt-5 rounded-xl px-5 py-2.5 text-xs font-bold text-white"
                  >
                    Browse Clinic Shop
                  </Link>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3.5 rounded-2xl border border-stone-200 bg-white p-3 shadow-xs"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-emerald-950">
                          {item.name}
                        </p>
                        <p className="text-xs font-semibold text-teal-lux">
                          ${(item.price * item.qty).toFixed(2)}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => dispatch(updateQty({ id: item.id, delta: -1 }))}
                            className="rounded-lg border border-stone-300 p-1 hover:bg-stone-100"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-bold">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => dispatch(updateQty({ id: item.id, delta: 1 }))}
                            className="rounded-lg border border-stone-300 p-1 hover:bg-stone-100"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="p-1.5 text-stone-400 transition hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && !orderPlaced && (
              <div className="border-t border-stone-200 pt-4">
                <div className="mb-4 flex items-center justify-between text-base font-bold text-emerald-950">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="btn-coral w-full rounded-xl py-3.5 text-sm font-bold text-white shadow-lg"
                >
                  Request Order for Next Visit
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}