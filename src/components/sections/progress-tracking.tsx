import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { DollarSign, Database } from 'lucide-react';

export function ProgressTracking() {
  return (
    <section>
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          Track Your Data Collection in Real-Time
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
          Our dashboard provides a clear overview of your project's progress,
          ensuring full transparency from start to finish.
        </p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Data Gathered
            </CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">125 / 200 hours</div>
            <p className="text-xs text-muted-foreground">
              62.5% of data collection complete
            </p>
            <Progress value={62.5} className="mt-4" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Budget Spend</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$12,500 / $20,000</div>
            <p className="text-xs text-muted-foreground">
              You've spent 62.5% of your budget
            </p>
            <Progress value={62.5} className="mt-4" />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
