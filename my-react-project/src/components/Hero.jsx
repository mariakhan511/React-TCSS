function Hero() {
  return (
    <section className="min-h-[80vh] bg-blue-50 flex items-center justify-center px-6">
      
      <div className="text-center max-w-3xl">
        
        <p className="text-blue-600 text-lg font-semibold mb-4">
  Welcome to MyWebsite
</p>
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Build Something Amazing With React & Tailwind
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          We create beautiful, modern and responsive websites
          that help your business grow.
        </p>

        <div className="flex justify-center gap-4">
          
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Get Started
          </button>

          <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white">
            Learn More
          </button>

        </div>

      </div>

    </section>
  )
}

export default Hero