const FilterButtons = ({ filter, onFilterChange }) => {
  const filters = [
    { value: 'all', label: 'All Assets', icon: '📊' },
    { value: 'stocks', label: 'Stocks', icon: '📈' },
    { value: 'crypto', label: 'Crypto', icon: '₿' },
  ]

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map(({ value, label, icon }) => (
        <button
          key={value}
          onClick={() => onFilterChange(value)}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors flex items-center space-x-2 ${
            filter === value
              ? 'bg-pulse-primary text-white'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <span>{icon}</span>
          <span>{label}</span>
        </button>
      ))}
    </div>
  )
}

export default FilterButtons
