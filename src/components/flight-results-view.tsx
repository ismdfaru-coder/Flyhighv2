
"use client";

import { useEffect, useState, useMemo } from 'react';
import { parseFlightQuery, type ParseFlightQueryOutput } from '@/ai/flows/parse-flight-query';
import { type Flight } from '@/types';
import FlightCard from '@/components/flight-card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, ArrowDownUp, Bell, Info, Leaf, BarChart, CalendarDays, Grid, List } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { FlightFilters } from './flight-filters';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

const mockFlights: Flight[] = [
    { id: '1', airline: 'British Airways', airlineLogoUrl: 'https://picsum.photos/40/40?random=1', from: { code: 'EDI', airport: 'Edinburgh', time: '09:15' }, to: { code: 'MAA', airport: 'Chennai', time: '03:30' }, duration: '13h 45m', price: 607, stops: 1, stopDetails: '1h 50m LHR', emissions: { co2: 564, comparison: '-15% emissions' }, ecoFriendly: true },
    { id: '2', airline: 'Lufthansa', airlineLogoUrl: 'https://picsum.photos/40/40?random=2', from: { code: 'EDI', airport: 'Edinburgh', time: '06:15' }, to: { code: 'MAA', airport: 'Chennai', time: '12:10' }, duration: '13h 25m', price: 678, stops: 1, stopDetails: '1h 55m FRA', emissions: { co2: 677, comparison: 'Avg emissions' } },
    { id: '3', airline: 'Qatar Airways', airlineLogoUrl: 'https://picsum.photos/40/40?random=3', from: { code: 'EDI', airport: 'Edinburgh', time: '07:55' }, to: { code: 'MAA', airport: 'Chennai', time: '02:50' }, duration: '14h 25m', price: 663, stops: 1, stopDetails: '3h DOH', emissions: { co2: 596, comparison: '-9% emissions' } },
    { id: '4', airline: 'Qatar Airways', airlineLogoUrl: 'https://picsum.photos/40/40?random=4', from: { code: 'EDI', airport: 'Edinburgh', time: '15:10' }, to: { code: 'MAA', airport: 'Chennai', time: '02:50' }, duration: '31h 10m', price: 622, stops: 1, stopDetails: '19h 45m DOH', emissions: { co2: 507, comparison: '-22% emissions' } },
    { id: '5', airline: 'British Airways', airlineLogoUrl: 'https://picsum.photos/40/40?random=5', from: { code: 'EDI', airport: 'Edinburgh', time: '19:15' }, to: { code: 'MAA', airport: 'Chennai', time: '03:30' }, duration: '27h 45m', price: 660, stops: 1, stopDetails: 'Change of airport', emissions: { co2: 587, comparison: '-10% emissions' } },
];

interface FlightResultsViewProps {
    query: string;
    isPopup?: boolean;
    layout?: 'list' | 'grid' | 'detailed';
}

