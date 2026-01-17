const SeverityFilter = ({ severities, selected, onChange, counts }) => (
  <div className="flex flex-wrap gap-2">
    <button
      onClick={() => onChange('all')}
      className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
        selected === 'all'
          ? 'bg-pulse-primary text-white'
          : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
      }`}
    >
      All ({counts.total})
    </button>
    {severities.map(({ value, config }) => (
      <button
        key={value}
        onClick={() => onChange(value)}
        className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors flex items-center space-x-2 ${
          selected === value
            ? 'bg-pulse-primary text-white'
            : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
        }`}
      >
        <span>{config.icon}</span>
        <span>{config.label} ({counts[value] || 0})</span>
      </button>
    ))}
  </div>
)

export default SeverityFilter
