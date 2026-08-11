function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <p className="text-blue-600 font-semibold text-lg mb-3">
            ABOUT US
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            We Create Digital Experiences That Matter
          </h2>

          <p className="text-gray-600 text-lg leading-8">
            We combine creativity, technology and strategy to build
            modern digital experiences that help businesses grow.
          </p>

        </div>


        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Image */}
          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=80"
              alt="Our professional team working together"
              className="w-full h-[500px] object-cover rounded-3xl shadow-xl"
            />

            {/* Experience Card */}
            <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white rounded-2xl p-6 shadow-xl">
              <p className="text-4xl font-bold">5+</p>
              <p className="text-sm mt-1">
                Years of Experience
              </p>
            </div>

          </div>


          {/* Content */}
          <div>

            <p className="text-blue-600 font-semibold mb-3">
              WHO WE ARE
            </p>

            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Turning Ideas Into Powerful Digital Solutions
            </h3>

            <p className="text-gray-600 leading-8 mb-5">
              We are a passionate team dedicated to creating clean,
              modern and user-friendly digital products. We believe
              that great design should not only look beautiful but
              should also solve real problems.
            </p>

            <p className="text-gray-600 leading-8 mb-8">
              From websites to complete digital solutions, we focus
              on performance, responsiveness and an excellent user
              experience.
            </p>


            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-5 mb-8">

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold">
                  ✓
                </div>

                <div>
                  <h4 className="font-bold text-gray-900">
                    Modern Design
                  </h4>
                  <p className="text-sm text-gray-500">
                    Clean & professional UI
                  </p>
                </div>
              </div>


              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold">
                  ✓
                </div>

                <div>
                  <h4 className="font-bold text-gray-900">
                    Responsive
                  </h4>
                  <p className="text-sm text-gray-500">
                    Works on every device
                  </p>
                </div>
              </div>

            </div>


            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-semibold transition duration-300 shadow-lg shadow-blue-200">
              Learn More
            </button>

          </div>

        </div>

      </div>
    </section>
  )
}

export default About