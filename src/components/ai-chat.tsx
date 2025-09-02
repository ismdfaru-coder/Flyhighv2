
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

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const mockFlights: Flight[] = [
    { id: '1', airline: 'British Airways', airlineLogoUrl: 'https://picsum.photos/40/40?random=1', from: { code: 'EDI', airport: 'Edinburgh', time: '09:15' }, to: { code: 'MAA', airport: 'Chennai', time: '03:30' }, duration: '13h 45m', price: 607, stops: 1, stopDetails: '1h 50m LHR', emissions: { co2: 564, comparison: '-15% emissions' }, ecoFriendly: true },
    { id: '2', airline: 'Lufthansa', airlineLogoUrl: 'https://picsum.photos/40/40?random=2', from: { code: 'EDI', airport: 'Edinburgh', time: '06:15' }, to: { code: 'MAA', airport: 'Chennai', time: '12:10' }, duration: '13h 25m', price: 678, stops: 1, stopDetails: '1h 55m FRA', emissions: { co2: 677, comparison: 'Avg emissions' } },
    { id: '3', airline: 'Qatar Airways', airlineLogoUrl: 'https://picsum.photos/40/40?random=3', from: { code: 'EDI', airport: 'Edinburgh', time: '07:55' }, to: { code: 'MAA', airport: 'Chennai', time: '02:50' }, duration: '14h 25m', price: 663, stops: 1, stopDetails: '3h DOH', emissions: { co2: 596, comparison: '-9% emissions' } },
    { id: '4', airline: 'Qatar Airways', airlineLogoUrl: 'https://picsum.photos/40/40?random=4', from: { code: 'EDI', airport: 'Edinburgh', time: '15:10' }, to: { code: 'MAA', airport: 'Chennai', time: '02:50' }, duration: '31h 10m', price: 622, stops: 1, stopDetails: '19h 45m DOH', emissions: { co2: 507, comparison: '-22% emissions' } },
    { id: '5', airline: 'British Airways', airlineLogoUrl: 'https://picsum.photos/40/40?random=5', from: { code: 'EDI', airport: 'Edinburgh', time: '19:15' }, to: { code: 'MAA', airport: 'Chennai', time: '03:30' }, duration: '27h 45m', price: 660, stops: 1, stopDetails: 'Change of airport', emissions: { co2: 587, comparison: '-10% emissions' } },
];

export function AIChat({ initialQuery }: { initialQuery?: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [flightQuery, setFlightQuery] = useState<string | null>(null);
  const processedInitialQuery = useRef(false);
  const [showFlightResults, setShowFlightResults] = useState(false);
  const [showViewFlightsButton, setShowViewFlightsButton] = useState(false);

  useEffect(() => {
    if (initialQuery && !processedInitialQuery.current) {
      handleSendMessage(initialQuery);
      processedInitialQuery.current = true;
    }
  }, [initialQuery]);

  const handleSendMessage = async (messageContent?: string) => {
    const content = messageContent || input;
    if (!content.trim()) return;

    setShowViewFlightsButton(false);
    let currentMessages = messages;
    if (!messageContent || !processedInitialQuery.current) {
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
        setShowViewFlightsButton(true);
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
              <div className={`p-3 rounded-lg max-w-[75%] whitespace-pre-wrap ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                {message.content}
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
      
      {showViewFlightsButton && (
          <div className="mb-4 text-center">
              <Button onClick={() => setShowFlightResults(!showFlightResults)}>
                {showFlightResults ? 'Hide Results' : 'View All Flights'}
              </Button>
          </div>
      )}

      {showFlightResults && flightQuery && (
        <div className="mt-6 border-t pt-6">
            <h2 className="text-2xl font-bold text-center mb-4">Available Flights</h2>
            <FlightResultsView query={flightQuery} isPopup={true} />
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
