
"use client";

import { useEffect, useState, useMemo } from 'react';
import { parseFlightQuery, type ParseFlightQueryOutput } from '@/ai/flows/parse-flight-query';
import { type Flight } from '@/types';
import FlightCard from '@/components/flight-card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Bell } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

const mockFlights: Flight[] = [
    { id: '1', provider: 'Emirates', legs: [{ airline: 'Emirates', airlineLogoUrl: 'https://picsum.photos/40/40?random=1', departureTime: '14:35', arrivalTime: '08:05', duration: '13h 30m', stops: '1 stop' }, { airline: 'Emirates', airlineLogoUrl: 'https://picsum.photos/40/40?random=1', departureTime: '04:00', arrivalTime: '12:45', duration: '12h 15m', stops: '1 stop' }], price: 843, from: { code: 'GLA', time: '14:35', airport: 'Glasgow' }, to: { code: 'MAA', time: '08:05', airport: 'Chennai' }, duration: '13h 30m', stops: 1, stopDetails: '1 stop' },
    { id: '2', provider: 'Wizz Air', legs: [{ airline: 'Wizz Air', airlineLogoUrl: 'https://picsum.photos/40/40?random=2', departureTime: '06:55', arrivalTime: '03:30', duration: '16h 05m', stops: '1 stop' }, { airline: 'Wizz Air', airlineLogoUrl: 'https://picsum.photos/40/40?random=2', departureTime: '05:35', arrivalTime: '15:35', duration: '14h 30m', stops: '1 stop' }], price: 553, from: { code: 'GLA', time: '06:55', airport: 'Glasgow' }, to: { code: 'MAA', time: '03:30', airport: 'Chennai' }, duration: '16h 05m', stops: 1, stopDetails: '1 stop' },
    { id: '3', provider: 'Lufthansa', legs: [{ airline: 'Lufthansa', airlineLogoUrl: 'https://picsum.photos/40/40?random=3', departureTime: '06:10', arrivalTime: '00:10', duration: '13h 30m', stops: '1 stop' }, { airline: 'Lufthansa', airlineLogoUrl: 'https://picsum.photos/40/40?random=3', departureTime: '01:55', arrivalTime: '12:25', duration: '15h 00m', stops: '1 stop' }], price: 674, from: { code: 'GLA', time: '06:10', airport: 'Glasgow' }, to: { code: 'MAA', time: '00:10', airport: 'Chennai' }, duration: '13h 30m', stops: 1, stopDetails: '1 stop' },
];

interface FlightResultsViewProps {
    query: string;
    layout?: 'list' | 'grid';
}

export default function FlightResultsView({ query, layout = 'list' }: FlightResultsViewProps) {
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
                // In a real app, you'd fetch flights based on the parsed query
                const parsed = await parseFlightQuery({ query });
                setParsedQuery(parsed);
                setTimeout(() => {
                    setFlights(mockFlights);
                }, 1000);
            } catch (err) {
                setError('Failed to parse query or fetch flights. Please try again.');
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
                default:
                    return (a.price / 100 + parseInt(a.duration.split('h')[0])) - (b.price / 100 + parseInt(b.duration.split('h')[0]));
            }
        });
    }, [flights, sort]);

    const cheapestFlight = useMemo(() => [...flights].sort((a,b) => a.price - b.price)[0], [flights]);
    const fastestFlight = useMemo(() => {
        return [...flights].sort((a,b) => {
            const durationA = parseInt(a.duration.split('h')[0]) * 60 + parseInt(a.duration.split(' ')[1].replace('m', ''));
            const durationB = parseInt(b.duration.split('h')[0]) * 60 + parseInt(b.duration.split(' ')[1].replace('m', ''));
            return durationA - durationB;
        })[0];
    }, [flights]);


    if (loading) {
        return (
             <div className="space-y-4 p-4">
                 <div className="flex justify-between items-center mb-4">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-9 w-32" />
                </div>
                {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} className="h-28 w-full rounded-lg" />
                ))}
            </div>
        );
    }
    
    if (error) {
        return <Alert variant="destructive" className="m-8 max-w-2xl mx-auto"><Terminal className="h-4 w-4" /><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>;
    }

    if (!query) {
         return <div className="text-center py-20">Please go back and enter a search query.</div>
    }
    
    const containerClasses = layout === 'grid' ? "p-4" : "container mx-auto max-w-7xl px-4 py-8";

    return (
        <div className={containerClasses}>
            {layout === 'grid' && (
                <div className="flex items-center justify-between mb-4">
                    <Button variant="outline"><Bell className="mr-2 h-4 w-4" /> Get Price Alerts</Button>
                    <p className="text-sm text-muted-foreground">{flights.length} of {flights.length * 20} results</p>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost">Sort by: Best <span className="text-muted-foreground ml-1">£{cheapestFlight?.price}</span></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
                                <DropdownMenuRadioItem value="best">Best</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="price_asc">Cheapest</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="duration_asc">Fastest</DropdownMenuRadioItem>
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            )}
             {layout === 'grid' ? (
                 <div className="space-y-4">
                    <Tabs defaultValue="best" className="w-full">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="best">Best <span className="font-normal text-muted-foreground ml-1">£{cheapestFlight?.price}</span></TabsTrigger>
                            <TabsTrigger value="cheapest">Cheapest <span className="font-normal text-muted-foreground ml-1">£{cheapestFlight?.price}</span></TabsTrigger>
                            <TabsTrigger value="fastest">Fastest <span className="font-normal text-muted-foreground ml-1">£{fastestFlight?.price}</span></TabsTrigger>
                        </TabsList>
                    </Tabs>
                    {sortedFlights.map(flight => <FlightCard key={flight.id} flight={flight} layout="grid" />)}
                 </div>
            ) : (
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
            )}
        </div>
    );
}

