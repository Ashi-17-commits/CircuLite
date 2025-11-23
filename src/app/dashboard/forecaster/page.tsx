import ForecasterForm from '@/components/forecaster/forecaster-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BrainCircuit } from 'lucide-react';

export default function ForecasterPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-start gap-4">
        <div className="bg-primary/10 p-3 rounded-lg">
            <BrainCircuit className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Circularity Forecaster</h1>
          <p className="text-muted-foreground">
            Get AI-powered suggestions to improve your circularity metrics based on industry trends.
          </p>
        </div>
      </div>

      <Card className="max-w-4xl mx-auto">
        <CardHeader>
            <CardTitle>Analyze Your Data</CardTitle>
            <CardDescription>Enter your current data to receive tailored suggestions for improvement.</CardDescription>
        </CardHeader>
        <CardContent>
            <ForecasterForm />
        </CardContent>
      </Card>
    </div>
  );
}
