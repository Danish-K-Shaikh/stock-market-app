import Skeleton from '../common/Skeleton'

const AlertSkeleton = () => (
  <div className="bg-white rounded-xl border border-gray-100 p-4">
    <div className="flex items-start space-x-3">
      <Skeleton className="h-8 w-8 rounded" />
      <div className="flex-1">
        <div className="flex items-center space-x-2 mb-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-20" />
        </div>
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-3/4 mb-3" />
        <div className="flex items-center space-x-3">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>
    </div>
  </div>
)

export default AlertSkeleton
