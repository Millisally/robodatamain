import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-robotics');

  return (
    <section className="relative w-full h-[60vh] md:h-[80vh]">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="relative container mx-auto px-4 md:px-6 h-full flex flex-col items-start justify-end pb-12 md:pb-24">
        <div className="max-w-3xl text-white">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl font-headline">
            High-Quality Human Demonstration Data for Robotics & AI
          </h1>
          <p className="mt-4 text-lg md:text-xl text-primary-foreground/90">
            Custom video datasets for manipulation, household tasks, and embodied AI training.
            Affordable. Scalable. On-demand.
          </p>
          <div className="mt-6">
            <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="https://forms.gle/bofEpqsPsjxXH8X19" target="_blank">Get a Custom Dataset Quote</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
