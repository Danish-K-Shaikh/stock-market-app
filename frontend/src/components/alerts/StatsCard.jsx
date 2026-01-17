const StatsCard = ({ icon, label, value, color }) => (
  <div className="bg-white rounded-lg border border-gray-100 p-4 text-center">
    <span className="text-2xl">{icon}</span>
    <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
    <p className="text-xs text-gray-500">{label}</p>
  </div>
)

export default StatsCard
