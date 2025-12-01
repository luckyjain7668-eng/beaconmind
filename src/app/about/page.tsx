import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Target, Eye, Rocket } from 'lucide-react';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16 lg:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          About BeaconMind
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          We are a team of innovators passionate about crafting technology that
          drives progress and empowers users.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:gap-12">
        <Card>
          <CardHeader className="flex-row items-center gap-4">
            <Users className="h-8 w-8 text-primary" />
            <CardTitle className="font-headline">Who We Are</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              BeaconMind Technologies is a forward-thinking technology company
              founded on the principle of innovation. Our team comprises
              experienced developers, designers, and strategists dedicated to
              building high-quality, scalable, and user-centric software
              solutions.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center gap-4">
            <Target className="h-8 w-8 text-primary" />
            <CardTitle className="font-headline">Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Our mission is to empower businesses and institutions by providing
              them with powerful, intuitive, and modern SaaS solutions. We
              strive to simplify complex processes and unlock new opportunities
              for growth and efficiency through technology.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center gap-4">
            <Eye className="h-8 w-8 text-primary" />
            <CardTitle className="font-headline">Our Vision</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              We envision a future where technology is seamlessly integrated
              into every aspect of work and learning. Our goal is to be at the
              forefront of this digital transformation, creating products that
              are not only functional but also a joy to use.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center gap-4">
            <Rocket className="h-8 w-8 text-primary" />
            <CardTitle className="font-headline">Future Expansion</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Beyond our initial focus, we are actively researching and
              developing new products in the realms of enterprise SaaS,
              artificial intelligence (AI), and augmented reality (AR) to meet
              the evolving needs of the modern world.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
