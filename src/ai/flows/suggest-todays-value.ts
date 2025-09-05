'use server';

/**
 * @fileOverview Suggests a new 'Today's Value' for the admin panel.
 *
 * - suggestTodaysValue - A function that suggests a new 'Today's Value'.
 * - SuggestTodaysValueInput - The input type for the suggestTodaysValue function.
 * - SuggestTodaysValueOutput - The return type for the suggestTodaysValue function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTodaysValueInputSchema = z.object({
  totalBottlesCollected: z
    .number()
    .describe('The total number of bottles collected.'),
  activeUsersCount: z.number().describe('The number of active users in the system.'),
});
export type SuggestTodaysValueInput = z.infer<typeof SuggestTodaysValueInputSchema>;

const SuggestTodaysValueOutputSchema = z.object({
  suggestedValue: z
    .number()
    .describe(
      'The suggested value for Todays Value, based on total bottles and active users.'
    ),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the suggested value, explaining how it balances bottle collection and user incentives.'
    ),
});
export type SuggestTodaysValueOutput = z.infer<typeof SuggestTodaysValueOutputSchema>;

export async function suggestTodaysValue(
  input: SuggestTodaysValueInput
): Promise<SuggestTodaysValueOutput> {
  return suggestTodaysValueFlow(input);
}

const suggestTodaysValuePrompt = ai.definePrompt({
  name: 'suggestTodaysValuePrompt',
  input: {schema: SuggestTodaysValueInputSchema},
  output: {schema: SuggestTodaysValueOutputSchema},
  prompt: `You are an experienced economist advising an eco-friendly recycling company.

  Based on the total number of bottles collected ({{{totalBottlesCollected}}}) and the number of active users ({{{activeUsersCount}}}), suggest an optimal 'Today's Value'. This value determines the earnings users receive per point, which is derived from bottle collection.

  Your suggestion should:
  1. Incentivize users to continue collecting bottles.
  2. Ensure the company remains profitable.

  Provide a 'suggestedValue' (a number) and 'reasoning' (a short explanation) for your suggestion.
  The reasoning must be less than 200 characters.
  `,
});

const suggestTodaysValueFlow = ai.defineFlow(
  {
    name: 'suggestTodaysValueFlow',
    inputSchema: SuggestTodaysValueInputSchema,
    outputSchema: SuggestTodaysValueOutputSchema,
  },
  async input => {
    const {output} = await suggestTodaysValuePrompt(input);
    return output!;
  }
);
