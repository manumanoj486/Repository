export default function Card({ icon, title, description, className = '' }) {
  return (
    <div
      className={`bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200 ${className}`}
    >
      {icon && (
        <span className="text-3xl" role="img" aria-hidden="true">
          {icon}
        </span>
      )}
      {title && (
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      )}
      {description && (
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
      )}
    </div>
  )
}
