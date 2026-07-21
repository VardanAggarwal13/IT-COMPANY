import { Skeleton, CardSkeleton } from '@/components/ui/Skeleton';

export default function AboutLoading() {
  return (
    <div className="min-h-screen">
      {/* Hero skeleton */}
      <div className="py-24 px-6 text-center space-y-5">
        <Skeleton className="h-7 w-28 mx-auto rounded-full" />
        <Skeleton className="h-12 w-2/3 mx-auto" />
        <Skeleton className="h-12 w-1/2 mx-auto" />
        <Skeleton className="h-5 w-3/4 mx-auto" />
        <Skeleton className="h-5 w-2/3 mx-auto" />
      </div>

      {/* Stats skeleton */}
      <div className="py-16 px-6 border-y border-border bg-muted/20">
        <div className="container mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="p-6 bg-card border border-border rounded-2xl space-y-2 text-center">
              <Skeleton className="h-9 w-16 mx-auto" />
              <Skeleton className="h-3 w-24 mx-auto" />
            </div>
          ))}
        </div>
      </div>

      {/* Mission skeleton */}
      <div className="py-24 px-6">
        <div className="container mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-5">
            <Skeleton className="h-6 w-32 rounded-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-4/5" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-12 w-40 rounded-xl" />
          </div>
          <Skeleton className="hidden lg:block aspect-square rounded-3xl" />
        </div>
      </div>

      {/* Values skeleton */}
      <div className="py-24 px-6 border-y border-border bg-muted/20">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 space-y-4">
            <Skeleton className="h-6 w-20 mx-auto rounded-full" />
            <Skeleton className="h-10 w-64 mx-auto" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        </div>
      </div>

      {/* Team skeleton */}
      <div className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 space-y-4">
            <Skeleton className="h-6 w-20 mx-auto rounded-full" />
            <Skeleton className="h-10 w-72 mx-auto" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-7 text-center space-y-3">
                <Skeleton className="h-16 w-16 rounded-2xl mx-auto" />
                <Skeleton className="h-4 w-3/4 mx-auto" />
                <Skeleton className="h-3 w-1/2 mx-auto" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-5/6 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
