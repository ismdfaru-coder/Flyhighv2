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
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6 pt-[15vh]">
      <div className="mb-16">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Meet your AI-powered Travel Guide
        </h1>
        <p className="text-xl text-white/90 max-w-2xl mx-auto">
          One place to search and book flights at the best prices.
        </p>
      </div>
      <div className="mb-16 w-full max-w-4xl">
        <FlightSearchForm />
      </div>
      <div className="flex flex-wrap justify-center gap-4 max-w-5xl">
        {suggestedPrompts.map((prompt) => (
          <FlightSearchForm key={prompt} defaultQuery={prompt} asButton />
        ))}
      </div>
      <div className="mt-12">
          <Link href="/classic">
              <Button variant="ghost" className="text-white hover:text-white/80">
                  Or try the classic search
              </Button>
          </Link>
      </div>
    </div>
  );
}
