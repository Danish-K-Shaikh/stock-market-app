const AlertImpactBadge = ({ impact }) => {
  const config = {
    positive: 'bg-green-100 text-green-800',
    negative: 'bg-red-100 text-red-800',
    neutral: 'bg-gray-100 text-gray-600',
  }

  const icons = {
    positive: '↑',
    negative: '↓',
    neutral: '→',
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${config[impact] || config.neutral}`}>
      {icons[impact] || icons.neutral} {impact}
    </span>
  )
}

export default AlertImpactBadge
