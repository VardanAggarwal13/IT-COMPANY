import { ProjectCardSkeleton } from '@/components/ui/Skeleton';

export default function PortfolioLoading() {
  return (
    <div className="min-h-screen pt-36 pb-24 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Hero skeleton */}
        <div className="text-center mb-16 space-y-4">
          <div className="h-4 w-24 bg-muted rounded-full mx-auto animate-pulse" />
          <div className="h-12 w-2/3 bg-muted rounded-xl mx-auto animate-pulse" />
          <div className="h-5 w-1/2 bg-muted rounded-xl mx-auto animate-pulse" />
        </div>
        {/* Filter tabs skeleton */}
        <div className="flex gap-2 justify-center mb-10">
          {[1,2,3,4,5,6].map(i => <div key={i} className="h-9 w-24 bg-muted rounded-xl animate-pulse" />)}
        </div>
        {/* Grid skeleton */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => <ProjectCardSkeleton key={i} />)}
        </div>
      </div>
    </div>
  );
}
