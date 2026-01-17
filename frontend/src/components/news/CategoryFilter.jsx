const CategoryFilter = ({ categories, selected, onChange }) => (
  <div className="flex flex-wrap gap-2">
    {categories.map(({ value, label, icon }) => (
      <button
        key={value}
        onClick={() => onChange(value)}
        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
          selected === value
            ? 'bg-pulse-primary text-white'
            : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
        }`}
      >
        <span>{icon}</span>
        <span>{label}</span>
      </button>
    ))}
  </div>
)

export default CategoryFilter