export default function FlightResultsView({ query, isPopup = false, layout = 'list' }: FlightResultsViewProps) {
    const [parsedQuery, setParsedQuery] = useState<ParseFlightQueryOutput | null>(null);
    const [flights, setFlights] = useState<Flight[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [sort, setSort] = useState('best');
    const [activeTab, setActiveTab] = useState('best');

    useEffect(() => {
        if (!query) {
            setLoading(false);
            return;
        }

        const fetchQueryAndFlights = async () => {
            setLoading(true);
            setError(null);
            setParsedQuery(null);
            setFlights([]);
            try {
                const parsed = await parseFlightQuery({ query });
                setParsedQuery(parsed);
                setTimeout(() => {
                    setFlights(mockFlights);
                }, 1000);
            } catch (err) {
                setError('Failed to parse query. Please try again.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchQueryAndFlights();
    }, [query]);
    
    const sortedFlights = useMemo(() => {
        return [...flights].sort((a, b) => {
            switch (sort) {
                case 'price_asc':
                    return a.price - b.price;
                case 'price_desc':
                    return b.price - a.price;
                case 'duration_asc':
                    const durationA = parseInt(a.duration.split('h')[0]) * 60 + parseInt(a.duration.split(' ')[1].replace('m', ''));
                    const durationB = parseInt(b.duration.split('h')[0]) * 60 + parseInt(b.duration.split(' ')[1].replace('m', ''));
                    return durationA - durationB;
                case 'best':
                    return (a.price / 100 + parseInt(a.duration.split('h')[0])) - (b.price / 100 + parseInt(b.duration.split('h')[0]));
                default:
                    return a.price - b.price;
            }
        });
    }, [flights, sort]);

    const cheapestFlight = useMemo(() => [...flights].sort((a,b) => a.price - b.price)[0], [flights]);


    if (loading) {
        return (
             <div className="space-y-4 mt-8">
                 <div className="flex justify-between items-center mb-4">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-9 w-32" />
                </div>
                {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} className="h-20 w-full rounded-lg" />
                ))}
            </div>
        );
    }
    
    if (error) {
        return <Alert variant="destructive" className="m-8 max-w-2xl mx-auto"><Terminal className="h-4 w-4" /><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>;
    }

    if (!query && !isPopup) {
         return <div className="text-center py-20">Please go back and enter a search query.</div>
    }

    if(layout === 'detailed') {
        return (
            <div className="bg-background rounded-lg">
                <FlightFilters />
                <div className="p-4">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList className="grid w-full grid-cols-2 mb-4">
                            <TabsTrigger value="best">Best</TabsTrigger>
                            <TabsTrigger value="cheapest">Cheapest from £{cheapestFlight?.price}</TabsTrigger>
                        </TabsList>
                    </Tabs>

                    <div>
                        <h3 className="font-bold mb-2">Top departing flights</h3>
                        <p className="text-xs text-muted-foreground mb-4 flex items-center">
                            Ranked based on price and convenience <Info className="h-3 w-3 ml-1" />
                        </p>
                    </div>

                    <div className="space-y-2 mb-4">
                        {sortedFlights.slice(0, 3).map(flight => <FlightCard key={flight.id} flight={flight} layout="detailed" />)}
                    </div>
                    
                    <Card className="p-4 flex items-center justify-between mb-4">
                         <div className="flex items-center gap-2 text-sm">
                             <Bell className="h-5 w-5 text-primary" />
                             <span>Track prices</span>
                             <Badge variant="outline" className="text-xs">Sep 16 - Oct 8</Badge>
                             <Badge variant="outline" className="text-xs">Any dates</Badge>
                         </div>
                         <div className="flex items-center gap-4 text-sm">
                             <Button variant="ghost"><Grid className="h-4 w-4 mr-2" /> Date grid</Button>
                             <Button variant="ghost"><BarChart className="h-4 w-4 mr-2" /> Price graph</Button>
                         </div>
                    </Card>

                     <div>
                        <h3 className="font-bold mb-2">Other departing flights</h3>
                    </div>
                     <div className="space-y-2 mb-4">
                        {sortedFlights.slice(3).map(flight => <FlightCard key={flight.id} flight={flight} layout="detailed" />)}
                    </div>

                    <Button variant="outline" className="w-full">View more flights</Button>
                </div>
            </div>
        )
    }

    const containerClasses = isPopup ? "" : "container mx-auto max-w-7xl px-4 py-8";

    return (
        <div className={!isPopup ? containerClasses : ""}>
            <div className="h-full flex flex-col">
                <div className="flex justify-between items-center mb-4 shrink-0">
                    <div className="text-sm text-muted-foreground">
                        {sortedFlights.length} results found.
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline">Sort by</Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
                                <DropdownMenuRadioItem value="price_asc">Price: Low to High</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="price_desc">Price: High to Low</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="duration_asc">Duration: Shortest</DropdownMenuRadioItem>
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div className={cn(
                    "overflow-y-auto",
                    layout === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-4'
                )}>
                    {sortedFlights.length > 0 ? (
                        sortedFlights.map(flight => <FlightCard key={flight.id} flight={flight} layout={layout} />)
                    ) : (
                        <p>No flights found for your query.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
