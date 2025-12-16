import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Stethoscope, HeartPulse, Microscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { newsData } from '@/lib/news-data';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-home');
  const featuredNews = newsData.slice(0, 3);
  const newsImages = PlaceHolderImages.filter(p => p.id.startsWith('news-'));

  const services = [
    {
      icon: <HeartPulse className="h-10 w-10 text-primary" />,
      title: 'Cardiology',
      description: 'Expert heart care with advanced diagnostics and treatments.',
    },
    {
      icon: <Stethoscope className="h-10 w-10 text-primary" />,
      title: 'Primary Care',
      description: 'Comprehensive health services for your entire family.',
    },
    {
      icon: <Microscope className="h-10 w-10 text-primary" />,
      title: 'Diagnostics',
      description: 'State-of-the-art imaging and laboratory services.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            priority
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-6xl">
            Your Health, Our Priority
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Providing compassionate and comprehensive healthcare for our community.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90">
            <Link href="/channeling">
              Book an Appointment <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="w-full bg-background py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">Our Key Services</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We offer a wide range of medical services to meet your needs.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {services.map((service, index) => (
              <Card key={index} className="flex flex-col items-center text-center shadow-lg transition-transform duration-300 hover:-translate-y-2">
                <CardHeader>
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                    {service.icon}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="font-headline text-xl font-semibold">{service.title}</CardTitle>
                  <CardDescription className="mt-2">{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline">
              <Link href="/services">
                View All Services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured News */}
      <section className="w-full bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">News & Updates</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Stay informed with the latest from MediConnect Hub.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {featuredNews.map((article) => {
              const articleImage = newsImages.find(img => img.id === article.imageId);
              return (
                <Card key={article.slug} className="overflow-hidden shadow-lg transition-shadow duration-300 hover:shadow-xl">
                  {articleImage && (
                    <div className="relative h-48 w-full">
                       <Image
                        src={articleImage.imageUrl}
                        alt={article.title}
                        fill
                        className="object-cover"
                        data-ai-hint={articleImage.imageHint}
                      />
                    </div>
                  )}
                  <CardContent className="p-6">
                    <Badge variant="secondary" className="mb-2">{article.category}</Badge>
                    <h3 className="font-headline text-lg font-semibold">{article.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{new Date(article.date).toLocaleDateString()}</p>
                    <p className="mt-4 text-sm text-muted-foreground line-clamp-3">{article.content.substring(0, 100)}...</p>
                    <Button asChild variant="link" className="mt-4 px-0">
                      <Link href={`/news/${article.slug}`}>
                        Read More <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
           <div className="mt-12 text-center">
            <Button asChild>
              <Link href="/news">
                View All News <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
