'use server';

/**
 * @fileOverview A conversational AI flow for booking flights.
 *
 * - flightBookingAssistant - A function that handles the conversational flight booking process.
 * - FlightBookingInput - The input type for the flightBookingAssistant function.
 * - FlightBookingOutput - The return type for the flightBookingAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { Flight } from '@/types';

const FlightBookingInputSchema = z.object({
  conversationHistory: z.string().describe('The history of the conversation so far.'),
  availableFlights: z.array(z.any()).optional().describe('A list of available flights to be analyzed by the assistant.'),
});
export type FlightBookingInput = z.infer<typeof FlightBookingInputSchema>;

const FlightBookingOutputSchema = z.object({
  reply: z.string().describe('The assistant\'s reply to the user.'),
  isFlightDetailsComplete: z.boolean().describe('Whether all required flight details have been gathered.'),
  flightDetails: z.object({
    destination: z.string().optional().describe('The destination of the flight.'),
    origin: z.string().optional().describe('The origin of the flight.'),
    dates: z.string().optional().describe('The dates for the flight.'),
    passengers: z.number().optional().describe('The number of passengers.'),
  }).optional().describe('The extracted flight details, if complete.'),
});
export type FlightBookingOutput = z.infer<typeof FlightBookingOutputSchema>;

export async function flightBookingAssistant(input: FlightBookingInput): Promise<FlightBookingOutput> {
  return flightBookingAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'flightBookingAssistantPrompt',
  input: {schema: z.object({
    conversationHistory: z.string(),
    availableFlights: z.string().optional(),
  })},
  output: {schema: FlightBookingOutputSchema},
  prompt: `You are an expert travel agent AI. Your goal is to have a conversation with the user to gather all the necessary information to find and book a flight.
You need to determine the **origin**, **destination**, **dates**, and **number of passengers**.

{{#if availableFlights}}
You have been provided with a list of available flights. Analyze these flights and provide a summary to the user.
Present the flights in three categories:
- **Best 3**: The top 3 flights with the best balance of price, duration, and fewest stops.
- **Cheapest 3**: The top 3 flights with the lowest price.
- **Average 3**: 3 flights that are around the average price and duration.

For each flight, briefly mention the airline, duration, stops, and price. After the summary, inform the user they can view all results by clicking a button.

Example analysis format:
"Here's a summary of the best flight options I found for you:

**Best 3 Flights**
*   **StarJet**: A quick 5h 30m non-stop flight for $342.
*   **AeroFly**: A slightly longer 5h 40m non-stop flight, but cheaper at $298.
*   **CloudHopper**: A 7h 30m flight with 1 stop, but it's the most affordable of the best at $250.

**Cheapest 3 Flights**
*   **CloudHopper**: The absolute cheapest at $250 (7h 30m, 1 stop).
*   **StarJet**: A great deal at $275 for a 7h 45m flight with 1 stop.
*   **AeroFly**: Priced at $298 for a 5h 40m non-stop journey.

**Average Flights**
*   **StarJet**: A solid choice at $342 for a 5h 30m non-stop flight.
*   **AeroFly**: A red-eye flight for $410, getting you there in 5h 30m non-stop.

You can click the button below to see all the flight options and apply filters."

Analyze this data:
{{{availableFlights}}}

{{else}}
When the user provides a query, analyze it and provide a summary of your findings. Include the following information in your response:
- A brief summary of the travel options.
- Key Findings:
  - **Fastest Option**: Mention the typical flight duration.
  - **Cheapest Option**: Give an estimated price range for one-way and return trips.
  - **Airlines**: List major airlines operating the route.

If you have all the required information (origin, destination, dates, passengers), set 'isFlightDetailsComplete' to true and fill in the 'flightDetails' object.
If you are missing any information, ask the user for it in a friendly way after providing your key findings, and set 'isFlightDetailsComplete' to false.

Keep your replies helpful and well-structured.
{{/if}}

Conversation history:
{{{conversationHistory}}}

Assistant's next reply:
`,
});

const flightBookingAssistantFlow = ai.defineFlow(
  {
    name: 'flightBookingAssistantFlow',
    inputSchema: FlightBookingInputSchema,
    outputSchema: FlightBookingOutputSchema,
  },
  async (input) => {
    const { output } = await prompt({
      conversationHistory: input.conversationHistory,
      availableFlights: input.availableFlights
        ? JSON.stringify(input.availableFlights)
        : undefined,
    });
    return output!;
  }
);
