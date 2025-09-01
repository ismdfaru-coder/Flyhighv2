
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Ticket } from "lucide-react";

export default function ComingSoonPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4 pt-24">
      <Card className="w-full max-w-2xl bg-card/80 backdrop-blur-sm">
        <CardHeader className="items-center text-center">
          <Ticket className="h-12 w-12 mb-4 text-primary" />
          <CardTitle className="text-2xl">New Features Coming Soon!</CardTitle>
          <CardDescription>
            We are working hard to bring you new and exciting features. Stay tuned!
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="text-center text-muted-foreground">
                Something amazing is on the way.
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
