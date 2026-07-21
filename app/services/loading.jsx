import { Skeleton, CardSkeleton } from '@/components/ui/Skeleton';

export default function ServicesLoading() {
  return (
    <div className="min-h-screen">
      {/* Hero skeleton */}
      <div className="py-24 px-6 text-center space-y-5">
        <Skeleton className="h-7 w-28 mx-auto rounded-full" />
        <Skeleton className="h-12 w-3/4 mx-auto" />
        <Skeleton className="h-12 w-1/2 mx-auto" />
        <Skeleton className="h-5 w-2/3 mx-auto" />
      </div>

      {/* Services grid skeleton */}
      <div className="px-6 pb-24">
        <div className="container mx-auto max-w-7xl grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-card border border-border rounded-2xl p-7 space-y-4">
              <Skeleton className="h-14 w-14 rounded-2xl" />
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <div className="space-y-2 pt-2">
                {Array.from({ length: 4 }).map((_, j) => (
                  <div key={j} className="flex items-center gap-2">
                    <Skeleton className="h-3 w-3 rounded-full flex-shrink-0" />
                    <Skeleton className="h-3 flex-1" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Process skeleton */}
      <div className="py-24 px-6 border-y border-border bg-muted/20">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 space-y-4">
            <Skeleton className="h-6 w-24 mx-auto rounded-full" />
            <Skeleton className="h-10 w-72 mx-auto" />
            <Skeleton className="h-4 w-2/3 mx-auto" />
          </div>
          <div className="grid md:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
