import Link from "next/link";
import { Button } from "../ui/button";

export function CtaSection() {
    return (
      <section className="text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          📞 Get a Custom Dataset Quote
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
          Tell us what type of data your model needs — we’ll send a proposal
          within 24 hours. Click the button below to get started.
        </p>
        <div className="mt-6">
            <Button size="lg" asChild>
                <Link href="https://forms.gle/bofEpqsPsjxXH8X19" target="_blank">Request a Quote</Link>
            </Button>
        </div>
      </section>
    );
  }