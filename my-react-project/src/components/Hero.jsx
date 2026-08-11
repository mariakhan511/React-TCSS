
function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-950 text-white"
    >
      {/* Background decoration */}
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2">

        {/* Left Content */}
        <div>

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            <span className="text-sm font-medium text-blue-300">
              Welcome to MyWebsite
            </span>
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            We Build
            <span className="text-blue-500"> Digital </span>
            Experiences That Matter.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            We create modern, fast and responsive websites that help
            businesses grow, connect with customers and stand out online.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Get Started →
            </a>

            <a
              href="#projects"
              className="rounded-xl border border-slate-700 px-7 py-3.5 font-semibold text-white transition hover:border-blue-500 hover:bg-blue-500/10"
            >
              View Our Work
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap gap-10 border-t border-slate-800 pt-8">

            <div>
              <p className="text-3xl font-bold">50+</p>
              <p className="mt-1 text-sm text-slate-400">
                Projects Completed
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold">30+</p>
              <p className="mt-1 text-sm text-slate-400">
                Happy Clients
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold">5+</p>
              <p className="mt-1 text-sm text-slate-400">
                Years Experience
              </p>
            </div>

          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-xl">

          <div className="absolute inset-0 rounded-3xl bg-blue-600/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 p-3 shadow-2xl">

            <img
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
              alt="Modern workspace"
              className="h-[420px] w-full rounded-2xl object-cover"
            />

            {/* Floating Card */}
            <div className="absolute bottom-8 left-8 rounded-2xl border border-white/10 bg-slate-950/90 p-5 shadow-xl backdrop-blur">
              <p className="text-sm text-slate-400">
                Our Focus
              </p>

              <p className="mt-1 text-lg font-bold">
                Design • Development • Growth
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero

