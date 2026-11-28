import { Sparkles, Clock, MapPin, Phone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function StatusBanner({
  acceptingNewClients = true,
  bannerText = "Warmly welcoming Shasta County pets, horses & livestock — Hospital-grade mobile care right at your door.",
}) {
  return (
    <div className="relative overflow-hidden border-b border-gold-400/20 bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-lux text-white">
      {/* Subtle Top Gold Hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 text-xs sm:px-6 lg:px-8">
        {/* Left: Live Status Pill + Welcoming Message */}
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold-400/30 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-400 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
            </span>
            <span className="hidden sm:inline">
              {acceptingNewClients ? "Mobile Clinic Open" : "Priority Care"}
            </span>
            <Sparkles className="h-3 w-3 sm:hidden" />
          </span>

          <p className="truncate font-medium text-stone-100/95">{bannerText}</p>
        </div>

        {/* Right: Structured Clinic Info + Luxury CTA */}
        <div className="flex shrink-0 items-center gap-3.5 text-stone-200">
          <div className="hidden items-center gap-3.5 xl:flex">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="h-3.5 w-3.5 text-gold-400" />
              Dr. Megan Hillyard P.O. Box 1645 Cottonwood, Ca 96022
            </span>

            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />

            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="h-3.5 w-3.5 text-gold-400" />
              Mon – Thu, 8 AM – 5 PM
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
