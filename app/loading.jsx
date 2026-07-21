import { CardSkeleton, TestimonialSkeleton } from '@/components/ui/Skeleton';

export default function HomeLoading() {
  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Hero */}
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          <div className="space-y-6">
            <div className="h-8 w-48 bg-muted rounded-full animate-pulse" />
            <div className="space-y-3">
              <div className="h-14 w-full bg-muted rounded-xl animate-pulse" />
              <div className="h-14 w-5/6 bg-muted rounded-xl animate-pulse" />
              <div className="h-14 w-3/4 bg-muted rounded-xl animate-pulse" />
            </div>
            <div className="h-5 w-full bg-muted rounded-xl animate-pulse" />
            <div className="h-5 w-4/5 bg-muted rounded-xl animate-pulse" />
            <div className="flex gap-3">
              <div className="h-12 w-44 bg-muted rounded-xl animate-pulse" />
              <div className="h-12 w-40 bg-muted rounded-xl animate-pulse" />
            </div>
          </div>
          <div className="hidden lg:block h-[520px] bg-card border border-border rounded-3xl animate-pulse" />
        </div>
        {/* Services */}
        <div className="py-16">
          <div className="h-10 w-80 bg-muted rounded-xl mx-auto mb-12 animate-pulse" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        </div>
        {/* Testimonials */}
        <div className="py-16">
          <div className="h-10 w-64 bg-muted rounded-xl mx-auto mb-12 animate-pulse" />
          <div className="grid md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => <TestimonialSkeleton key={i} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
