import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowLeft, Package } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import StatusBanner from '../components/layout/StatusBanner';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ProductGallery from '../components/product-details/ProductGallery';
import ProductPurchasePanel from '../components/product-details/ProductPurchasePanel';
import ProductVideoSection from '../components/product-details/ProductVideoSection';
import ProductReviewsSection from '../components/product-details/ProductReviewsSection';
import ProductFAQSection from '../components/product-details/ProductFAQSection';
import RelatedProductsSection from '../components/product-details/RelatedProductsSection';
import NewsletterSection from '../components/home/NewsletterSection';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { acceptingNewClients, bannerText } = useSelector(
    (state) => state.settings
  );

  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col bg-ivory">
        <StatusBanner
          acceptingNewClients={acceptingNewClients}
          bannerText={bannerText}
        />
        <Navbar />
        <main className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
          <Package className="h-12 w-12 text-teal-lux" />
          <h1 className="font-serif mt-4 text-3xl font-bold text-emerald-950">
            Product Not Found
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            This item may have been moved or is no longer in our clinic shop.
          </p>
          <Link
            to="/shop"
            className="btn-luxury mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white"
          >
            <ArrowLeft className="h-4 w-4 text-gold-400" />
            Back to Clinic Shop
          </Link>
        </main>
        <NewsletterSection />
        <Footer />
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => (a.category === product.category ? -1 : 1))
    .slice(0, 3);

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

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-10 pb-20 sm:px-6 lg:px-8">
        {/* Breadcrumb & Back Link */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-semibold text-stone-500"
          >
            <Link to="/" className="transition hover:text-emerald-950">
              Home
            </Link>
            <span>/</span>
            <Link to="/shop" className="transition hover:text-emerald-950">
              Clinic Shop
            </Link>
            <span>/</span>
            <span className="text-emerald-950">{product.name}</span>
          </nav>

          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-lux transition hover:text-emerald-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Products
          </button>
        </div>

        {/* Top Split: Gallery + Purchase Panel */}
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProductGallery product={product} />
          </div>
          <div className="lg:col-span-6">
            <ProductPurchasePanel product={product} />
          </div>
        </div>

        <ProductVideoSection product={product} />
        <ProductReviewsSection product={product} />
        <ProductFAQSection product={product} />
        <RelatedProductsSection products={relatedProducts} />
      </main>

      <NewsletterSection />
      <Footer />
    </div>
  );
}