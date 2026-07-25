export default function BlogPostLoading() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-3xl">
        {/* Back link skeleton */}
        <div className="h-4 w-28 bg-muted rounded-lg animate-pulse mb-10" />

        {/* Meta */}
        <div className="mb-8 space-y-4">
          <div className="flex gap-3">
            <div className="h-6 w-24 bg-muted rounded-full animate-pulse" />
            <div className="h-6 w-20 bg-muted rounded-full animate-pulse" />
            <div className="h-6 w-28 bg-muted rounded-full animate-pulse" />
          </div>
          <div className="h-10 w-full bg-muted rounded-xl animate-pulse" />
          <div className="h-10 w-3/4 bg-muted rounded-xl animate-pulse" />
          <div className="h-5 w-full bg-muted rounded-xl animate-pulse" />
          <div className="h-5 w-5/6 bg-muted rounded-xl animate-pulse" />
        </div>

        {/* Cover image skeleton */}
        <div className="h-64 w-full bg-muted rounded-2xl animate-pulse mb-10" />

        {/* Author card skeleton */}
        <div className="bg-card border border-border rounded-2xl p-5 mb-10 flex items-center gap-4">
          <div className="w-12 h-12 bg-muted rounded-xl animate-pulse flex-shrink-0" />
          <div className="space-y-2">
            <div className="h-4 w-32 bg-muted rounded-lg animate-pulse" />
            <div className="h-3 w-48 bg-muted rounded-lg animate-pulse" />
          </div>
        </div>

        {/* Content skeleton */}
        <div className="space-y-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <div key={i} className={`h-4 bg-muted rounded-lg animate-pulse ${i % 3 === 0 ? 'w-4/5' : 'w-full'}`} />
          ))}
          <div className="h-8 w-1/2 bg-muted rounded-xl animate-pulse mt-8" />
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className={`h-4 bg-muted rounded-lg animate-pulse ${i % 4 === 0 ? 'w-3/4' : 'w-full'}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
