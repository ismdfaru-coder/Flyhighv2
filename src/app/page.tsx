import { FlightSearchForm } from "@/components/flight-search-form";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  const suggestedPrompts = [
    "Flights to Paris for a week in July",
    "Find hotels in New York City for New Year's Eve",
    "Weekend trip to London from Dublin",
    "Things to do in Rome for 3 days",
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4 pt-20">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Meet your AI-powered Travel Guide
        </h1>
        <p className="mt-6 text-lg leading-8 text-neutral-300 max-w-2xl mx-auto">
          One place to search and book flights at the best prices.
        </p>
        <div className="mt-10 max-w-xl mx-auto">
          <FlightSearchForm />
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {suggestedPrompts.map((prompt) => (
              <FlightSearchForm key={prompt} defaultQuery={prompt} asButton />
            ))}
          </div>
        </div>
        <div className="mt-12">
            <Link href="/classic">
                <Button variant="ghost" className="text-white hover:text-white/80">
                    Or try the classic search
                </Button>
            </Link>
        </div>
      </div>
    </div>
  );
}
