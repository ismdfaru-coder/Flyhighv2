
import Image from 'next/image';
import { ArrowRight, PlaneTakeoff, PlaneLanding } from 'lucide-react';
import { type Flight } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface FlightCardProps {
    flight: Flight;
    layout?: 'list' | 'grid';
}

export default function FlightCard({ flight, layout = 'list' }: FlightCardProps) {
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
