import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Target, Heart, Eye } from 'lucide-react';

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-hospital');

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">About MediConnect Hub</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A tradition of caring, a future of healing.
          </p>
        </div>

        <Card className="mt-12 overflow-hidden shadow-lg">
          <div className="grid md:grid-cols-2">
            {aboutImage && (
              <div className="relative h-64 md:h-full">
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={aboutImage.imageHint}
                />
              </div>
            )}
            <div className="p-8 md:p-12">
              <h2 className="font-headline text-2xl font-bold">Our History</h2>
              <p className="mt-4 text-muted-foreground">
                Founded in 1952, MediConnect Hub began as a small community clinic with a simple mission: to provide quality healthcare to all. Over the decades, we have grown into a leading regional medical center, continuously expanding our services and embracing medical innovation. Our commitment to the community remains at the heart of everything we do, just as it was on day one.
              </p>
            </div>
          </div>
        </Card>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Eye className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4 text-xl">Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">To be the most trusted healthcare partner for our community, setting new standards in patient-centered care and clinical excellence.</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4 text-xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">To improve the health and well-being of the people we serve by providing high-quality, compassionate, and accessible healthcare services.</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4 text-xl">Our Values</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Compassion, Excellence, Integrity, and Teamwork guide our actions and define our culture.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
