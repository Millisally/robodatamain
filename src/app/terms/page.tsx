
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12 md:px-6 md:py-24">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl font-headline">
              Terms of Service
            </h1>
            <p className="mt-2 text-muted-foreground">Last updated: December 6, 2025</p>
            <div className="mt-8 space-y-6 text-muted-foreground">
              <p>
                Welcome to robodata. These terms and conditions outline the rules and regulations for the use of
                robodata's Website, located at this domain.
              </p>
              <p>
                By accessing this website we assume you accept these terms and conditions. Do not continue to use
                robodata if you do not agree to take all of the terms and conditions stated on this page.
              </p>

              <h2 className="text-2xl font-bold text-foreground pt-4">Cookies</h2>
              <p>
                We employ the use of cookies. By accessing robodata, you agreed to use cookies in agreement with the
                robodata's Privacy Policy. Most interactive websites use cookies to let us retrieve the user’s
                details for each visit.
              </p>

              <h2 className="text-2xl font-bold text-foreground pt-4">License</h2>
              <p>
                Unless otherwise stated, robodata and/or its licensors own the intellectual property rights for all
                material on robodata. All intellectual property rights are reserved. You may access this from
                robodata for your own personal use subjected to restrictions set in these terms and conditions.
              </p>

              <h2 className="text-2xl font-bold text-foreground pt-4">You must not:</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>Republish material from robodata</li>
                <li>Sell, rent or sub-license material from robodata</li>
                <li>Reproduce, duplicate or copy material from robodata</li>
                <li>Redistribute content from robodata</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground pt-4">Disclaimer</h2>
              <p>
                To the maximum extent permitted by applicable law, we exclude all representations, warranties and
                conditions relating to our website and the use of this website. Nothing in this disclaimer will:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>limit or exclude our or your liability for death or personal injury;</li>
                <li>limit or exclude our or your liability for fraud or fraudulent misrepresentation;</li>
                <li>limit any of our or your liabilities in any way that is not permitted under applicable law; or</li>
                <li>exclude any of our or your liabilities that may not be excluded under applicable law.</li>
              </ul>
            </div>
             <div className="mt-12">
                <Link href="/" className="text-primary hover:underline">
                  &larr; Back to Home
                </Link>
              </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
