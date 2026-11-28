export default function AboutClinicSection() {
  return (
    <section id="about" className="relative overflow-hidden py-24">
      {/* Lush Pasture / Cattle Background */}
      <img
        src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=2000&q=85"
        alt="Shasta County cattle pasture"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-emerald-950/78" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center text-white">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
            Meet Your Veterinary Team
          </span>
          <h2 className="font-serif mt-2 text-4xl font-bold sm:text-5xl">
            About Our Clinic
          </h2>
        </div>

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Emily Watson + Team Inside Van Photo */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
              <img
                src="/images/team-inside-van.avif"
                alt="Dr. Megan Hillyard and Emily Watson inside the mobile veterinary clinic"
                className="h-72 w-full object-cover object-top"
              />
            </div>

            <div className="glass-dark flex-1 rounded-3xl p-7 text-white">
              <h3 className="font-serif text-2xl font-bold text-gold-400">
                Emily Watson
              </h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-300">
                Veterinary Assistant
              </p>
              <p className="mt-4 text-sm leading-relaxed text-stone-200">
                Emily grew up in Red Bluff and has 5+ years in the veterinary field. She loves being able to help clients with their animals and ensuring every visit feels calm and personal.
              </p>
            </div>
          </div>

          {/* Dr. Megan C. Hillyard, DVM */}
          <div className="glass-dark flex flex-col justify-center rounded-3xl p-8 text-white sm:p-10 lg:col-span-7">
            <span className="inline-block w-fit rounded-full border border-gold-400/30 bg-gold-400/10 px-3.5 py-1 text-xs font-semibold text-gold-400">
              Founder &amp; Veterinarian
            </span>
            <h3 className="font-serif mt-3 text-3xl font-bold text-white">
              Megan C. Hillyard, DVM
            </h3>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-stone-200 sm:text-base">
              <p>
                Dr. Megan grew up in Hat Creek, CA, where she participated in 4H and FFA, raising and showing steers for the Intermountain Fair and competing in Parliamentary Procedure. She also served as an FFA Regional Officer for the Superior Region and played high school volleyball, basketball, and softball.
              </p>
              <p>
                After high school, Dr. Megan attended <strong className="text-white">Cal Poly, SLO</strong> (B.S. in Animal Science) and <strong className="text-white">UC Davis</strong> (M.S. in Animal Biology), before earning her <strong className="text-white">Doctor of Veterinary Medicine</strong> degree in 2009 from <strong className="text-white">Kansas State University</strong>.
              </p>
              <p>
                She married Luke Hillyard, PhD, shortly after graduation and they moved to Cottonwood, CA, where they have lived for over 12 years. Luke teaches Chemistry at Chico State University, and they have two children, Honora and Declan. Together, they raise Boer goats and share their home with one dog and three cats.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}