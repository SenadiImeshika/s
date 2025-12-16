'use client';

import { useState } from 'react';
import { summarizeNewsArticle } from '@/ai/flows/summarize-news-article';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { useToast } from '@/hooks/use-toast';

type SummarizeSectionProps = {
  articleContent: string;
};

export default function SummarizeSection({ articleContent }: SummarizeSectionProps) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { toast } = useToast();

  const handleSummarize = async () => {
    setIsLoading(true);
    setError('');
    setSummary('');

    try {
      const result = await summarizeNewsArticle({ articleContent });
      if (result.summary) {
        setSummary(result.summary);
      } else {
        throw new Error('Failed to generate summary.');
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(errorMessage);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not generate summary. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="my-8">
      <Card className="bg-secondary border-primary/20">
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="font-headline text-xl flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            Too long? Get a quick summary.
          </CardTitle>
          <Button onClick={handleSummarize} disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Summarize with AI'
            )}
          </Button>
        </CardHeader>
        {summary &amp;&amp; (
          <CardContent>
            <Alert variant="default" className="bg-background">
              <Sparkles className="h-4 w-4" />
              <AlertTitle className="font-headline">AI Summary</AlertTitle>
              <AlertDescription className="prose-sm">
                <p>{summary}</p>
              </AlertDescription>
            </Alert>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
