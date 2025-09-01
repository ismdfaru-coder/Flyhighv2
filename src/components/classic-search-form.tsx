"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, MapPin, Users, ArrowRight } from "lucide-react";
import { DateRange } from "react-day-picker";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ClassicSearchForm() {
  const router = useRouter();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [passengers, setPassengers] = useState('2');
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(),
    to: new Date(new Date().setDate(new Date().getDate() + 7)),
  });
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const queryParts = [];
    if (to) queryParts.push(`to ${to}`);
    if (from) queryParts.push(`from ${from}`);
    if (date?.from) {
      const fromDate = format(date.from, "MMM d");
      if (date.to) {
        const toDate = format(date.to, "MMM d");
        queryParts.push(`from ${fromDate} to ${toDate}`);
      } else {
        queryParts.push(`on ${fromDate}`);
      }
    }
    if (passengers) queryParts.push(`for ${passengers} people`);
    
    const query = `Flights ${queryParts.join(' ')}`;
    router.push(`/flights?q=${encodeURIComponent(query)}`);
  }

  return (
    <form onSubmit={handleSearch} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="from">From</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input id="from" placeholder="Departure airport" className="pl-10" value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="to">To</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input id="to" placeholder="Destination airport" className="pl-10" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="dates">Dates</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                id="dates"
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date?.from ? (
                  date.to ? (
                    <>
                      {format(date.from, "LLL dd, y")} -{" "}
                      {format(date.to, "LLL dd, y")}
                    </>
                  ) : (
                    format(date.from, "LLL dd, y")
                  )
                ) : (
                  <span>Pick a date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={date?.from}
                selected={date}
                onSelect={setDate}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
        </div>
        <div className="space-y-2">
          <Label htmlFor="passengers">Passengers</Label>
           <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input id="passengers" type="number" placeholder="2" className="pl-10" value={passengers} onChange={(e) => setPassengers(e.target.value)} />
          </div>
        </div>
      </div>
      
      <Button type="submit" className="w-full" size="lg">
        Search Flights
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </form>
  );
}
