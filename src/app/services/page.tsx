import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  HeartPulse,
  Stethoscope,
  Microscope,
  Bone,
  Baby,
  Brain,
  ShieldPlus,
  Activity,
} from 'lucide-react';

const services = [
  {
    icon: <HeartPulse className="h-10 w-10 text-primary" />,
    title: 'Cardiology',
    description: 'Advanced care for heart conditions, including diagnostics, treatment, and prevention.',
  },
  {
    icon: <Stethoscope className="h-10 w-10 text-primary" />,
    title: 'Primary Care',
    description: 'Comprehensive health services for all ages, from routine check-ups to chronic disease management.',
  },
  {
    icon: <Microscope className="h-10 w-10 text-primary" />,
    title: 'Diagnostic Imaging',
    description: 'State-of-the-art imaging technology including MRI, CT scans, and X-rays for accurate diagnoses.',
  },
  {
    icon: <Bone className="h-10 w-10 text-primary" />,
    title: 'Orthopedics',
    description: 'Specialized treatment for injuries and diseases of the musculoskeletal system.',
  },
  {
    icon: <Baby className="h-10 w-10 text-primary" />,
    title: 'Pediatrics',
    description: 'Dedicated and compassionate care for infants, children, and adolescents.',
  },
  {
    icon: <Brain className="h-10 w-10 text-primary" />,
    title: 'Neurology',
    description: 'Expert diagnosis and treatment of disorders of the nervous system, including the brain and spinal cord.',
  },
  {
    icon: <ShieldPlus className="h-10 w-10 text-primary" />,
    title: 'Oncology',
    description: 'A multidisciplinary approach to cancer care, offering the latest treatments and supportive services.',
  },
  {
    icon: <Activity className="h-10 w-10 text-primary" />,
    title: 'Emergency Services',
    description: '24/7 emergency care for critical and life-threatening conditions, staffed by board-certified physicians.',
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">Our Medical Services</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Comprehensive care for every stage of life. We are dedicated to providing a wide range of services with expertise and compassion.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col text-center shadow-lg transition-transform duration-300 hover:-translate-y-2">
              <CardHeader className="items-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  {service.icon}
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardTitle className="font-headline text-xl font-semibold">{service.title}</CardTitle>
                <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
