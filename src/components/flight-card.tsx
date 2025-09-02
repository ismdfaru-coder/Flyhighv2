
import Image from 'next/image';
import { ArrowRight, PlaneTakeoff, PlaneLanding, ChevronDown, Leaf } from 'lucide-react';
import { type Flight } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Badge } from './ui/badge';

interface FlightCardProps {
    flight: Flight;
    layout?: 'list' | 'grid' | 'detailed';
}

export default function FlightCard({ flight, layout = 'list' }: FlightCardProps) {
  if (layout === 'detailed') {
    return (
        <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-4 grid grid-cols-12 items-center gap-4">
                <div className="col-span-2 flex items-center gap-4">
                    <Image
                        src={flight.airlineLogoUrl}
                        alt={`${flight.airline} logo`}
                        data-ai-hint="airline logo"
                        width={32}
                        height={32}
                        className="rounded-full"
                    />
                    <div className="text-sm">
                        <p className="font-semibold text-foreground">{flight.from.time} - {flight.to.time}</p>
                        <p className="text-muted-foreground">{flight.airline}</p>
                    </div>
                </div>

                <div className="col-span-3 text-sm text-center">
                    <p className="font-semibold">{flight.duration}</p>
                    <p className="text-muted-foreground">{flight.from.code}-{flight.to.code}</p>
                </div>
                
                <div className="col-span-2 text-sm text-center">
                    <p className="font-semibold">{flight.stops > 0 ? `${flight.stops} stop` : 'Non-stop'}</p>
                    <p className="text-muted-foreground">{flight.stopDetails}</p>
                </div>

                {flight.emissions && (
                    <div className="col-span-3 text-sm text-center">
                        <p className="font-semibold">{flight.emissions.co2} kg CO₂e</p>
                        <p className="text-muted-foreground">{flight.emissions.comparison}</p>
                    </div>
                )}
                
                {flight.ecoFriendly && (
                    <div className="col-span-full mt-2">
                        <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800">
                            <Leaf className="mr-2 h-4 w-4" />
                            Avoids as much CO2 as 5,966 trees absorb in a day
                        </Badge>
                    </div>
                )}
                
                <div className="col-span-2 flex items-center justify-end gap-2 text-right">
                    <div className="text-lg font-bold">£{flight.price}</div>
                    <Button variant="ghost" size="icon">
                        <ChevronDown className="h-5 w-5"/>
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
  }
  
  return (
    <Card className={cn("hover:shadow-lg transition-shadow duration-300", layout === 'grid' && 'flex flex-col')}>
      <CardContent className={cn(
        "p-4 items-center gap-4", 
        layout === 'list' ? 'grid grid-cols-1 md:grid-cols-5' : 'flex flex-col flex-grow'
      )}>
        <div className={cn(
            "flex items-center gap-4",
            layout === 'list' ? 'col-span-1' : 'w-full'
        )}>
          <Image
            src={flight.airlineLogoUrl}
            alt={`${flight.airline} logo`}
            data-ai-hint="airline logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <div>
            <p className="font-semibold text-foreground">{flight.airline}</p>
            <p className="text-xs text-muted-foreground">Economy</p>
          </div>
        </div>

        <div className={cn(
            "flex items-center justify-between",
            layout === 'list' ? 'col-span-1 md:col-span-3' : 'w-full flex-col gap-2'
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
        
        <Separator orientation={layout === 'list' ? 'vertical' : 'horizontal'} className={cn(
            layout === 'list' ? 'hidden md:block h-16 mx-auto' : 'w-full my-2'
        )}/>

        <div className={cn(
            "flex flex-col items-center justify-center text-center",
            layout === 'list' ? 'col-span-1' : 'w-full mt-auto'
        )}>
          <p className="text-2xl font-bold text-foreground">${flight.price}</p>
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
