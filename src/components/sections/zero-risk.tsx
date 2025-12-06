import { ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function ZeroRisk() {
  return (
    <section className="text-center">
      <Card className="max-w-3xl mx-auto bg-primary text-primary-foreground">
        <CardContent className="p-8">
          <ShieldCheck className="mx-auto h-12 w-12 text-accent" />
          <h2 className="mt-4 text-2xl font-bold font-headline">
            🔐 Zero Risk — Pay Only After Confirmation
          </h2>
          <p className="mt-2 text-primary-foreground/80">
            You approve the sample → we produce → you receive data → you pay the balance. It's that simple.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
