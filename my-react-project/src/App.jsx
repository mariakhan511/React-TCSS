function App() {
  return (
    <div className="min-h-screen bg-gray-300">
      
      {/* Navbar */}
      <nav className="bg-pink-100 shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <h1 className="text-2xl font-bold text-blue-600">
            MyWebsite
          </h1>

          {/* Navigation */}
          <div className="flex gap-6">
            <a href="#" className="text-gray-700 hover:text-blue-600">
              Home
            </a>

            <a href="#" className="text-gray-700 hover:text-blue-600">
              About
            </a>

            <a href="#" className="text-gray-700 hover:text-blue-600">
              Services
            </a>

            <a href="#" className="text-gray-700 hover:text-blue-600">
              Projects
            </a>

            <a href="#" className="text-gray-700 hover:text-blue-600">
              Contact
            </a>
          </div>

        </div>
      </nav>

    </div>
  )
}

export default App