'use server';

/**
 * @fileOverview An AI agent that provides content suggestions based on tags.
 *
 * - getContentSuggestions - A function that generates content suggestions based on tags.
 * - ContentSuggestionsInput - The input type for the getContentSuggestions function.
 * - ContentSuggestionsOutput - The return type for the getContentSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContentSuggestionsInputSchema = z.object({
  tags: z.array(z.string()).describe('An array of tags associated with the blog post.'),
});
export type ContentSuggestionsInput = z.infer<typeof ContentSuggestionsInputSchema>;

const ContentSuggestionsOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of content suggestions based on the tags.'),
});
export type ContentSuggestionsOutput = z.infer<typeof ContentSuggestionsOutputSchema>;

export async function getContentSuggestions(input: ContentSuggestionsInput): Promise<ContentSuggestionsOutput> {
  return contentSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contentSuggestionsPrompt',
  input: {schema: ContentSuggestionsInputSchema},
  output: {schema: ContentSuggestionsOutputSchema},
  prompt: `You are a blog content creation assistant. Given a list of tags, you will provide content suggestions for a blog post.

Tags: {{#each tags}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Suggestions (respond as a JSON array of strings):`,
});

const contentSuggestionsFlow = ai.defineFlow(
  {
    name: 'contentSuggestionsFlow',
    inputSchema: ContentSuggestionsInputSchema,
    outputSchema: ContentSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
