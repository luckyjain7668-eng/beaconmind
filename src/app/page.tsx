import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <div className="flex flex-col">
      <section className="relative w-full bg-card py-20 md:py-32 lg:py-40">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                  BeaconMind Technologies
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Building modern SaaS solutions for the future.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/about">Learn More</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/contact">Contact</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 w-full overflow-hidden rounded-xl shadow-xl sm:h-80 lg:h-auto">
              {heroImage && (
                <Image
                  alt="Hero"
                  className="object-cover"
                  src={heroImage.imageUrl}
                  data-ai-hint={heroImage.imageHint}
                  fill
                  priority
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">
                Our Products
              </div>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                Innovative Solutions for a Digital World
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We are focused on creating next-generation applications that
                solve real-world problems, from education management to advanced
                AI-driven platforms.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 sm:grid-cols-2 md:grid-cols-3 md:gap-12">
            <div className="grid gap-1 text-center">
              <h3 className="text-lg font-bold">School Management</h3>
              <p className="text-sm text-muted-foreground">
                Our flagship SaaS product for educational institutions.
                Streamlining administration, communication, and learning.
              </p>
            </div>
            <div className="grid gap-1 text-center">
              <h3 className="text-lg font-bold">Future SaaS</h3>
              <p className="text-sm text-muted-foreground">
                Developing a pipeline of business-oriented SaaS products to
                enhance productivity and efficiency.
              </p>
            </div>
            <div className="grid gap-1 text-center">
              <h3 className="text-lg font-bold">AI & AR Apps</h3>
              <p className="text-sm text-muted-foreground">
                Exploring the frontiers of Artificial Intelligence and Augmented
                Reality to build immersive and intelligent applications.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
