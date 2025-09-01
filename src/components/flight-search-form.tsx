"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mic, Send } from "lucide-react";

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
      <Button variant="outline" size="sm" onClick={handleButtonClick} className="bg-white/10 text-white border-white/20 hover:bg-white/20">
        {query}
      </Button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full items-center">
      <div className="relative flex-grow">
        <Mic className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Type your needs"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-12 pr-12 h-14 text-md bg-white text-black placeholder:text-neutral-500 rounded-full"
        />
        <Button type="submit" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-neutral-200 hover:bg-neutral-300">
            <Send className="h-5 w-5 text-neutral-600" />
        </Button>
      </div>
    </form>
  );
}
