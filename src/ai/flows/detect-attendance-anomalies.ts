'use server';

/**
 * @fileOverview An attendance anomaly detection AI agent.
 *
 * - detectAttendanceAnomalies - A function that handles the attendance anomaly detection process.
 * - DetectAttendanceAnomaliesInput - The input type for the detectAttendanceAnomalies function.
 * - DetectAttendanceAnomaliesOutput - The return type for the detectAttendanceAnomalies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectAttendanceAnomaliesInputSchema = z.object({
  attendanceRecords: z
    .string()
    .describe(
      'A JSON string of staff attendance records, including staff ID, branch, date, and attendance status (present, absent, late).'
    ),
});
export type DetectAttendanceAnomaliesInput = z.infer<typeof DetectAttendanceAnomaliesInputSchema>;

const DetectAttendanceAnomaliesOutputSchema = z.object({
  anomalies: z
    .string()
    .describe(
      'A JSON string of any detected anomalies in attendance patterns, including staff ID, branch, date, anomaly type, and a description of the anomaly.'
    ),
  summary: z
    .string()
    .describe('A summary of the detected attendance anomalies.'),
});
export type DetectAttendanceAnomaliesOutput = z.infer<typeof DetectAttendanceAnomaliesOutputSchema>;

export async function detectAttendanceAnomalies(
  input: DetectAttendanceAnomaliesInput
): Promise<DetectAttendanceAnomaliesOutput> {
  return detectAttendanceAnomaliesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectAttendanceAnomaliesPrompt',
  input: {schema: DetectAttendanceAnomaliesInputSchema},
  output: {schema: DetectAttendanceAnomaliesOutputSchema},
  prompt: `You are an HR analytics expert specializing in attendance anomaly detection.

You will analyze the provided attendance records to identify any unusual patterns or anomalies, such as a sudden increase in absenteeism, and provide a summary of your findings.

Attendance Records: {{{attendanceRecords}}}

Based on this data, detect and describe any anomalies in attendance patterns.  The anomalies field in the output should be a valid JSON string. The summary field should be a short paragraph.
`,
});

const detectAttendanceAnomaliesFlow = ai.defineFlow(
  {
    name: 'detectAttendanceAnomaliesFlow',
    inputSchema: DetectAttendanceAnomaliesInputSchema,
    outputSchema: DetectAttendanceAnomaliesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
