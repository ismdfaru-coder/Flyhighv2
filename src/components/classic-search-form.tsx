
"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, ArrowLeftRight, Users, Minus, Plus, ChevronDown, Edit } from "lucide-react";
import { DateRange } from "react-day-picker";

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
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";


interface ClassicSearchFormProps {
  onSearch: (query: string) => void;
  isSearchActive: boolean;
  onEdit: () => void;
}

export function ClassicSearchForm({ onSearch, isSearchActive, onEdit }: ClassicSearchFormProps) {
  const [tripType, setTripType] = useState("round-trip");
  const [from, setFrom] = useState('Glasgow, United Kingdom');
  const [to, setTo] = useState('Chennai, India');
  const [passengers, setPassengers] = useState(1);
  const [flightClass, setFlightClass] = useState("economy");
  const [directOnly, setDirectOnly] = useState(false);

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
    if (directOnly) queryParts.push('direct');
    
    const query = `Flights ${queryParts.join(' ')}`;
    onSearch(query);
  }

  const handleDateSelect = (selectedDate: DateRange | undefined) => {
    if (tripType === 'one-way' && selectedDate) {
        setDate({ from: selectedDate.from, to: undefined });
    } else {
      setDate(selectedDate);
    }
  };

  if (isSearchActive) {
    return (
        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
                <p className="font-semibold text-lg">{from} to {to}</p>
                <p className="text-sm text-muted-foreground">
                    {date?.from ? format(date.from, 'MMM d') : ''}
                    {tripType === 'round-trip' && date?.to ? ` - ${format(date.to, 'MMM d')}` : ''}
                    {' · '}
                    {passengers} Adult{passengers > 1 ? 's' : ''}
                    {' · '}
                    <span className="capitalize">{flightClass}</span>
                </p>
            </div>
            <Button onClick={onEdit} variant="outline">
                <Edit className="mr-2 h-4 w-4" />
                Edit Search
            </Button>
        </div>
    );
  }

  return (
    <form onSubmit={handleSearch} className="space-y-6">
      <RadioGroup value={tripType} onValueChange={(value) => { setTripType(value); if (value === 'one-way') setDate(d => (d ? {...d, to: undefined} : { from: new Date(), to: undefined })); }} className="flex items-center space-x-2">
        <RadioGroupItem value="one-way" id="one-way" className="sr-only" />
        <Label htmlFor="one-way" className={cn("px-4 py-2 rounded-full cursor-pointer", tripType === 'one-way' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>One-way</Label>
        <RadioGroupItem value="round-trip" id="round-trip" className="sr-only" />
        <Label htmlFor="round-trip" className={cn("px-4 py-2 rounded-full cursor-pointer", tripType === 'round-trip' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>Round-trip</Label>
        <RadioGroupItem value="multi-city" id="multi-city" className="sr-only" />
        <Label htmlFor="multi-city" className={cn("px-4 py-2 rounded-full cursor-pointer", tripType === 'multi-city' ? 'bg-muted text-muted-foreground' : 'bg-muted')}>Multi-city</Label>
      </RadioGroup>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2 bg-muted p-1 rounded-md">
            <div className="relative">
                <Label htmlFor="from" className="absolute -top-2 left-2 bg-muted px-1 text-xs text-muted-foreground">From</Label>
                <Input id="from" placeholder="Departure" className="bg-transparent border-0" value={from} onChange={(e) => setFrom(e.target.value)} />
            </div>
             <Button variant="ghost" size="icon" type="button" onClick={() => { setFrom(to); setTo(from); }} className="mx-auto">
                <ArrowLeftRight className="h-4 w-4" />
            </Button>
            <div className="relative">
                 <Label htmlFor="to" className="absolute -top-2 left-2 bg-muted px-1 text-xs text-muted-foreground">To</Label>
                <Input id="to" placeholder="Destination" className="bg-transparent border-0" value={to} onChange={(e) => setTo(e.target.value)} />
            </div>
        </div>
        <div className="lg:col-span-2">
            <Popover>
                <PopoverTrigger asChild>
                    <div className="grid grid-cols-2 items-center bg-muted p-1 rounded-md h-full">
                        <div className="relative text-center cursor-pointer p-2 rounded-sm">
                            <p className="absolute -top-2 left-2 bg-muted px-1 text-xs text-muted-foreground">Depart</p>
                            <p className="font-semibold">{date?.from ? format(date.from, 'E, dd MMM yyyy') : 'Select date'}</p>
                        </div>
                        <div className={cn("relative text-center cursor-pointer p-2 rounded-sm", tripType === 'one-way' && 'text-muted-foreground')}>
                            <p className="absolute -top-2 left-2 bg-muted px-1 text-xs text-muted-foreground">Return</p>
                            <p className="font-semibold">{tripType === 'round-trip' && date?.to ? format(date.to, 'E, dd MMM yyyy') : (tripType === 'one-way' ? '' : 'Select date')}</p>
                        </div>
                    </div>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        initialFocus
                        mode={tripType === 'round-trip' ? 'range' : 'single'}
                        defaultMonth={date?.from}
                        selected={tripType === 'one-way' ? date?.from : date}
                        onSelect={(day) => handleDateSelect(day as DateRange | undefined)}
                        numberOfMonths={2}
                    />
                </PopoverContent>
            </Popover>
        </div>
        <Button type="submit" size="lg" className="lg:col-span-1 h-full text-lg">
            Search
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center space-x-2">
            <Checkbox id="direct-flights" checked={directOnly} onCheckedChange={(checked) => setDirectOnly(Boolean(checked))} />
            <Label htmlFor="direct-flights">Direct flights only</Label>
        </div>

        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" className="text-muted-foreground">
                    {passengers} Adult{passengers > 1 ? 's' : ''}
                    <ChevronDown className="ml-2 h-4 w-4" />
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

        <Select value={flightClass} onValueChange={setFlightClass}>
            <SelectTrigger className="w-auto border-0 text-muted-foreground focus:ring-0">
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
    </form>
  );
}
