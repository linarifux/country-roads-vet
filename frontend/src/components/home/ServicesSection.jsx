import {
  Stethoscope,
  HeartPulse,
  Scissors,
  Syringe,
  ShieldCheck,
  Sparkles,
  Baby,
  Smile,
} from 'lucide-react';

const services = [
  {
    title: 'Wellness Exams',
    desc: 'General health and wellness exams tailored for pets and livestock.',
    icon: Stethoscope,
  },
  {
    title: 'Sick (Non-Urgent) Patient Care',
    desc: 'Geriatric pet care, in-home euthanasia, and thorough health examinations and diagnoses.',
    icon: HeartPulse,
  },
  {
    title: 'Surgery',
    desc: 'Safe, professional neutering and spaying performed in our equipped mobile unit.',
    icon: Scissors,
  },
  {
    title: 'Vaccinations',
    desc: 'Routine preventative vaccinations for all species.',
    icon: Syringe,
  },
  {
    title: 'Equine Services',
    desc: 'Coggins testing, health certifications, and routine equine vaccinations.',
    icon: ShieldCheck,
  },
  {
    title: 'Grooming',
    desc: 'Specialized sheath cleaning for horses.',
    icon: Sparkles,
  },
  {
    title: 'Reproductive Services',
    desc: 'AI services for multiple species, ultrasounds, and pregnancy diagnosis.',
    icon: Baby,
  },
  {
    title: 'Dental Care',
    desc: 'Anesthetic dental cleaning for dogs & cats, plus floating for horses.',
    icon: Smile,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid items-start gap-12 lg:grid-cols-12">
        {/* Left Sticky Image Column (Mobile Clinic Van + Golden Retriever) */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-lux">
            Comprehensive Mobile Care
          </span>
          <h2 className="font-serif mt-2 text-4xl font-bold text-emerald-950 sm:text-5xl">
            Our Services
          </h2>
          <p className="mt-4 text-stone-600">
            Our fully outfitted mobile veterinary clinic brings hospital-grade diagnostics, surgery, and gentle care directly to your driveway or barn.
          </p>

          <div className="relative mt-8 overflow-hidden rounded-3xl shadow-2xl">
            <img
              src="/images/van-exterior.avif"
              alt="Country Roads Mobile Veterinary Service van with golden retriever"
              className="h-[380px] w-full object-cover object-center"
            />
            <div className="glass-dark absolute right-4 bottom-4 left-4 rounded-2xl p-4 text-white">
              <p className="font-serif text-base font-semibold text-gold-400">
                Fully Equipped Mobile Unit
              </p>
              <p className="mt-0.5 text-xs text-stone-200">
                On-site digital X-ray, ultrasound, surgery &amp; wellness—zero trailer stress.
              </p>
            </div>
          </div>
        </div>

        {/* Right 2-Column Glassmorphic Services Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="glass-light group rounded-2xl p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-950 to-teal-lux text-gold-400 shadow-sm transition group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-xl font-bold text-emerald-950">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {service.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}