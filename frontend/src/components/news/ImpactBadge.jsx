const ImpactBadge = ({ impact }) => {
  const config = {
    critical: 'bg-red-100 text-red-800',
    high: 'bg-orange-100 text-orange-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-gray-100 text-gray-600',
  }

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${config[impact] || config.low}`}>
      {impact}
    </span>
  )
}

export default ImpactBadge
