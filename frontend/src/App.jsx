import { Component, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ClientPortalPage from './pages/ClientPortalPage';
import WaitlistPage from './pages/WaitlistPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import ProtectedRoute from './components/common/ProtectedRoute';
import ProductDetailPage from './pages/ProductDetailPage';

/* Handles smooth scrolling on route & hash changes */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

/* Global Error Boundary so a UI error never white-screens the site */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-4 text-center">
          <h1 className="font-serif text-3xl font-bold text-emerald-950">
            Something went wrong
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            Please refresh the page or return to the homepage.
          </p>
          <button
            type="button"
            onClick={() => window.location.assign('/')}
            className="btn-luxury mt-6 rounded-xl px-6 py-3 text-sm font-bold text-white"
          >
            Back to Home
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

/* Clean 404 Fallback */
function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-4 text-center">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-coral-500">
        404 Error
      </span>
      <h1 className="font-serif mt-2 text-4xl font-bold text-emerald-950">
        Looks like this country road doesn&apos;t exist.
      </h1>
      <Link
        to="/"
        className="btn-luxury mt-6 rounded-xl px-6 py-3 text-sm font-bold text-white"
      >
        Return Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/shop/:id" element={<ProductDetailPage />} />
          <Route path="/client-portal" element={<ClientPortalPage />} />
          <Route path="/waitlist" element={<WaitlistPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}