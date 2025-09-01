
"use client";

import { useState } from "react";
import { ClassicSearchForm } from "@/components/classic-search-form";
import FlightResultsView from "@/components/flight-results-view";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "lucide-react";

export default function ClassicPage() {
  const [searchQuery, setSearchQuery] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setShowResults(true);
  };
  
  const handleEditSearch = () => {
    setShowResults(false);
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <Card className="w-full mb-8">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Search className="h-6 w-6 text-primary" />
            <CardTitle className="text-2xl">Classic Flight Search</CardTitle>
          </div>
          <CardDescription>
            Find your perfect flight with our traditional search.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ClassicSearchForm onSearch={handleSearch} isSearchActive={showResults} onEdit={handleEditSearch}/>
        </CardContent>
      </Card>

      {showResults && searchQuery && (
        <FlightResultsView query={searchQuery} />
      )}
    </div>
  );
}
