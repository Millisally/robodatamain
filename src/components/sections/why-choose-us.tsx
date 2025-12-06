import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    title: 'Custom data, built to your specification',
    description: 'Tell us the tasks, and we handle the collection from start to finish.',
  },
  {
    title: 'Scalable collection from diverse environments',
    description: 'We source data from homes, shops, offices, kitchens, and workshops.',
  },
  {
    title: 'Fast turnaround times',
    description: 'Most custom datasets are delivered in just 5–14 days.',
  },
  {
    title: 'Affordable and transparent pricing',
    description: 'Clear per-video or per-hour pricing to fit your budget.',
  },
  {
    title: 'Enterprise NDAs available',
    description: 'Your proprietary data is protected and always remains yours.',
  },
];

export function WhyChooseUs() {
  const whyUsImage = PlaceHolderImages.find((img) => img.id === 'why-us-data');

  return (
    <section>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            🧩 Why Teams Choose Us
          </h2>
          <ul className="mt-8 space-y-6">
            {features.map((feature) => (
              <li key={feature.title} className="flex">
                <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                <div className="ml-4">
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-1 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {whyUsImage && (
          <div className="flex justify-center">
            <Image
              src={whyUsImage.imageUrl}
              alt={whyUsImage.description}
              data-ai-hint={whyUsImage.imageHint}
              width={600}
              height={450}
              className="rounded-lg shadow-lg"
            />
          </div>
        )}
      </div>
    </section>
  );
}
