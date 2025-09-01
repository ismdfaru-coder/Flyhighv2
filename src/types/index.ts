import { z } from "zod";

export const FlightSchema = z.object({
  id: z.string(),
  airline: z.string(),
  airlineLogoUrl: z.string(),
  from: z.object({
    code: z.string(),
    time: z.string(),
    airport: z.string(),
  }),
  to: z.object({
    code: z.string(),
    time: z.string(),
    airport: z.string(),
  }),
  duration: z.string(),
  price: z.number(),
  stops: z.number(),
});

export type Flight = z.infer<typeof FlightSchema>;
