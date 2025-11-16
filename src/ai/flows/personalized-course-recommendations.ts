'use server';

/**
 * @fileOverview Provides personalized course recommendations based on user learning goals and past progress.
 *
 * - getPersonalizedCourseRecommendations - A function that returns personalized course recommendations.
 * - PersonalizedCourseRecommendationsInput - The input type for the getPersonalizedCourseRecommendations function.
 * - PersonalizedCourseRecommendationsOutput - The return type for the getPersonalizedCourseRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCourseRecommendationsInputSchema = z.object({
  learningGoals: z
    .string()
    .describe('The learning goals of the user, e.g., "learn JavaScript"'),
  pastProgress: z
    .string()
    .describe(
      'A summary of the user\'s past progress, including courses taken and quizzes completed.'
    ),
});
export type PersonalizedCourseRecommendationsInput = z.infer<
  typeof PersonalizedCourseRecommendationsInputSchema
>;

const PersonalizedCourseRecommendationsOutputSchema = z.object({
  recommendedCourses: z
    .array(z.string())
    .describe('A list of recommended course titles.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the course recommendations.'),
});
export type PersonalizedCourseRecommendationsOutput = z.infer<
  typeof PersonalizedCourseRecommendationsOutputSchema
>;

export async function getPersonalizedCourseRecommendations(
  input: PersonalizedCourseRecommendationsInput
): Promise<PersonalizedCourseRecommendationsOutput> {
  return personalizedCourseRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCourseRecommendationsPrompt',
  input: {
    schema: PersonalizedCourseRecommendationsInputSchema,
  },
  output: {
    schema: PersonalizedCourseRecommendationsOutputSchema,
  },
  prompt: `You are an AI assistant designed to provide personalized course recommendations to students.

  Based on the student's learning goals and past progress, recommend a list of courses that would be most relevant and interesting to them.

  Learning Goals: {{{learningGoals}}}
  Past Progress: {{{pastProgress}}}

  Format your response as a JSON object with "recommendedCourses" (an array of course titles) and "reasoning" (a brief explanation of why these courses are recommended).`,
});

const personalizedCourseRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedCourseRecommendationsFlow',
    inputSchema: PersonalizedCourseRecommendationsInputSchema,
    outputSchema: PersonalizedCourseRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
