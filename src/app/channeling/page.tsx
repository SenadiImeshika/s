import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Stethoscope, Hospital, User } from 'lucide-react';

const specialties = [
  { name: 'Cardiology', icon: <Stethoscope className="h-8 w-8" /> },
  { name: 'Neurology', icon: <Stethoscope className="h-8 w-8" /> },
  { name: 'Pediatrics', icon: <Stethoscope className="h-8 w-8" /> },
  { name: 'Orthopedics', icon: <Stethoscope className="h-8 w-8" /> },
  { name: 'Oncology', icon: <Stethoscope className="h-8 w-8" /> },
  { name: 'Dermatology', icon: <Stethoscope className="h-8 w-8" /> },
];

export default function ChannelingPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">Book Your Doctor Appointment</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Find doctors, specialists, and hospitals and book your appointments with ease.
          </p>
        </div>

        <Card className="mt-12 w-full max-w-4xl mx-auto shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search by Doctor, Specialist, Hospital..."
                  className="pl-10 h-12 text-base"
                />
              </div>
              <Button size="lg" className="h-12 text-base">
                <Search className="mr-2 h-5 w-5" /> Search
              </Button>
            </div>
            <div className="mt-4 flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Stethoscope className="h-5 w-5"/>
                <span>Doctor</span>
              </div>
               <div className="flex items-center gap-2">
                <User className="h-5 w-5"/>
                <span>Specialization</span>
              </div>
              <div className="flex items-center gap-2">
                <Hospital className="h-5 w-5"/>
                <span>Hospital</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-16">
          <h2 className="font-headline text-2xl font-bold text-center mb-8">Browse by Specialization</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {specialties.map((specialty) => (
              <Card key={specialty.name} className="group cursor-pointer hover:bg-primary/10 hover:border-primary transition-all">
                <CardContent className="p-6 flex flex-col items-center justify-center gap-3">
                  <div className="text-primary transition-colors group-hover:text-primary-dark">
                    {specialty.icon}
                  </div>
                  <p className="font-semibold text-sm group-hover:text-primary">{specialty.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
