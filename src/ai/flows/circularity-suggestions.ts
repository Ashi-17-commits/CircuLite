'use server';

/**
 * @fileOverview An AI agent that provides circularity suggestions based on industry trends.
 *
 * - getCircularitySuggestions - A function that returns circularity suggestions.
 * - CircularitySuggestionsInput - The input type for the getCircularitySuggestions function.
 * - CircularitySuggestionsOutput - The return type for the getCircularitySuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CircularitySuggestionsInputSchema = z.object({
  industry: z.string().describe('The industry of the business.'),
  repairedCount: z.number().describe('The number of items repaired.'),
  reusedCount: z.number().describe('The number of items reused.'),
  recycledCount: z.number().describe('The number of items recycled.'),
  repurposedCount: z.number().describe('The number of items repurposed.'),
  totalItems: z.number().describe('The total number of items processed.'),
});
export type CircularitySuggestionsInput = z.infer<
  typeof CircularitySuggestionsInputSchema
>;

const CircularitySuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of suggestions to improve circularity metrics.'),
});
export type CircularitySuggestionsOutput = z.infer<
  typeof CircularitySuggestionsOutputSchema
>;

export async function getCircularitySuggestions(
  input: CircularitySuggestionsInput
): Promise<CircularitySuggestionsOutput> {
  return circularitySuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'circularitySuggestionsPrompt',
  input: {schema: CircularitySuggestionsInputSchema},
  output: {schema: CircularitySuggestionsOutputSchema},
  prompt: `You are an expert in circular economy strategies. Based on the
  provided data for a business in the {{{industry}}} industry, suggest
  concrete actions to improve their circularity metrics.

  Repaired Count: {{{repairedCount}}}
  Reused Count: {{{reusedCount}}}
  Recycled Count: {{{recycledCount}}}
  Repurposed Count: {{{repurposedCount}}}
  Total Items Processed: {{{totalItems}}}

  Provide a numbered list of actionable suggestions.
  Limit your response to 5 suggestions.
  Speak directly to the business user.
  Include a brief explanation of why the suggestion will improve circularity.
  Do not provide any introductory or concluding statements. Just provide the numbered list.
  `,
});

const circularitySuggestionsFlow = ai.defineFlow(
  {
    name: 'circularitySuggestionsFlow',
    inputSchema: CircularitySuggestionsInputSchema,
    outputSchema: CircularitySuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
