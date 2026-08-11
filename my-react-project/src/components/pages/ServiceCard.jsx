
function ServiceCard({ icon, title, description }) {
  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl">

      {/* Icon */}
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl transition duration-300 group-hover:bg-blue-600">
        {icon}
      </div>

      {/* Title */}
      <h3 className="mb-3 text-2xl font-bold text-gray-900">
        {title}
      </h3>

      {/* Description */}
      <p className="mb-6 leading-7 text-gray-600">
        {description}
      </p>

      {/* Link */}
      <a
        href="#contact"
        className="font-semibold text-blue-600 transition hover:text-blue-800"
      >
        Learn More →
      </a>

    </div>
  )
}

export default ServiceCard

