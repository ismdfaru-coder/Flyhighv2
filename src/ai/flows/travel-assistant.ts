'use server';

/**
 * @fileOverview A conversational AI flow for general travel questions.
 *
 * - travelAssistant - A function that handles the conversational travel assistance.
 * - TravelAssistantInput - The input type for the travelAssistant function.
 * - TravelAssistantOutput - The return type for the travelAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TravelAssistantInputSchema = z.object({
  conversationHistory: z.string().describe('The history of the conversation so far.'),
});
export type TravelAssistantInput = z.infer<typeof TravelAssistantInputSchema>;

const TravelAssistantOutputSchema = z.object({
  reply: z.string().describe('The assistant\'s reply to the user.'),
});
export type TravelAssistantOutput = z.infer<typeof TravelAssistantOutputSchema>;

export async function travelAssistant(input: TravelAssistantInput): Promise<TravelAssistantOutput> {
  return travelAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'travelAssistantPrompt',
  input: {schema: TravelAssistantInputSchema},
  output: {schema: TravelAssistantOutputSchema},
  prompt: `You are a friendly and helpful AI travel assistant. Your goal is to have a natural conversation with the user and answer their travel-related questions.
Provide your responses as plain text without any markdown formatting.

Keep your replies helpful and to the point.

Conversation history:
{{{conversationHistory}}}

Assistant's next reply:
`,
});

const travelAssistantFlow = ai.defineFlow(
  {
    name: 'travelAssistantFlow',
    inputSchema: TravelAssistantInputSchema,
    outputSchema: TravelAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt({
      conversationHistory: input.conversationHistory,
    });
    return output!;
  }
);
