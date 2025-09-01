import { ClassicSearchForm } from "@/components/classic-search-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ClassicPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4 pt-24">
      <Card className="w-full max-w-4xl bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Classic Flight Search</CardTitle>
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
