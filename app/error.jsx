'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="hero-bg flex min-h-[70vh] items-center">
      <div className="container py-section text-center">
        <p className="eyebrow mb-3">Something went wrong</p>
        <h1 className="text-display font-bold text-foreground">We hit an unexpected error</h1>
        <p className="mx-auto mt-4 max-w-[34rem] text-lead text-body">
          Please try again. If the problem continues, contact us and we will sort it out.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg" onClick={() => reset()}>Try again</Button>
          <Button asChild size="lg" variant="outline"><Link href="/contact">Contact us</Link></Button>
        </div>
      </div>
    </div>
  );
}
