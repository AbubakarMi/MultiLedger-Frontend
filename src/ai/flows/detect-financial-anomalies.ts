'use server';
/**
 * @fileOverview An AI agent for detecting financial anomalies.
 *
 * - detectFinancialAnomalies - A function that handles the detection of financial anomalies.
 * - DetectFinancialAnomaliesInput - The input type for the detectFinancialAnomalies function.
 * - DetectFinancialAnomaliesOutput - The return type for the detectFinancialAnomalies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectFinancialAnomaliesInputSchema = z.object({
  financialData: z
    .string()
    .describe(
      'A string containing financial data in a format that can be interpreted, such as CSV or JSON.'
    ),
  description: z
    .string()
    .optional()
    .describe('Optional description of the financial data.'),
});
export type DetectFinancialAnomaliesInput = z.infer<
  typeof DetectFinancialAnomaliesInputSchema
>;

const DetectFinancialAnomaliesOutputSchema = z.object({
  anomalies: z
    .array(z.string())
    .describe('A list of detected anomalies in the financial data.'),
  summary: z
    .string()
    .describe('A summary of the detected anomalies and their potential impact.'),
});
export type DetectFinancialAnomaliesOutput = z.infer<
  typeof DetectFinancialAnomaliesOutputSchema
>;

export async function detectFinancialAnomalies(
  input: DetectFinancialAnomaliesInput
): Promise<DetectFinancialAnomaliesOutput> {
  return detectFinancialAnomaliesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectFinancialAnomaliesPrompt',
  input: {schema: DetectFinancialAnomaliesInputSchema},
  output: {schema: DetectFinancialAnomaliesOutputSchema},
  prompt: `You are an expert financial auditor specializing in detecting anomalies in financial data.

You will analyze the provided financial data and identify any unusual patterns, outliers, or potential errors that could indicate fraud or other issues. You will then create a summary of the detected anomalies and their potential impact.

Financial Data:
{{{financialData}}}

Description (optional):
{{{description}}}

List any specific anomalies detected. Then provide a summary of all the anomalies and their potential impact. Make sure you output a valid JSON.
`,
});

const detectFinancialAnomaliesFlow = ai.defineFlow(
  {
    name: 'detectFinancialAnomaliesFlow',
    inputSchema: DetectFinancialAnomaliesInputSchema,
    outputSchema: DetectFinancialAnomaliesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
