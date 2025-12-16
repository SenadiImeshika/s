import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { newsData } from '@/lib/news-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function NewsPage() {
  const newsImages = PlaceHolderImages.filter(p => p.id.startsWith('news-'));

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">News &amp; Media</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Stay up-to-date with the latest news, events, and health articles from MediConnect Hub.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {newsData.map((article) => {
            const articleImage = newsImages.find(img => img.id === article.imageId);
            return (
              <Link key={article.slug} href={`/news/${article.slug}`} className="group block">
                <Card className="h-full overflow-hidden shadow-lg transition-shadow duration-300 group-hover:shadow-xl">
                  {articleImage && (
                    <div className="relative h-56 w-full">
                      <Image
                        src={articleImage.imageUrl}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={articleImage.imageHint}
                      />
                    </div>
                  )}
                  <CardContent className="p-6">
                    <Badge variant="default" className="mb-2 bg-accent">{article.category}</Badge>
                    <h2 className="font-headline text-xl font-semibold leading-tight text-foreground transition-colors group-hover:text-primary">
                      {article.title}
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {new Date(article.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                    <p className="mt-4 text-sm text-muted-foreground line-clamp-3">
                      {article.content.substring(0, 120)}...
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
