import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowUp } from 'lucide-react';
import { fetchSettings } from '../features/settings/settingsSlice';
import StatusBanner from '../components/layout/StatusBanner';
import Navbar from '../components/layout/Navbar';
import HeroSection from '../components/home/HeroSection';
import ServicesSection from '../components/home/ServicesSection';
import HowWeOperateSection from '../components/home/HowWeOperateSection';
import AboutClinicSection from '../components/home/AboutClinicSection';
import ReviewsSection from '../components/home/ReviewsSection';
import ContactSection from '../components/home/ContactSection';
import FAQSection from '../components/home/FAQSection';
import NewsletterSection from '../components/home/NewsletterSection';
import EmergencyBanner from '../components/home/EmergencyBanner';
import Footer from '../components/layout/Footer';

export default function HomePage() {
  const dispatch = useDispatch();
  const { acceptingNewClients, bannerText } = useSelector((state) => state.settings);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    dispatch(fetchSettings());
  }, [dispatch]);

  useEffect(() => {
    const onScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
      setShowTopBtn(window.scrollY > 500);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-ivory selection:bg-gold-400/40 selection:text-emerald-950">
      {/* Vibrant Luxury Scroll Progress Bar */}
      <div className="fixed top-0 left-0 z-[60] h-1 w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-teal-lux via-gold-400 to-coral-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Subtle Ambient Background Glows for Glassmorphism Depth */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-teal-lux/10 blur-[120px]" />
        <div className="absolute -right-40 top-2/3 h-[500px] w-[500px] rounded-full bg-gold-400/15 blur-[120px]" />
      </div>

      <StatusBanner acceptingNewClients={acceptingNewClients} bannerText={bannerText} />
      <Navbar />

      <main>
        <HeroSection />
        <ServicesSection />
        <HowWeOperateSection />
        <AboutClinicSection />
        <ReviewsSection />
        <ContactSection />
        <FAQSection />
        <NewsletterSection />
        <EmergencyBanner />
      </main>

      <Footer />

      {/* Floating Back-to-Top Button */}
      {showTopBtn && (
        <button
          type="button"
          aria-label="Scroll back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="btn-luxury fixed right-6 bottom-6 z-40 flex h-12 w-12 items-center justify-center rounded-2xl text-gold-400 shadow-2xl"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}