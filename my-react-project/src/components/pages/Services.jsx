
function Services() {

  const services = [
    {
      icon: "🌐",
      title: "Web Development",
      description:
        "We build modern, fast and responsive websites that help your business grow online.",
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description:
        "We create clean, beautiful and user-friendly designs that provide a great experience.",
    },
    {
      icon: "📱",
      title: "Responsive Design",
      description:
        "Our websites work smoothly on mobile, tablet and desktop devices.",
    },
    {
      icon: "⚡",
      title: "Performance",
      description:
        "We optimize websites for speed, performance and a better user experience.",
    },
    {
      icon: "🚀",
      title: "Digital Solutions",
      description:
        "We turn your ideas into powerful digital solutions designed for your business.",
    },
    {
      icon: "🔧",
      title: "Maintenance",
      description:
        "We keep your website updated, secure and running smoothly.",
    },
  ]

  return (
    <section
      id="services"
      className="bg-slate-50 px-6 py-24"
    >

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
            Our Services
          </p>

          <h2 className="mb-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Everything You Need to
            <span className="text-blue-600"> Grow Online</span>
          </h2>

          <p className="text-lg leading-8 text-slate-600">
            From beautiful designs to powerful development, we provide
            complete digital solutions to help your business succeed.
          </p>

        </div>


        {/* Cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => (

            <div
              key={index}
              className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
            >

              {/* Icon */}
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl transition duration-300 group-hover:bg-blue-600 group-hover:scale-110">
                {service.icon}
              </div>


              {/* Title */}
              <h3 className="mb-3 text-2xl font-bold text-slate-900">
                {service.title}
              </h3>


              {/* Description */}
              <p className="mb-6 leading-7 text-slate-600">
                {service.description}
              </p>


              {/* Learn More */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:gap-3 hover:text-blue-800"
              >
                Learn More
                <span>→</span>
              </a>

            </div>

          ))}

        </div>


        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl bg-slate-950 px-8 py-12 text-center text-white md:px-16">

          <h3 className="mb-4 text-3xl font-bold md:text-4xl">
            Have a Project in Mind?
          </h3>

          <p className="mx-auto mb-7 max-w-2xl leading-7 text-slate-300">
            Let's work together and turn your idea into a modern
            digital experience.
          </p>

          <a
            href="#contact"
            className="inline-block rounded-xl bg-blue-600 px-8 py-3.5 font-semibold transition hover:bg-blue-700"
          >
            Let's Work Together →
          </a>

        </div>

      </div>

    </section>
  )
}

export default Services

