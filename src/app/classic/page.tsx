import { ClassicSearchForm } from "@/components/classic-search-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "lucide-react";

export default function ClassicPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <Card className="w-full bg-card/80 backdrop-blur-sm">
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
          <ClassicSearchForm />
        </CardContent>
      </Card>
    </div>
  );
}
