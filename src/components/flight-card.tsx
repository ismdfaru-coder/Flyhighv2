
import Image from 'next/image';
import { ArrowRight, PlaneTakeoff, PlaneLanding, Heart, Info } from 'lucide-react';
import { type Flight, type FlightLeg } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Badge } from './ui/badge';

interface FlightCardProps {
    flight: Flight;
    layout?: 'list' | 'grid';
}

const FlightLegRow = ({ leg }: { leg: FlightLeg }) => (
    <div className="flex items-center gap-4 text-sm">
        <Image
            src={leg.airlineLogoUrl}
            alt={`${leg.airline} logo`}
            width={24}
            height={24}
            className="rounded-full"
            data-ai-hint="airline logo"
        />
        <div className="flex-1 grid grid-cols-3 items-center">
            <div className="font-semibold">{leg.departureTime}</div>
            <div className="text-center text-muted-foreground">{leg.duration}</div>
            <div className="font-semibold text-right">{leg.arrivalTime}</div>
        </div>
        <div className="w-24 text-right text-muted-foreground">{leg.stops} stop</div>
    </div>
);


export default function FlightCard({ flight, layout = 'list' }: FlightCardProps) {
  if (layout === 'grid') {
    return (
        <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-4 flex flex-col md:flex-row items-center gap-4">
                <div className="flex-1 w-full space-y-2">
                    {flight.legs.map((leg, index) => (
                         <FlightLegRow key={index} leg={leg} />
                    ))}
                </div>
                <Separator orientation="vertical" className="h-16 hidden md:block" />
                <div className="w-full md:w-48 flex flex-row md:flex-col items-center justify-between md:justify-center md:text-right gap-2 pt-4 md:pt-0 border-t md:border-t-0">
                    <div className="text-left md:text-right">
                        <p className="text-xl font-bold">£{flight.price}</p>
                        <p className="text-xs text-muted-foreground">{flight.provider}</p>
                    </div>
                    <Button>
                        Select <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
                <Button variant="ghost" size="icon" className="absolute top-2 right-2">
                    <Heart className="h-5 w-5 text-muted-foreground" />
                </Button>
            </CardContent>
        </Card>
    );
  }
  
  return (
    <Card className={cn("hover:shadow-lg transition-shadow duration-300")}>
      <CardContent className={cn(
        "p-4 items-center gap-4", 
        'grid grid-cols-1 md:grid-cols-5'
      )}>
        <div className={cn(
            "flex items-center gap-4",
            'col-span-1'
        )}>
          <Image
            src={flight.legs[0].airlineLogoUrl}
            alt={`${flight.legs[0].airline} logo`}
            data-ai-hint="airline logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <div>
            <p className="font-semibold text-foreground">{flight.legs[0].airline}</p>
            <p className="text-xs text-muted-foreground">Economy</p>
          </div>
        </div>

        <div className={cn(
            "flex items-center justify-between",
            'col-span-1 md:col-span-3'
        )}>
          <div className="text-center">
            <p className="text-xl font-bold text-foreground">{flight.from.time}</p>
            <p className="text-sm text-muted-foreground">{flight.from.code}</p>
          </div>
          
          <div className="flex-grow flex items-center justify-center text-center mx-4">
             <PlaneTakeoff className="w-5 h-5 text-muted-foreground"/>
             <div className="flex-grow border-t border-dashed mx-2"></div>
             <div className="text-center">
                <p className="text-sm font-medium text-foreground">{flight.duration}</p>
                <p className="text-xs text-muted-foreground">{flight.stops > 0 ? `${flight.stops} stop` : 'Non-stop'}</p>
             </div>
             <div className="flex-grow border-t border-dashed mx-2"></div>
             <PlaneLanding className="w-5 h-5 text-muted-foreground"/>
          </div>

          <div className="text-center">
            <p className="text-xl font-bold text-foreground">{flight.to.time}</p>
            <p className="text-sm text-muted-foreground">{flight.to.code}</p>
          </div>
        </div>
        
        <Separator orientation={'vertical'} className={cn('hidden md:block h-16 mx-auto')}/>

        <div className={cn(
            "flex flex-col items-center justify-center text-center",
            'col-span-1'
        )}>
          <p className="text-2xl font-bold text-foreground">£{flight.price}</p>
          <p className="text-xs text-muted-foreground">per person</p>
          <Button size="sm" className="mt-2 w-full">
            Select
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

