
"use client";

import { useEffect, useState, useRef } from "react";
import { flightBookingAssistant, type FlightBookingInput } from "@/ai/flows/flight-booking-assistant";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Bot, Loader2, User } from "lucide-react";
import FlightResultsView from "./flight-results-view";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function AIChat({ initialQuery }: { initialQuery?: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [flightQuery, setFlightQuery] = useState<string | null>(null);
  const processedInitialQuery = useRef(false);

  useEffect(() => {
    if (initialQuery && !processedInitialQuery.current) {
      handleSendMessage(initialQuery);
      processedInitialQuery.current = true;
    }
  }, [initialQuery]);

  const handleSendMessage = async (messageContent?: string) => {
    const content = messageContent || input;
    if (!content.trim()) return;

    const userMessage: Message = { role: 'user', content };
    setMessages((prev) => [...prev, userMessage]);
    if (!messageContent) {
      setInput('');
    }
    setLoading(true);
    setFlightQuery(null);

    try {
      const conversationHistory = [...messages, userMessage].map(msg => `${msg.role}: ${msg.content}`).join('\n');
      const request: FlightBookingInput = {
        conversationHistory: conversationHistory,
      };
      
      const response = await flightBookingAssistant(request);
      
      const assistantMessage: Message = { role: 'assistant', content: response.reply };
      setMessages((prev) => [...prev, assistantMessage]);

      if (response.isFlightDetailsComplete && response.flightDetails) {
        const { destination, origin, dates, passengers } = response.flightDetails;
        const queryParts = [];
        if (destination) queryParts.push(`to ${destination}`);
        if (origin) queryParts.push(`from ${origin}`);
        if (dates) queryParts.push(`on ${dates}`);
        if (passengers) queryParts.push(`for ${passengers} people`);
        
        setFlightQuery(`Flights ${queryParts.join(' ')}`);
      }

    } catch (error) {
      const errorMessage: Message = { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' };
      setMessages((prev) => [...prev, errorMessage]);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-grow p-4 border rounded-lg mb-4">
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div key={index} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
              {message.role === 'assistant' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback><Bot size={20} /></AvatarFallback>
                </Avatar>
              )}
              <div className={`p-3 rounded-lg max-w-[75%] ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </div>
               {message.role === 'user' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback><User size={20} /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {loading && (
             <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback><Bot size={20} /></AvatarFallback>
                </Avatar>
                <div className="p-3 rounded-lg bg-muted">
                    <Loader2 className="h-5 w-5 animate-spin" />
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      
      {flightQuery && (
          <div className="mb-4">
              <FlightResultsView query={flightQuery} />
          </div>
      )}

      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !loading && handleSendMessage()}
          placeholder="e.g., I want to fly from SFO to JFK next week"
          disabled={loading}
        />
        <Button onClick={() => handleSendMessage()} disabled={loading}>
          Send
        </Button>
      </div>
    </div>
  );
}
