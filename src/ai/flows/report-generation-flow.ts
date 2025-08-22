
'use server';
/**
 * @fileOverview A report generation AI agent.
 *
 * - generateReport - A function that handles the report generation process.
 * - ReportGenerationInput - The input type for the generateReport function.
 * - ReportGenerationOutput - The return type for the generateReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { monthlyRevenue, branchPerformance, staffData } from '@/data/mock-data';

const ReportGenerationInputSchema = z.object({
  reportType: z.string().describe('The type of report to generate, e.g., "Financial Summary", "Branch Performance".'),
  startDate: z.string().describe('The start date for the report data in YYYY-MM-DD format.'),
  endDate: z.string().describe('The end date for the report data in YYYY-MM-DD format.'),
});
export type ReportGenerationInput = z.infer<typeof ReportGenerationInputSchema>;

const ReportGenerationOutputSchema = z.object({
  title: z.string().describe('A suitable title for the generated report.'),
  executiveSummary: z.string().describe('A concise, one-paragraph summary of the key findings in the report.'),
  keyFindings: z.array(z.string()).describe('A bulleted list of the most important insights and observations from the data.'),
});
export type ReportGenerationOutput = z.infer<typeof ReportGenerationOutputSchema>;

const reportGenerationFlow = ai.defineFlow(
  {
    name: 'reportGenerationFlow',
    inputSchema: ReportGenerationInputSchema,
    outputSchema: ReportGenerationOutputSchema,
  },
  async (input) => {
    
    // In a real application, you would filter the data based on the date range.
    // For this demo, we'll use the full mock dataset.
    const prompt = `
      You are a senior analyst AI for a company called "Clarity Financials".
      Your task is to generate a professional report based on the provided data and user request.

      Report Request:
      - Type: {{reportType}}
      - Period: {{startDate}} to {{endDate}}

      Available Data:
      - Monthly Revenue: ${JSON.stringify(monthlyRevenue)}
      - Branch Performance: ${JSON.stringify(branchPerformance)}
      - Staff Data: ${JSON.stringify(staffData)}

      Instructions:
      1.  Create a clear and descriptive \`title\` for the report.
      2.  Write a professional \`executiveSummary\` that synthesizes the most critical information.
      3.  Identify and list the most important insights as bullet points in the \`keyFindings\` array.
      4.  Base your analysis *only* on the data provided. Do not invent numbers or trends.
      5.  The tone should be formal, analytical, and insightful.
    `;

    const llmResponse = await ai.generate({
      model: 'gemini-1.5-flash',
      prompt: prompt,
      input: input,
      output: {
        schema: ReportGenerationOutputSchema,
      },
      config: {
        temperature: 0.4,
      }
    });

    const output = llmResponse.output();
    if (!output) {
      throw new Error("The AI failed to generate a valid report.");
    }
    return output;
  }
);

export async function generateReport(input: ReportGenerationInput): Promise<ReportGenerationOutput> {
    try {
        const result = await reportGenerationFlow(input);
        return result;
    } catch (error) {
        console.error("Error in report generation flow:", error);
        throw new Error("Failed to generate AI report.");
    }
}
