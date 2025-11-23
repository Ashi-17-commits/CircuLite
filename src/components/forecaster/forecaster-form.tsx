"use client";

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getCircularitySuggestions } from '@/ai/flows/circularity-suggestions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Lightbulb } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  industry: z.string().min(1, 'Industry is required'),
  repairedCount: z.coerce.number().min(0),
  reusedCount: z.coerce.number().min(0),
  recycledCount: z.coerce.number().min(0),
  repurposedCount: z.coerce.number().min(0),
  totalItems: z.coerce.number().min(1, 'Total items must be at least 1'),
});

type FormValues = z.infer<typeof formSchema>;

export default function ForecasterForm() {
  const [isPending, startTransition] = useTransition();
  const [suggestions, setSuggestions] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      industry: 'textiles',
      repairedCount: 120,
      reusedCount: 150,
      recycledCount: 200,
      repurposedCount: 50,
      totalItems: 540,
    },
  });

  const onSubmit = (values: FormValues) => {
    startTransition(async () => {
      setError(null);
      setSuggestions(null);
      const result = await getCircularitySuggestions(values);
      if (result.suggestions) {
        setSuggestions(result.suggestions);
      } else {
        setError('Could not retrieve suggestions. Please try again.');
      }
    });
  };

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
                control={form.control}
                name="industry"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Industry</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select your industry" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="textiles">Textiles</SelectItem>
                            <SelectItem value="electronics">Electronics</SelectItem>
                            <SelectItem value="packaging">Packaging</SelectItem>
                            <SelectItem value="food_service">Food Service</SelectItem>
                            <SelectItem value="manufacturing">Manufacturing</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="repairedCount" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Repaired Items</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="reusedCount" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Reused Items</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="recycledCount" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Recycled Items</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="repurposedCount" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Repurposed Items</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
            </div>
            <FormField control={form.control} name="totalItems" render={({ field }) => (
                <FormItem>
                    <FormLabel>Total Items Processed</FormLabel>
                    <FormControl><Input type="number" {...field} /></FormControl>
                    <FormMessage />
                </FormItem>
            )} />

          <Button type="submit" disabled={isPending} className="w-full md:w-auto">
            {isPending ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Analyzing...</>
            ) : (
              'Get Suggestions'
            )}
          </Button>
        </form>
      </Form>

      {isPending && (
          <Card>
              <CardHeader><CardTitle>Generating Suggestions...</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                  <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
                  <div className="h-4 bg-muted rounded w-1/2 animate-pulse"></div>
                  <div className="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
              </CardContent>
          </Card>
      )}

      {error && <Alert variant="destructive"><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}

      {suggestions && (
        <Card className="bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Lightbulb className="text-primary"/>
                Actionable Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-decimal list-outside space-y-3 pl-5 text-sm">
                {suggestions.map((suggestion, index) => (
                    <li key={index} className="pl-2">{suggestion}</li>
                ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
