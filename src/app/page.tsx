import { FlightSearchForm } from "@/components/flight-search-form";

export default function Home() {
  const suggestedPrompts = [
    "Flights to Paris for a week in July",
    "Find hotels in New York City for New Year's Eve",
    "Weekend trip to London from Dublin",
    "Things to do in Rome for 3 days",
  ];

  return (
    <div className="relative min-h-screen w-full">
       <div className="absolute inset-0 -z-10">
          <img
            src="https://picsum.photos/seed/travel/1920/1080"
            alt="Starry night sky over a forest"
            data-ai-hint="starry sky forest"
            width={1920}
            height={1080}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4">
        <div className="max-w-4xl w-full">
          <h1 className="mt-10 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Meet your AI-powered Travel Guide
          </h1>
          <p className="mt-6 text-lg leading-8 text-neutral-300">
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
        </div>
      </div>
    </div>
  );
}
