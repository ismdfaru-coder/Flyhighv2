import { ItineraryForm } from "@/components/itinerary-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BadgePercent } from "lucide-react";

export default function DealsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <Card className="w-full">
        <CardHeader>
          <div className="flex items-center gap-2">
            <BadgePercent className="h-6 w-6 text-primary" />
            <CardTitle>Travel Deals</CardTitle>
          </div>
          <CardDescription>
            Tell us your travel preferences, and we'll find the best deals for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ItineraryForm />
        </CardContent>
      </Card>
    </div>
  );
}
