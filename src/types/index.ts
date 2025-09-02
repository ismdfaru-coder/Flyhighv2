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
  emissions: z.object({
    co2: z.number(),
    comparison: z.string().optional(),
  }).optional(),
  stopDetails: z.string().optional(),
  ecoFriendly: z.boolean().optional(),
});

export type Flight = z.infer<typeof FlightSchema>;
