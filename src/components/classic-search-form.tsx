"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, MapPin, Users, ArrowRight, ArrowLeftRight, Minus, Plus } from "lucide-react";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";

export function ClassicSearchForm() {
  const router = useRouter();
  const [tripType, setTripType] = useState("round-trip");
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [flightClass, setFlightClass] = useState("economy");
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
      if (date.to && tripType === 'round-trip') {
        const toDate = format(date.to, "MMM d");
        queryParts.push(`from ${fromDate} to ${toDate}`);
      } else {
        queryParts.push(`on ${fromDate}`);
      }
    }
    if (passengers > 0) queryParts.push(`for ${passengers} people`);
    
    const query = `Flights ${queryParts.join(' ')}`;
    router.push(`/flights?q=${encodeURIComponent(query)}`);
  }

  const handleDateSelect = (selectedDate: DateRange | Date | undefined) => {
    if (tripType === 'one-way') {
      setDate({ from: selectedDate as Date, to: undefined });
    } else {
      setDate(selectedDate as DateRange | undefined);
    }
  };

  return (
    <form onSubmit={handleSearch} className="space-y-6">
      <RadioGroup value={tripType} onValueChange={setTripType} className="flex items-center space-x-2">
        <RadioGroupItem value="one-way" id="one-way" className="sr-only" />
        <Label htmlFor="one-way" className={cn("px-4 py-2 rounded-full cursor-pointer", tripType === 'one-way' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>One-way</Label>
        <RadioGroupItem value="round-trip" id="round-trip" className="sr-only" />
        <Label htmlFor="round-trip" className={cn("px-4 py-2 rounded-full cursor-pointer", tripType === 'round-trip' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>Round-trip</Label>
        <RadioGroupItem value="multi-city" id="multi-city" className="sr-only" />
        <Label htmlFor="multi-city" className={cn("px-4 py-2 rounded-full cursor-pointer", tripType === 'multi-city' ? 'bg-muted text-muted-foreground' : 'bg-muted')}>Multi-city</Label>
      </RadioGroup>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
        <div className="md:col-span-2">
          <Label htmlFor="from">From</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input id="from" placeholder="Departure airport" className="pl-10" value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
        </div>
        <div className="flex items-end justify-center">
            <Button variant="outline" size="icon" type="button" onClick={() => { setFrom(to); setTo(from); }}>
                <ArrowLeftRight className="h-4 w-4" />
            </Button>
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="to">To</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input id="to" placeholder="Destination airport" className="pl-10" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Dates</Label>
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
                  tripType === 'round-trip' && date.to ? (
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
                mode={tripType === 'round-trip' ? 'range' : 'single'}
                defaultMonth={date?.from}
                selected={tripType === 'one-way' ? date?.from : date}
                onSelect={handleDateSelect}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
        </div>
        <div className="grid grid-cols-2 gap-2">
            <div>
                <Label>Passengers</Label>
                 <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start font-normal">
                            <Users className="mr-2 h-4 w-4" />
                            {passengers} Adult{passengers > 1 ? 's' : ''}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-56">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <Label>Adults</Label>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => setPassengers(p => Math.max(1, p - 1))} type="button"><Minus className="h-4 w-4" /></Button>
                                    <span>{passengers}</span>
                                    <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => setPassengers(p => p + 1)} type="button"><Plus className="h-4 w-4" /></Button>
                                </div>
                            </div>
                        </div>
                    </PopoverContent>
                 </Popover>
            </div>
            <div>
                <Label>Class</Label>
                 <Select value={flightClass} onValueChange={setFlightClass}>
                    <SelectTrigger>
                        <SelectValue placeholder="Class" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="economy">Economy</SelectItem>
                        <SelectItem value="premium-economy">Premium Economy</SelectItem>
                        <SelectItem value="business">Business</SelectItem>
                        <SelectItem value="first">First</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
            <Checkbox id="direct-flights" />
            <Label htmlFor="direct-flights">Direct flights only</Label>
        </div>
        <Button type="submit" size="lg">
            Search Flights
            <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
