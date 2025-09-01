import { Suspense } from 'react';
import FlightResultsView from '@/components/flight-results-view';
import { Skeleton } from '@/components/ui/skeleton';

function FlightResultsSkeleton() {
    return (
        <div className="container mx-auto max-w-7xl px-4 py-8">
            <Skeleton className="h-8 w-1/2 mb-4" />
            <Skeleton className="h-4 w-1/3 mb-8" />
            <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                    <Skeleton key={i} className="h-32 w-full rounded-lg" />
                ))}
            </div>
        </div>
    );
}


export default function FlightsPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const query = searchParams?.q ?? '';

  return (
    <Suspense fallback={<FlightResultsSkeleton />}>
      <FlightResultsView query={Array.isArray(query) ? query[0] : query} />
    </Suspense>
  );
}
