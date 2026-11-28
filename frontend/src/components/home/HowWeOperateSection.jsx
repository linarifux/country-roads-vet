import { Truck, CalendarCheck, HeartHandshake, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const STEPS = [
  {
    step: '01',
    title: 'Request Your Visit Online',
    desc: 'Submit your appointment or refill request in seconds—no phone tag while we are out on the road.',
    icon: CalendarCheck,
  },
  {
    step: '02',
    title: 'We Drive Right to Your Door',
    desc: 'Our custom La Boit mobile veterinary clinic arrives at your driveway, barn, or pasture—zero hauling or waiting rooms.',
    icon: Truck,
  },
  {
    step: '03',
    title: 'Calm, Hospital-Grade Care',
    desc: 'From puppy exams and feline checkups to equine dental floats and herd health, your animals stay relaxed on home turf.',
    icon: HeartHandshake,
  },
];

const PATIENTS = [
  {
    src: '/images/patient-puppy.avif',
    alt: 'Black Labrador puppy on the mobile clinic exam table',
    label: 'Puppy Wellness',
    species: 'In-Van Exam',
  },
  {
    src: '/images/patient-cat.avif',
    alt: 'Fluffy black and white cat relaxing inside the mobile clinic',
    label: 'Stress-Free Feline Care',
    species: 'Quiet Kennel Suite',
  },
  {
    src: '/images/patient-horse.avif',
    alt: 'White horse with braided mane in barn stall',
    label: 'Equine Medicine',
    species: 'Barn & Pasture Calls',
  },
  {
    src: '/images/patient-goat.avif',
    alt: 'Boer goat standing in a green Shasta County pasture',
    label: 'Livestock & Herd Health',
    species: 'Boer Goats & Cattle',
  },
];

export default function HowWeOperateSection() {
  return (
    <section id="how-we-operate" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      {/* Top Split: Mobile Van Feature + 3-Step Workflow */}
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left: Team at the Mobile Van Door */}
        <div className="relative lg:col-span-5">
          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <img
              src="/images/van-team-steps.avif"
              alt="Dr. Megan Hillyard and Emily Watson on the steps of the Country Roads mobile vet van with dogs"
              className="h-[480px] w-full object-cover object-center"
            />
          </div>

          <div className="glass-dark absolute right-5 bottom-5 left-5 rounded-2xl p-5 text-white shadow-xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-400">
              <Sparkles className="h-3.5 w-3.5" /> Clinic On Wheels
            </span>
            <p className="font-serif mt-1 text-lg font-bold">
              Zero Car Rides. Zero Clinic Anxiety.
            </p>
            <p className="mt-1 text-xs text-stone-200">
              Dr. Megan &amp; Emily bring a full-service exam room, surgery suite, and digital X-ray straight to your property.
            </p>
          </div>
        </div>

        {/* Right: 3-Step Process */}
        <div className="lg:col-span-7">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-lux">
            How We Operate
          </span>
          <h2 className="font-serif mt-2 text-4xl font-bold text-emerald-950 sm:text-5xl">
            A Full Veterinary Clinic, Parked in Your Driveway
          </h2>
          <p className="mt-4 text-stone-600">
            Whether you have a nervous house cat, a new litter of puppies, or a barn full of horses and goats, our mobile workflow is built around comfort and convenience.
          </p>

          <div className="mt-8 space-y-4">
            {STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="glass-light flex items-start gap-4 rounded-2xl p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-950 to-teal-lux text-gold-400 shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-coral-500">
                        STEP {item.step}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-emerald-950">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-stone-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <Link
              to="/client-portal"
              className="btn-luxury inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-md"
            >
              Schedule a Mobile Visit
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom: Real Shasta County Patients Bento Gallery */}
      <div className="mt-20">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
              In The Field &amp; In The Van
            </span>
            <h3 className="font-serif mt-1 text-3xl font-bold text-emerald-950">
              Some of Our Favorite Shasta County Patients
            </h3>
          </div>
          <p className="text-sm text-stone-600">
            Dogs, cats, horses, goats &amp; livestock—all treated with patience and care.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PATIENTS.map((pet) => (
            <div
              key={pet.label}
              className="group relative h-80 overflow-hidden rounded-3xl shadow-md transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <img
                src={pet.src}
                alt={pet.alt}
                className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/15 to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 text-white">
                <span className="inline-block rounded-full bg-gold-400/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-400 backdrop-blur-sm">
                  {pet.species}
                </span>
                <p className="font-serif mt-1 text-lg font-bold">{pet.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}