function Contact() {
  return (
    <section
      id="contact"
      className="bg-white px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <p className="mb-3 text-base font-bold uppercase tracking-widest text-blue-600">
            Contact Us
          </p>

          <h2 className="mb-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Let's Build Something
            <span className="text-blue-600"> Great Together</span>
          </h2>

          <p className="text-lg leading-8 text-slate-600">
            Have a project in mind? Tell us about it and let's discuss
            how we can turn your idea into a powerful digital experience.
          </p>

        </div>

        {/* Contact Area */}
        <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid-cols-2">

          {/* Left Side */}
          <div className="bg-slate-950 p-8 text-white md:p-12">

            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-400">
              Get In Touch
            </p>

            <h3 className="mb-5 text-3xl font-bold md:text-4xl">
              Let's Talk About Your Project
            </h3>

            <p className="mb-10 leading-7 text-slate-300">
              Whether you need a new website, a better design or a
              complete digital solution, we're here to help.
            </p>

            {/* Contact Details */}
            <div className="space-y-7">

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-xl">
                  📧
                </div>

                <div>
                  <p className="mb-1 text-sm text-slate-400">
                    Email
                  </p>

                  <p className="font-semibold">
                    hello@example.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-xl">
                  📞
                </div>

                <div>
                  <p className="mb-1 text-sm text-slate-400">
                    Phone
                  </p>

                  <p className="font-semibold">
                    +92 300 1234567
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-xl">
                  📍
                </div>

                <div>
                  <p className="mb-1 text-sm text-slate-400">
                    Location
                  </p>

                  <p className="font-semibold">
                    Peshawar, Pakistan
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Side - Form */}
          <div className="p-8 md:p-12">

            <h3 className="mb-2 text-2xl font-bold text-slate-900">
              Send Us a Message
            </h3>

            <p className="mb-8 text-slate-600">
              Fill out the form and we'll get back to you soon.
            </p>

            <form className="space-y-5">

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  placeholder="What is your project about?"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  rows="5"
                  placeholder="Tell us about your project..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30"
              >
                Send Message →
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Contact