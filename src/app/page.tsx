import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { DataTypes } from '@/components/sections/data-types';
import { WhyChooseUs } from '@/components/sections/why-choose-us';
import { ProgressTracking } from '@/components/sections/progress-tracking';
import { DatasetCuration } from '@/components/sections/dataset-curation';
import { CtaSection } from '@/components/sections/cta-section';
import { RequestForm } from '@/components/sections/request-form';
import { ZeroRisk } from '@/components/sections/zero-risk';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <div className="container mx-auto px-4 md:px-6">
          <div className="my-12 grid gap-12 md:my-24 md:gap-24">
            <DataTypes />
            <WhyChooseUs />
            <ProgressTracking />
            <DatasetCuration />
            <CtaSection />
            <RequestForm />
            <ZeroRisk />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
