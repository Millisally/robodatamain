'use server';
/**
 * @fileOverview A flow to curate datasets using LLM-assisted tools for organizing training examples and identifying incorrect robot predictions.
 *
 * - curateDataset - A function that handles the dataset curation process.
 * - CurateDatasetInput - The input type for the curateDataset function.
 * - CurateDatasetOutput - The return type for the curateDataset function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CurateDatasetInputSchema = z.object({
  datasetDescription: z
    .string()
    .describe('A description of the dataset to be curated.'),
  taskExamples: z
    .string()
    .describe(
      'Examples of tasks performed in the dataset, including actions and scenes.'
    ),
  robotPredictions: z
    .string()
    .describe('Robot predictions on the dataset that may contain errors.'),
  activeLearningCriteria: z
    .string()
    .describe(
      'Criteria for active learning, specifying how to identify informative examples.'
    ),
  similaritySearchQuery: z
    .string()
    .describe(
      'A query to perform similarity search within the dataset to find related examples.'
    ),
});
export type CurateDatasetInput = z.infer<typeof CurateDatasetInputSchema>;

const CurateDatasetOutputSchema = z.object({
  organizedExamples: z
    .string()
    .describe('Organized training examples based on the dataset description.'),
  incorrectPredictions: z
    .string()
    .describe(
      'Identified incorrect robot predictions and their potential causes.'
    ),
  refinedDatasetSuggestions: z
    .string()
    .describe(
      'Suggestions for refining the dataset based on active learning and similarity search results.'
    ),
});
export type CurateDatasetOutput = z.infer<typeof CurateDatasetOutputSchema>;

export async function curateDataset(input: CurateDatasetInput): Promise<CurateDatasetOutput> {
  return curateDatasetFlow(input);
}

const curateDatasetPrompt = ai.definePrompt({
  name: 'curateDatasetPrompt',
  input: {schema: CurateDatasetInputSchema},
  output: {schema: CurateDatasetOutputSchema},
  prompt: `You are an expert data scientist specializing in curating datasets for robotics and AI models.

You will use this information to organize training examples, identify incorrect robot predictions, and suggest dataset refinements.

Dataset Description: {{{datasetDescription}}}
Task Examples: {{{taskExamples}}}
Robot Predictions: {{{robotPredictions}}}
Active Learning Criteria: {{{activeLearningCriteria}}}
Similarity Search Query: {{{similaritySearchQuery}}}

Based on the information above, please provide the following:

1.  Organized Training Examples: Organize the training examples in a structured manner based on the dataset description and task examples.
2.  Identified Incorrect Predictions: Identify incorrect robot predictions and provide explanations for the potential causes of these errors.
3.  Refined Dataset Suggestions: Suggest refinements to the dataset based on the active learning criteria and similarity search results to improve the model's performance.

Output the organized examples, incorrect predictions, and refined dataset suggestions.
`,
});

const curateDatasetFlow = ai.defineFlow(
  {
    name: 'curateDatasetFlow',
    inputSchema: CurateDatasetInputSchema,
    outputSchema: CurateDatasetOutputSchema,
  },
  async input => {
    const {output} = await curateDatasetPrompt(input);
    return output!;
  }
);
