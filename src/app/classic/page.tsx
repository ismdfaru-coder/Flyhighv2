import { ClassicSearchForm } from "@/components/classic-search-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ClassicPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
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
