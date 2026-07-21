export const Skeleton = ({ className = '' }) => (
  <div className={`animate-pulse bg-muted/80 rounded-xl ${className}`} />
);

export const CardSkeleton = ({ className = '' }) => (
  <div className={`bg-card border border-border rounded-2xl p-6 space-y-4 ${className}`}>
    <Skeleton className="h-12 w-12 rounded-xl" />
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-3 w-5/6" />
    <Skeleton className="h-3 w-1/3" />
  </div>
);

export const PostCardSkeleton = ({ className = '' }) => (
  <div className={`bg-card border border-border rounded-2xl overflow-hidden ${className}`}>
    <Skeleton className="h-48 w-full rounded-none" />
    <div className="p-6 space-y-3">
      <Skeleton className="h-3 w-1/4" />
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-5 w-4/5" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-5/6" />
      <div className="flex gap-2 pt-2">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
    </div>
  </div>
);

export const ProjectCardSkeleton = ({ className = '' }) => (
  <div className={`bg-card border border-border rounded-2xl overflow-hidden ${className}`}>
    <Skeleton className="h-48 w-full rounded-none" />
    <div className="p-5 space-y-3">
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-5/6" />
      <div className="flex gap-1.5 pt-1">
        {[1,2,3].map(i => <Skeleton key={i} className="h-5 w-14 rounded-lg" />)}
      </div>
    </div>
  </div>
);

export const TestimonialSkeleton = ({ className = '' }) => (
  <div className={`bg-card border border-border rounded-2xl p-7 space-y-4 ${className}`}>
    <div className="flex gap-1">
      {[1,2,3,4,5].map(i => <Skeleton key={i} className="h-3.5 w-3.5 rounded-sm" />)}
    </div>
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-3 w-4/5" />
    <div className="flex items-center gap-3 pt-4 border-t border-border">
      <Skeleton className="h-10 w-10 rounded-xl flex-shrink-0" />
      <div className="space-y-1.5 flex-1">
        <Skeleton className="h-3.5 w-1/3" />
        <Skeleton className="h-2.5 w-1/2" />
      </div>
    </div>
  </div>
);

export const DashboardStatSkeleton = () => (
  <div className="bg-card border border-border rounded-2xl p-5 space-y-3">
    <Skeleton className="h-3 w-1/2" />
    <Skeleton className="h-8 w-1/4" />
    <Skeleton className="h-3 w-1/3" />
  </div>
);

export default Skeleton;
