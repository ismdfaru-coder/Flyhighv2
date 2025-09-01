import { FlightSearchForm } from "@/components/flight-search-form";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  const suggestedPrompts = [
    "Plan a 5-day trip to Bali for a couple on a budget",
    "Show me a 3-day itinerary for a solo traveler in Tokyo",
    "I want to go on a 2-week road trip in California",
    "Find a family-friendly resort in Cancun for a week",
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4 pt-20">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl" style={{ fontFamily: "'Pacifico', cursive" }}>
          Your Personal AI Travel Agent
        </h1>
        <p className="mt-6 text-lg leading-8 text-neutral-300 max-w-2xl mx-auto">
          Just tell me what you're looking for and I'll create a personalized trip itinerary for you. I can also help you find the best flights and hotels.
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
