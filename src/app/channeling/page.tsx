import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Video } from 'lucide-react';

export default function ChannelingPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto flex min-h-[70vh] items-center justify-center px-4 py-16 md:px-6 md:py-24">
        <Card className="w-full max-w-2xl text-center shadow-xl">
          <CardHeader>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
              <Video className="h-10 w-10 text-accent" />
            </div>
            <CardTitle className="font-headline mt-4 text-3xl font-bold">Doctor Channeling</CardTitle>
            <CardDescription className="text-lg">
              Exclusively for Doc990 Core Customers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-8 text-muted-foreground">
              We have partnered with Doc990 to provide a seamless appointment booking experience for our valued patients. If you are a Doc990 core customer, you can book your appointments with our specialists directly through their platform.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <Link href="https://www.doc.lk" target="_blank" rel="noopener noreferrer">
                Proceed to Doc990 <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <p className="mt-4 text-xs text-muted-foreground">
              You will be redirected to an external website.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
