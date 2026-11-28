import { PhoneCall, AlertTriangle } from 'lucide-react';

export default function EmergencyBanner() {
  return (
    <section id="emergency" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-red-900">
                After-Hours &amp; Urgent Veterinary Emergencies
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-red-800">
                If your pet is experiencing a life-threatening emergency and you cannot reach us immediately, please contact a 24-hour emergency clinic in Redding:
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <a
              href="tel:5302222222"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-700"
            >
              <PhoneCall className="h-4 w-4" />
              VCA Asher Animal Hospital (Redding)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}