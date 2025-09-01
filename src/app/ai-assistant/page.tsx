import { AIChat } from "@/components/ai-chat";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot } from "lucide-react";

export default function AiAssistantPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <Card className="w-full h-[80vh] flex flex-col">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <CardTitle className="text-2xl">AI Flight Assistant</CardTitle>
          </div>
          <CardDescription>
            Chat with our AI assistant to find the perfect flight. Just describe what you're looking for.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col">
          <AIChat />
        </CardContent>
      </Card>
    </div>
  );
}
