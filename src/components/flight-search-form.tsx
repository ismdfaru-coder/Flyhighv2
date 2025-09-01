"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface FlightSearchFormProps {
  defaultQuery?: string;
  asButton?: boolean;
}

export function FlightSearchForm({ defaultQuery = "", asButton = false }: FlightSearchFormProps) {
  const [query, setQuery] = useState(defaultQuery);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/flights?q=${encodeURIComponent(query)}`);
    }
  };

  const handleButtonClick = () => {
    if (query.trim()) {
      router.push(`/flights?q=${encodeURIComponent(query)}`);
    }
  };

  if (asButton) {
    return (
      <Button variant="outline" size="sm" onClick={handleButtonClick}>
        {query}
      </Button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-2xl items-center space-x-2">
      <div className="relative flex-grow">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="e.g., Flights to Paris next week for 2 people"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10 h-12 text-md"
        />
      </div>
      <Button type="submit" size="lg" className="h-12">
        Search
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </form>
  );
}
