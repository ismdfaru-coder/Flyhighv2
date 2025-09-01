"use client";

import { useEffect, useState, useMemo } from 'react';
import { parseFlightQuery, type ParseFlightQueryOutput } from '@/ai/flows/parse-flight-query';
import { type Flight } from '@/types';
import FlightCard from '@/components/flight-card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from './ui/dropdown-menu';

const mockFlights: Flight[] = [
    { id: '1', airline: 'StarJet', airlineLogoUrl: 'https://picsum.photos/40/40?random=1', from: { code: 'SFO', airport: 'San Francisco', time: '08:00' }, to: { code: 'JFK', airport: 'New York JFK', time: '16:30' }, duration: '5h 30m', price: 342, stops: 0 },
    { id: '2', airline: 'AeroFly', airlineLogoUrl: 'https://picsum.photos/40/40?random=2', from: { code: 'SFO', airport: 'San Francisco', time: '10:15' }, to: { code: 'JFK', airport: 'New York JFK', time: '18:55' }, duration: '5h 40m', price: 298, stops: 0 },
    { id: '3', airline: 'CloudHopper', airlineLogoUrl: 'https://picsum.photos/40/40?random=3', from: { code: 'SFO', airport: 'San Francisco', time: '12:00' }, to: { code: 'JFK', airport: 'New York JFK', time: '22:30' }, duration: '7h 30m', price: 250, stops: 1 },
    { id: '4', airline: 'StarJet', airlineLogoUrl: 'https://picsum.photos/40/40?random=4', from: { code: 'SFO', airport: 'San Francisco', time: '14:30' }, to: { code: 'JFK', airport: 'New York JFK', time: '01:15', }, duration: '7h 45m', price: 275, stops: 1 },
    { id: '5', airline: 'AeroFly', airlineLogoUrl: 'https://picsum.photos/40/40?random=5', from: { code: 'SFO', airport: 'San Francisco', time: '22:00' }, to: { code: 'JFK', airport: 'New York JFK', time: '06:30' }, duration: '5h 30m', price: 410, stops: 0 },
];

export default function FlightResultsView({ query }: { query: string }) {
    const [parsedQuery, setParsedQuery] = useState<ParseFlightQueryOutput | null>(null);
    const [flights, setFlights] = useState<Flight[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [sort, setSort] = useState('price_asc');
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [isFetchingFlights, setIsFetchingFlights] = useState(false);

    useEffect(() => {
        if (!query) {
            setLoading(false);
            return;
        }

        const fetchQuery = async () => {
            setLoading(true);
            setError(null);
            setParsedQuery(null);
            setFlights([]);
            setIsConfirmed(false);
            try {
                const parsed = await parseFlightQuery({ query });
                setParsedQuery(parsed);
            } catch (err) {
                setError('Failed to parse query. Please try again.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchQuery();
    }, [query]);
    
    const handleConfirm = () => {
        setIsConfirmed(true);
        setIsFetchingFlights(true);
        // Simulate API call for flights
        setTimeout(() => {
            setFlights(mockFlights);
            setIsFetchingFlights(false);
        }, 1000);
    }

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
                default:
                    return a.price - b.price;
            }
        });
    }, [flights, sort]);


    if (loading) {
        return (
             <div className="container mx-auto max-w-4xl px-4 py-8">
                <Skeleton className="h-8 w-3/4 mb-4" />
                <Skeleton className="h-4 w-1/2 mb-8" />
                <Skeleton className="h-28 w-full rounded-lg mb-8" />
            </div>
        );
    }
    
    if (error) {
        return <Alert variant="destructive" className="m-8 max-w-2xl mx-auto"><Terminal className="h-4 w-4" /><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>;
    }

    if (!query) {
         return <div className="text-center py-20">Please go back and enter a search query.</div>
    }

    return (
        <div className="container mx-auto max-w-4xl px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Your Request: "{query}"</h1>
            </div>

            {parsedQuery && (
                <Alert className="mb-8 bg-card/50 backdrop-blur-sm">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>AI Analysis</AlertTitle>
                    <AlertDescription>
                        <p>Here's what I understood from your request:</p>
                        <ul className="list-disc pl-5 mt-2">
                            <li><strong>Destination:</strong> {parsedQuery.destination || 'Not specified'}</li>
                            <li><strong>Dates:</strong> {parsedQuery.dates || 'Not specified'}</li>
                            <li><strong>Other Details:</strong> {parsedQuery.otherDetails || 'None'}</li>
                        </ul>
                    </AlertDescription>
                    {!isConfirmed && (
                         <div className="mt-4 flex gap-4">
                            <Button onClick={handleConfirm}>Yes, find flights</Button>
                            <Button variant="ghost">Edit details</Button>
                        </div>
                    )}
                </Alert>
            )}
            
            {(isFetchingFlights) && (
                <div className="space-y-4">
                     <div className="flex justify-between items-center mb-4">
                        <Skeleton className="h-5 w-24" />
                        <Skeleton className="h-9 w-32" />
                    </div>
                    {[...Array(3)].map((_, i) => (
                        <Skeleton key={i} className="h-40 w-full rounded-lg" />
                    ))}
                </div>
            )}

            {isConfirmed && !isFetchingFlights && (
                <>
                    <div className="flex justify-between items-center mb-4">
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

                    <div className="space-y-4">
                        {sortedFlights.length > 0 ? (
                            sortedFlights.map(flight => <FlightCard key={flight.id} flight={flight} />)
                        ) : (
                            <p>No flights found for your query.</p>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}
