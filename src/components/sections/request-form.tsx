'use client';

import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Send } from 'lucide-react';
import { useState, useTransition } from 'react';
import { sendEmail } from '@/app/actions/send-email.tsx';

const formSchema = z.object({
  modelType: z.string().min(3, 'Please describe your model type.'),
  tasks: z.string().min(3, 'Please describe the tasks needed.'),
  viewType: z.enum([
    'Egocentric (POV)',
    'Hands-only',
    'Multi-angle',
    'Full scene view',
    'Not sure yet',
  ]),
  dataAmount: z.enum([
    '<50 hours',
    '50-200 hours',
    '200-1,000 hours',
    '1,000+ hours',
  ]),
  budget: z.enum(['<$5k', '$5k-$20k', '$20k-$100k', '$100k+']),
  name: z.string().min(2, 'Name is required.'),
  email: z.string().email('Invalid email address.'),
  company: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const radioOptions = {
  dataAmount: ['<50 hours', '50-200 hours', '200-1,000 hours', '1,000+ hours'],
  budget: ['<$5k', '$5k-$20k', '$20k-$100k', '$100k+'],
};

export function RequestForm() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      modelType: '',
      tasks: '',
      viewType: 'Not sure yet',
      name: '',
      email: '',
      company: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    startTransition(async () => {
      const { success, message } = await sendEmail(data);

      if (success) {
        toast({
          title: 'Request Submitted!',
          description: 'A data specialist will reach out within 24 hours.',
        });
        form.reset();
      } else {
        toast({
          variant: 'destructive',
          title: 'An Error Occurred',
          description: message || 'Failed to submit the request. Please try again.',
        });
      }
    });
  };

  return (
    <section id="request-form">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold font-headline">
            📋 Request a Custom Dataset
          </CardTitle>
          <CardDescription>
            Fill out the form below, and we'll get back to you with a proposal.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-8">
                  <FormField
                    control={form.control}
                    name="modelType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>1. What type of robotics or AI model are you training?</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Vision-Language-Action Model" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="tasks"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>2. What tasks or scenes do you need recorded?</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Making coffee, assembling furniture" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="viewType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>3. Preferred view type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a view type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Egocentric (POV)">Egocentric (POV)</SelectItem>
                            <SelectItem value="Hands-only">Hands-only</SelectItem>
                            <SelectItem value="Multi-angle">Multi-angle</SelectItem>
                            <SelectItem value="Full scene view">Full scene view</SelectItem>
                            <SelectItem value="Not sure yet">Not sure yet</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="dataAmount"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>4. How much data do you need?</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-1"
                          >
                            {radioOptions.dataAmount.map((option) => (
                              <FormItem key={option} className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value={option} />
                                </FormControl>
                                <FormLabel className="font-normal">{option}</FormLabel>
                              </FormItem>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="space-y-8">
                  <FormField
                    control={form.control}
                    name="budget"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>5. Estimate your budget</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-1"
                          >
                            {radioOptions.budget.map((option) => (
                              <FormItem key={option} className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value={option} />
                                </FormControl>
                                <FormLabel className="font-normal">{option}</FormLabel>
                              </FormItem>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="space-y-4 pt-5">
                    <p className="font-medium">6. Your Info</p>
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="your.email@company.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Company" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <Button type="submit" size="lg" className="w-full md:w-auto" disabled={isPending}>
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Request <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </section>
  );
}
