function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-2xl font-bold text-blue-600">
          MyWebsite
        </h1>

        <div className="flex gap-6">
          <a href="#" className="text-gray-500 hover:text-blue-600">
            Home
          </a>

         <a
  href="#about"
  className="text-gray-700 hover:text-blue-600 transition"
>
  About
</a>

          <a
  href="#services"
  className="text-gray-700 hover:text-blue-600 transition"
>
  Services
</a>
          <a href="#" className="text-gray-500 hover:text-blue-600">
            Projects
          </a>

          <a href="#" className="text-gray-500 hover:text-blue-600">
            Contact
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar