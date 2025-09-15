// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview Provides AI-powered suggestions for improving blog post drafts.
 *
 * - getBlogImprovementSuggestions - A function that generates suggestions for improving a blog post.
 * - BlogImprovementSuggestionsInput - The input type for the getBlogImprovementSuggestions function.
 * - BlogImprovementSuggestionsOutput - The return type for the getBlogImprovementSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BlogImprovementSuggestionsInputSchema = z.object({
  blogPostDraft: z
    .string()
    .describe('The current draft of the blog post to be improved.'),
});

export type BlogImprovementSuggestionsInput = z.infer<
  typeof BlogImprovementSuggestionsInputSchema
>;

const BlogImprovementSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'A list of AI-powered suggestions for improving the blog post draft, including grammar fixes, stylistic enhancements, and content expansion ideas.'
    ),
});

export type BlogImprovementSuggestionsOutput = z.infer<
  typeof BlogImprovementSuggestionsOutputSchema
>;

export async function getBlogImprovementSuggestions(
  input: BlogImprovementSuggestionsInput
): Promise<BlogImprovementSuggestionsOutput> {
  return blogImprovementSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'blogImprovementSuggestionsPrompt',
  input: {schema: BlogImprovementSuggestionsInputSchema},
  output: {schema: BlogImprovementSuggestionsOutputSchema},
  prompt: `You are an AI assistant designed to provide suggestions for improving blog post drafts.

  Given the following blog post draft, please provide a list of suggestions for improving it. These suggestions should include grammar fixes, stylistic enhancements, and content expansion ideas.

  Draft: {{{blogPostDraft}}}
  Suggestions:`,
});

const blogImprovementSuggestionsFlow = ai.defineFlow(
  {
    name: 'blogImprovementSuggestionsFlow',
    inputSchema: BlogImprovementSuggestionsInputSchema,
    outputSchema: BlogImprovementSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
