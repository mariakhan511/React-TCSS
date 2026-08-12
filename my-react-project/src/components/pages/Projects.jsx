function Projects() {
  const projects = [
    {
      title: "Business Website",
      category: "Web Development",
      description:
        "A modern business website built with a clean interface, responsive layout and conversion-focused design.",
      image: "🌐",
    },
    {
      title: "E-Commerce Store",
      category: "E-Commerce",
      description:
        "A professional online store with an intuitive shopping experience and responsive design for all devices.",
      image: "🛒",
    },
    {
      title: "Creative Portfolio",
      category: "Portfolio",
      description:
        "A sleek portfolio website designed to showcase creative work, skills and professional achievements.",
      image: "💼",
    },
    {
      title: "Mobile App UI",
      category: "UI/UX Design",
      description:
        "A modern mobile application interface focused on simplicity, usability and a smooth user experience.",
      image: "📱",
    },
    {
      title: "Analytics Dashboard",
      category: "Dashboard",
      description:
        "A powerful dashboard interface with a clean layout for presenting business data and important insights.",
      image: "📊",
    },
    {
      title: "Product Landing Page",
      category: "Web Design",
      description:
        "A high-converting landing page with strong visual hierarchy, clear messaging and engaging call-to-actions.",
      image: "🚀",
    },
  ]

  return (
    <section
      id="projects"
      className="bg-slate-50 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <p className="mb-3 text-base font-bold uppercase tracking-widest text-blue-600">
            Our Projects
          </p>

          <h2 className="mb-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Work That
            <span className="text-blue-600"> Speaks for Itself</span>
          </h2>

          <p className="text-lg leading-8 text-slate-600">
            Explore some of our recent projects where creativity,
            technology and strategy come together to create meaningful
            digital experiences.
          </p>

        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project, index) => (

            <div
              key={index}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl"
            >

              {/* Project Preview */}
              <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900">

                {/* Background decoration */}
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/20 blur-2xl" />

                <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-blue-400/10 blur-2xl" />

                <span className="relative text-7xl transition duration-500 group-hover:scale-110">
                  {project.image}
                </span>

                {/* View Button */}
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 opacity-0 transition duration-300 group-hover:opacity-100">

                  <a
                    href="#contact"
                    className="rounded-xl bg-white px-5 py-2.5 font-semibold text-slate-900 transition hover:bg-blue-600 hover:text-white"
                  >
                    View Project
                  </a>

                </div>

              </div>

              {/* Project Content */}
              <div className="p-7">

                {/* Category */}
                <span className="mb-4 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-600">
                  {project.category}
                </span>

                {/* Title */}
                <h3 className="mb-3 text-2xl font-bold text-slate-900 transition group-hover:text-blue-600">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mb-6 leading-7 text-slate-600">
                  {project.description}
                </p>

                {/* Bottom Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 font-semibold text-blue-600 transition-all duration-300 hover:gap-3 hover:text-blue-800"
                >
                  Explore Project
                  <span>→</span>
                </a>

              </div>

            </div>

          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-20 rounded-3xl bg-slate-950 px-8 py-12 text-center text-white md:px-16">

          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-400">
            Let's Build Something Great
          </p>

          <h3 className="mb-4 text-3xl font-bold md:text-4xl">
            Have an Idea for Your Next Project?
          </h3>

          <p className="mx-auto mb-8 max-w-2xl leading-7 text-slate-300">
            Let's turn your idea into a professional digital experience
            that makes an impact.
          </p>

          <a
            href="#contact"
            className="inline-block rounded-xl bg-blue-600 px-8 py-3.5 font-semibold transition duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30"
          >
            Start Your Project →
          </a>

        </div>

      </div>
    </section>
  )
}

export default Projects