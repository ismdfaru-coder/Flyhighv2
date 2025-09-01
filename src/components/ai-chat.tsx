
"use client";

import { useEffect, useState, useRef } from "react";
import { flightBookingAssistant, type FlightBookingInput } from "@/ai/flows/flight-booking-assistant";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Bot, Loader2, User } from "lucide-react";
import FlightResultsView from "./flight-results-view";
import { type Flight } from "@/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const mockFlights: Flight[] = [
    { id: '1', airline: 'StarJet', airlineLogoUrl: 'https://picsum.photos/40/40?random=1', from: { code: 'SFO', airport: 'San Francisco', time: '08:00' }, to: { code: 'JFK', airport: 'New York JFK', time: '16:30' }, duration: '5h 30m', price: 342, stops: 0 },
    { id: '2', airline: 'AeroFly', airlineLogoUrl: 'https://picsum.photos/40/40?random=2', from: { code: 'SFO', airport: 'San Francisco', time: '10:15' }, to: { code: 'JFK', airport: 'New York JFK', time: '18:55' }, duration: '5h 40m', price: 298, stops: 0 },
    { id: '3', airline: 'CloudHopper', airlineLogoUrl: 'https://picsum.photos/40/40?random=3', from: { code: 'SFO', airport: 'San Francisco', time: '12:00' }, to: { code: 'JFK', airport: 'New York JFK', time: '22:30' }, duration: '7h 30m', price: 250, stops: 1 },
    { id: '4', airline: 'StarJet', airlineLogoUrl: 'https://picsum.photos/40/40?random=4', from: { code: 'SFO', airport: 'San Francisco', time: '14:30' }, to: { code: 'JFK', airport: 'New York JFK', time: '01:15', }, duration: '7h 45m', price: 275, stops: 1 },
    { id: '5', airline: 'AeroFly', airlineLogoUrl: 'https://picsum.photos/40/40?random=5', from: { code: 'SFO', airport: 'San Francisco', time: '22:00' }, to: { code: 'JFK', airport: 'New York JFK', time: '06:30' }, duration: '5h 30m', price: 410, stops: 0 },
];

export function AIChat({ initialQuery }: { initialQuery?: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [flightQuery, setFlightQuery] = useState<string | null>(null);
  const processedInitialQuery = useRef(false);
  const [showResultsPopup, setShowResultsPopup] = useState(false);

  useEffect(() => {
    if (initialQuery && !processedInitialQuery.current) {
      handleSendMessage(initialQuery);
      processedInitialQuery.current = true;
    }
  }, [initialQuery]);

  const handleSendMessage = async (messageContent?: string) => {
    const content = messageContent || input;
    if (!content.trim()) return;

    let currentMessages = messages;
    if (messageContent !== initialQuery || !processedInitialQuery.current) {
      const userMessage: Message = { role: 'user', content };
      setMessages((prev) => [...prev, userMessage]);
      currentMessages = [...messages, userMessage];
    }
    
    if (!messageContent) {
      setInput('');
    }
    setLoading(true);

    try {
      const conversationHistory = currentMessages.map(msg => `${msg.role}: ${msg.content}`).join('\n');
      
      let request: FlightBookingInput = {
        conversationHistory: conversationHistory,
      };
      
      let response = await flightBookingAssistant(request);
      
      if (response.isFlightDetailsComplete && response.flightDetails) {
        const { destination, origin, dates, passengers } = response.flightDetails;
        const queryParts = [];
        if (destination) queryParts.push(`to ${destination}`);
        if (origin) queryParts.push(`from ${origin}`);
        if (dates) queryParts.push(`on ${dates}`);
        if (passengers) queryParts.push(`for ${passengers} people`);
        
        const newFlightQuery = `Flights ${queryParts.join(' ')}`;
        setFlightQuery(newFlightQuery);

        // Second call to AI with flight data for analysis
        const analysisRequest: FlightBookingInput = {
            conversationHistory: `${conversationHistory}\nassistant: ${response.reply}`,
            availableFlights: mockFlights,
        };
        response = await flightBookingAssistant(analysisRequest);
      }

      const assistantMessage: Message = { role: 'assistant', content: response.reply };
      setMessages((prev) => [...prev, assistantMessage]);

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
          <div className="mb-4 text-center">
              <Dialog open={showResultsPopup} onOpenChange={setShowResultsPopup}>
                <DialogTrigger asChild>
                    <Button>View All Flights</Button>
                </DialogTrigger>
                <DialogContent className="max-w-7xl h-[90vh]">
                    <DialogHeader>
                        <DialogTitle>Available Flights</DialogTitle>
                    </DialogHeader>
                    <FlightResultsView query={flightQuery} isPopup={true} />
                </DialogContent>
              </Dialog>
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
