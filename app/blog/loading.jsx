import { PostCardSkeleton } from '@/components/ui/Skeleton';

export default function BlogLoading() {
  return (
    <div className="min-h-screen pt-36 pb-24 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Hero skeleton */}
        <div className="text-center mb-16 space-y-4">
          <div className="h-4 w-32 bg-muted rounded-full mx-auto animate-pulse" />
          <div className="h-12 w-2/3 bg-muted rounded-xl mx-auto animate-pulse" />
          <div className="h-5 w-1/2 bg-muted rounded-xl mx-auto animate-pulse" />
        </div>
        {/* Featured post skeleton */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-10 grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="h-4 w-24 bg-muted rounded-full animate-pulse" />
            <div className="h-8 w-full bg-muted rounded-xl animate-pulse" />
            <div className="h-8 w-3/4 bg-muted rounded-xl animate-pulse" />
            <div className="h-4 w-full bg-muted rounded-xl animate-pulse" />
            <div className="h-4 w-5/6 bg-muted rounded-xl animate-pulse" />
          </div>
          <div className="h-48 bg-muted rounded-2xl animate-pulse hidden md:block" />
        </div>
        {/* Grid skeleton */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 5 }).map((_, i) => <PostCardSkeleton key={i} />)}
        </div>
      </div>
    </div>
  );
}
