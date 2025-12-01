import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const products = [
  {
    id: 'school-management',
    title: 'BeaconMind School Management',
    description: 'A comprehensive SaaS platform to manage all aspects of your educational institution. From admissions to academics, simplify your workflow.',
    status: 'Launched',
    image: PlaceHolderImages.find(p => p.id === 'school-management'),
  },
  {
    id: 'future-saas',
    title: 'Enterprise Analytics Suite',
    description: 'Unlock business insights with our upcoming AI-powered analytics platform. Tailored for data-driven decision making.',
    status: 'In Development',
    image: PlaceHolderImages.find(p => p.id === 'future-saas'),
  },
  {
    id: 'future-ai',
    title: 'AR-Enhanced Learning',
    description: 'An immersive augmented reality application designed to revolutionize the classroom experience and make learning interactive.',
    status: 'Planned',
    image: PlaceHolderImages.find(p => p.id === 'future-ai'),
  },
];

export default function Products() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16 lg:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Our Product Lineup
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Discover the tools we're building to shape the future of software.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <Card key={product.id} className="flex flex-col overflow-hidden">
            <div className="relative h-56 w-full">
              {product.image && (
                <Image
                  src={product.image.imageUrl}
                  alt={product.title}
                  data-ai-hint={product.image.imageHint}
                  className="object-cover"
                  fill
                />
              )}
            </div>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="font-headline">{product.title}</CardTitle>
                <Badge variant={product.status === 'Launched' ? 'default' : 'secondary'}>
                  {product.status}
                </Badge>
              </div>
              <CardDescription>{product.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow"></CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
