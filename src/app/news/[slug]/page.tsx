import { notFound } from 'next/navigation';
import Image from 'next/image';
import { newsData, type NewsArticle } from '@/lib/news-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Calendar, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import SummarizeSection from '@/components/news/summarize-section';

export async function generateStaticParams() {
  return newsData.map((article) => ({
    slug: article.slug,
  }));
}

function getArticle(slug: string): NewsArticle | undefined {
  return newsData.find((article) => article.slug === slug);
}

export default function NewsArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);

  if (!article) {
    notFound();
  }

  const articleImage = PlaceHolderImages.find(img => img.id === article.imageId);

  return (
    <article className="bg-background py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="mb-8">
          <Badge variant="default" className="bg-accent mb-4">{article.category}</Badge>
          <h1 className="font-headline text-3xl font-bold leading-tight md:text-5xl">
            {article.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{article.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <time dateTime={article.date}>
                {new Date(article.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>
          </div>
        </div>

        {articleImage && (
          <div className="relative mb-8 h-80 w-full overflow-hidden rounded-lg shadow-lg md:h-[450px]">
            <Image
              src={articleImage.imageUrl}
              alt={article.title}
              fill
              className="object-cover"
              data-ai-hint={articleImage.imageHint}
              priority
            />
          </div>
        )}

        <SummarizeSection articleContent={article.content} />
        
        <div className="prose prose-lg max-w-none text-foreground prose-headings:font-headline prose-headings:text-foreground prose-a:text-primary hover:prose-a:text-primary/80">
          <p>{article.content}</p>
        </div>
      </div>
    </article>
  );
}
