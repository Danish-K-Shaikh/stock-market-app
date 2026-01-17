import Skeleton from '../common/Skeleton'

const HoldingsSkeleton = () => (
  <div className="grid md:grid-cols-2 gap-4">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div>
              <Skeleton className="h-5 w-16 mb-1" />
              <Skeleton className="h-4 w-20" />
            </div>
          </div>
          <div className="text-right">
            <Skeleton className="h-6 w-24 mb-1" />
            <Skeleton className="h-4 w-20" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </div>
    ))}
  </div>
)

export default HoldingsSkeleton
