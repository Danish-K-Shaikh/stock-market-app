const SortHeader = ({ label, sortKey, currentSort, onSort }) => {
  const isActive = currentSort.key === sortKey
  const isAsc = isActive && currentSort.direction === 'asc'

  return (
    <button
      onClick={() => onSort(sortKey)}
      className="flex items-center space-x-1 font-medium text-gray-500 hover:text-gray-900 transition-colors group"
    >
      <span>{label}</span>
      <span className={`transition-opacity ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`}>
        {isAsc ? '↑' : '↓'}
      </span>
    </button>
  )
}

export default SortHeader
