import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-pine-900 text-stone-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm sm:flex-row sm:px-6 lg:px-8">
        <div>
          <p className="font-semibold text-white">
            Country Roads Mobile Veterinary Service, A Professional Corporation
          </p>
          <p className="text-xs text-stone-400">
            Cottonwood &amp; Shasta County, CA • (530) 356-0031 • mobilevet@countryroads.vet
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs">
          <Link to="/client-portal" className="hover:text-amber-300">Existing Clients</Link>
          <Link to="/waitlist" className="hover:text-amber-300">Waitlist</Link>
          <Link to="/admin/login" className="text-stone-400 hover:text-white">Staff Login</Link>
        </div>
      </div>
    </footer>
  );
}