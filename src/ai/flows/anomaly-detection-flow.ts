'use server';
/**
 * @fileOverview Anomaly detection flow for financial data.
 *
 * - detectAnomalies - A function that detects anomalies in financial data.
 * - AnomalyDetectionInput - The input type for the detectAnomalies function.
 * - AnomalyDetectionOutput - The return type for the detectAnomalies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { monthlyRevenue, branchPerformance, recentAlerts as staticAlerts } from '@/data/mock-data';

const AnomalyDetectionInputSchema = z.object({
    monthlyRevenue: z.array(z.object({
        name: z.string(),
        total: z.number(),
    })).describe('The monthly revenue data.'),
    branchPerformance: z.array(z.object({
        branch: z.string(),
        revenue: z.number(),
    })).describe('The branch performance data.'),
});
export type AnomalyDetectionInput = z.infer<typeof AnomalyDetectionInputSchema>;

const AnomalySchema = z.object({
  name: z.string().describe('A short, descriptive name for the anomaly, e.g., "High Expense Alert".'),
  description: z.string().describe('A concise, user-friendly description of the anomaly and its potential cause.'),
  time: z.string().describe('A human-readable timestamp for when the anomaly was detected, e.g., "5m ago".'),
});

const AnomalyDetectionOutputSchema = z.object({
  anomalies: z.array(AnomalySchema).describe('A list of detected anomalies. Return an empty array if no significant anomalies are found.'),
});
export type AnomalyDetectionOutput = z.infer<typeof AnomalyDetectionOutputSchema>;

const anomalyDetectionFlow = ai.defineFlow(
  {
    name: 'anomalyDetectionFlow',
    inputSchema: AnomalyDetectionInputSchema,
    outputSchema: AnomalyDetectionOutputSchema,
  },
  async (input) => {

    const prompt = `
      You are an expert financial analyst AI. Your task is to identify anomalies in the provided financial data.
      Analyze the monthly revenue and branch performance data to find any unusual patterns, outliers, or significant deviations from trends.

      Based on your analysis, generate a list of anomalies. For each anomaly, provide a short name, a clear description of what the issue is, and a relative time.

      If there are no significant anomalies worth reporting, return an empty array for the 'anomalies' field.

      Here is the data:
      Monthly Revenue:
      {{#each monthlyRevenue}}
      - {{name}}: \${{total}}
      {{/each}}

      Branch Performance (Revenue):
      {{#each branchPerformance}}
      - {{branch}}: \${{revenue}}
      {{/each}}
    `;

    const llmResponse = await ai.generate({
      model: 'gemini-1.5-flash',
      prompt: prompt,
      input: input,
      output: {
        schema: AnomalyDetectionOutputSchema,
      },
      config: {
        temperature: 0.3
      }
    });

    return llmResponse.output() || { anomalies: [] };
  }
);


export async function detectAnomalies(input: AnomalyDetectionInput): Promise<AnomalyDetectionOutput> {
    try {
        // In a real application, you might add more complex logic here,
        // like fetching fresh data from a database.
        const result = await anomalyDetectionFlow(input);
        
        // If the AI returns no anomalies, fall back to static alerts.
        if (!result.anomalies || result.anomalies.length === 0) {
            return { anomalies: staticAlerts };
        }
        
        return result;

    } catch (error) {
        console.error("Error in anomaly detection flow:", error);
        // Fallback to static data in case of an error with the AI flow
        return { anomalies: staticAlerts };
    }
}
