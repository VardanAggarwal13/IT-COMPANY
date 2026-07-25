export default function ContactLoading() {
  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header skeleton */}
        <div className="mb-16 space-y-4">
          <div className="h-7 w-32 bg-muted rounded-full animate-pulse" />
          <div className="h-14 w-2/3 bg-muted rounded-xl animate-pulse" />
          <div className="h-14 w-1/2 bg-muted rounded-xl animate-pulse" />
          <div className="h-5 w-96 bg-muted rounded-xl animate-pulse" />
        </div>

        <div className="grid lg:grid-cols-[1fr_2fr] gap-10">
          {/* Info cards skeleton */}
          <div className="space-y-5">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-muted rounded-xl animate-pulse flex-shrink-0" />
                  <div className="space-y-2 flex-1">
                    <div className="h-3 w-16 bg-muted rounded-lg animate-pulse" />
                    <div className="h-4 w-40 bg-muted rounded-lg animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
            <div className="bg-card border border-border rounded-2xl p-5 space-y-3">
              <div className="h-3 w-20 bg-muted rounded-lg animate-pulse" />
              <div className="flex gap-2">
                {[1, 2, 3].map(i => <div key={i} className="w-10 h-10 bg-muted rounded-xl animate-pulse" />)}
              </div>
            </div>
          </div>

          {/* Form skeleton */}
          <div className="bg-card border border-border rounded-2xl p-8 md:p-10 space-y-5">
            <div className="space-y-2 mb-4">
              <div className="h-7 w-48 bg-muted rounded-xl animate-pulse" />
              <div className="h-4 w-64 bg-muted rounded-xl animate-pulse" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="h-12 bg-muted rounded-xl animate-pulse" />
              <div className="h-12 bg-muted rounded-xl animate-pulse" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="h-12 bg-muted rounded-xl animate-pulse" />
              <div className="h-12 bg-muted rounded-xl animate-pulse" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="h-12 bg-muted rounded-xl animate-pulse" />
              <div className="h-12 bg-muted rounded-xl animate-pulse" />
            </div>
            <div className="h-12 bg-muted rounded-xl animate-pulse" />
            <div className="h-36 bg-muted rounded-xl animate-pulse" />
            <div className="h-14 bg-muted rounded-xl animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
