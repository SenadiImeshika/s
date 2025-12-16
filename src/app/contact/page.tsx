import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Mail, MapPin } from 'lucide-react';
import ContactForm from '@/components/contact-form';

export default function ContactPage() {
  const contactDetails = [
    {
      icon: <MapPin className="h-8 w-8 text-primary" />,
      title: 'Address',
      info: '123 Health St, Medville, MD 12345',
    },
    {
      icon: <Phone className="h-8 w-8 text-primary" />,
      title: 'Phone',
      info: '(123) 456-7890',
    },
    {
      icon: <Mail className="h-8 w-8 text-primary" />,
      title: 'Email',
      info: 'inquiries@mediconnect.hub',
    },
  ];

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">Contact Us</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We're here to help. Reach out to us with any questions or to schedule an appointment.
          </p>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          {/* Contact Form */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            {contactDetails.map((detail, index) => (
              <div key={index} className="flex items-start gap-6">
                <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                  {detail.icon}
                </div>
                <div>
                  <h3 className="font-headline text-xl font-semibold">{detail.title}</h3>
                  <p className="mt-1 text-muted-foreground">{detail.info}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
