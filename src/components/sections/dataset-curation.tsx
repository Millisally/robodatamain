'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  curateDataset,
  type CurateDatasetInput,
  type CurateDatasetOutput,
} from '@/ai/flows/curate-datasets-with-llm';
import { BrainCircuit, Loader2, ListTree, Bug, Lightbulb } from 'lucide-react';

const formSchema = z.object({
  datasetDescription: z.string().min(10, 'Please provide a more detailed description.'),
  taskExamples: z.string().min(10, 'Please provide more detailed task examples.'),
  robotPredictions: z.string().min(10, 'Please provide more detailed robot predictions.'),
  activeLearningCriteria: z.string().min(10, 'Please provide more detailed criteria.'),
  similaritySearchQuery: z.string().min(5, 'Please provide a search query.'),
});

export function DatasetCuration() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CurateDatasetOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      datasetDescription: '',
      taskExamples: '',
      robotPredictions: '',
      activeLearningCriteria: '',
      similaritySearchQuery: '',
    },
  });

  const onSubmit: SubmitHandler<CurateDatasetInput> = async (data) => {
    setLoading(true);
    setResult(null);
    try {
      const response = await curateDataset(data);
      setResult(response);
      toast({
        title: 'Curation Complete',
        description: 'Dataset analysis is ready.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An Error Occurred',
        description: 'Failed to curate the dataset. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline flex items-center justify-center gap-4">
          <BrainCircuit className="h-10 w-10 text-primary" />
          AI-Assisted Dataset Curation
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
          Use our GenAI tool to organize training examples, find incorrect
          predictions, and get suggestions for refining your dataset.
        </p>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Curation Input</CardTitle>
            <CardDescription>
              Provide details about your dataset for AI analysis.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="datasetDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dataset Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., A dataset of a robot arm picking up various fruits from a table." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="taskExamples"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Task Examples</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., 'Pick up the red apple', 'Grasp the banana'." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="robotPredictions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Robot Predictions (with potential errors)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Robot attempted to grasp the table instead of the apple." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="activeLearningCriteria"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Active Learning Criteria</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., 'Identify examples where the robot's confidence was low'." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="similaritySearchQuery"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Similarity Search Query</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., 'Find all examples of picking up a green object'." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    'Curate Dataset'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="md:col-span-1 space-y-6">
          <Card className="bg-card/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ListTree className="text-accent" /> Organized Examples
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading && <p className="text-muted-foreground">Generating...</p>}
              {result && <pre className="whitespace-pre-wrap text-sm font-sans">{result.organizedExamples}</pre>}
              {!loading && !result && <p className="text-muted-foreground">Results will be displayed here.</p>}
            </CardContent>
          </Card>
          <Card className="bg-card/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bug className="text-destructive" /> Incorrect Predictions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading && <p className="text-muted-foreground">Generating...</p>}
              {result && <pre className="whitespace-pre-wrap text-sm font-sans">{result.incorrectPredictions}</pre>}
              {!loading && !result && <p className="text-muted-foreground">Results will be displayed here.</p>}
            </CardContent>
          </Card>
          <Card className="bg-card/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="text-yellow-500" /> Refinement Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading && <p className="text-muted-foreground">Generating...</p>}
              {result && <pre className="whitespace-pre-wrap text-sm font-sans">{result.refinedDatasetSuggestions}</pre>}
              {!loading && !result && <p className="text-muted-foreground">Results will be displayed here.</p>}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
