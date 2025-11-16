'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating AI summaries for lessons.
 *
 * The flow takes lesson content as input and returns a concise summary of the key concepts.
 *
 * @interface AISummaryForLessonsInput - Defines the input schema for the flow, which includes the lesson content.
 * @interface AISummaryForLessonsOutput - Defines the output schema for the flow, which includes the generated summary.
 * @function generateLessonSummary - An exported function that calls the aiSummaryForLessonsFlow to generate the summary.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const AISummaryForLessonsInputSchema = z.object({
  lessonContent: z.string().describe('The content of the lesson to be summarized.'),
});
export type AISummaryForLessonsInput = z.infer<typeof AISummaryForLessonsInputSchema>;

// Define the output schema
const AISummaryForLessonsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the key concepts in the lesson.'),
});
export type AISummaryForLessonsOutput = z.infer<typeof AISummaryForLessonsOutputSchema>;

// Exported function to generate lesson summary
export async function generateLessonSummary(input: AISummaryForLessonsInput): Promise<AISummaryForLessonsOutput> {
  return aiSummaryForLessonsFlow(input);
}

// Define the prompt
const aiSummaryForLessonsPrompt = ai.definePrompt({
  name: 'aiSummaryForLessonsPrompt',
  input: {schema: AISummaryForLessonsInputSchema},
  output: {schema: AISummaryForLessonsOutputSchema},
  prompt: `Summarize the following lesson content into a concise summary of the key concepts:\n\n{{{lessonContent}}}`,
});

// Define the flow
const aiSummaryForLessonsFlow = ai.defineFlow(
  {
    name: 'aiSummaryForLessonsFlow',
    inputSchema: AISummaryForLessonsInputSchema,
    outputSchema: AISummaryForLessonsOutputSchema,
  },
  async input => {
    const {output} = await aiSummaryForLessonsPrompt(input);
    return output!;
  }
);
