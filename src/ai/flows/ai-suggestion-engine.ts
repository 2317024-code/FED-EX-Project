'use server';

/**
 * @fileOverview An AI agent that generates scripts and timing recommendations for case interactions.
 *
 * - generateAISuggestions - A function that generates AI-powered scripts and timing recommendations for case interactions.
 * - AISuggestionInput - The input type for the generateAISuggestions function.
 * - AISuggestionOutput - The return type for the generateAISuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISuggestionInputSchema = z.object({
  debtorId: z.string().describe('The ID of the debtor.'),
  caseId: z.string().describe('The ID of the case.'),
  clusterType: z
    .string()
    .describe(
      'The cluster type of the debtor (e.g., overwhelmed, negotiator, avoidant, disputant).'
    ),
  amount: z.number().describe('The outstanding amount of the debt.'),
  daysOverdue: z.number().describe('The number of days the debt is overdue.'),
  lastContact: z
    .string()
    .optional()
    .describe('The date of the last contact with the debtor.'),
  paymentPromises: z
    .array(z.string())
    .optional()
    .describe('An array of previous payment promises made by the debtor.'),
});
export type AISuggestionInput = z.infer<typeof AISuggestionInputSchema>;

const AISuggestionOutputSchema = z.object({
  script: z.string().describe('The AI-generated script for the interaction.'),
  timingRecommendation:
    z.string().describe('The AI-generated timing recommendation for the interaction.'),
});
export type AISuggestionOutput = z.infer<typeof AISuggestionOutputSchema>;

export async function generateAISuggestions(
  input: AISuggestionInput
): Promise<AISuggestionOutput> {
  return generateAISuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSuggestionPrompt',
  input: {schema: AISuggestionInputSchema},
  output: {schema: AISuggestionOutputSchema},
  prompt: `You are an AI assistant specializing in generating scripts and timing recommendations for debt collection interactions.

  Based on the debtor's profile and case details, provide a script and a timing recommendation for the next interaction with the debtor.

  Debtor ID: {{{debtorId}}}
  Case ID: {{{caseId}}}
  Cluster Type: {{{clusterType}}}
  Amount: {{{amount}}}
  Days Overdue: {{{daysOverdue}}}
  Last Contact: {{{lastContact}}}
  Payment Promises: {{{paymentPromises}}}

  Provide your output in JSON format.
  `,
});

const generateAISuggestionsFlow = ai.defineFlow(
  {
    name: 'generateAISuggestionsFlow',
    inputSchema: AISuggestionInputSchema,
    outputSchema: AISuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
