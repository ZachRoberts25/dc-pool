import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail } from 'lucide-react';

const teamMembers = [
  {
    name: 'David Clouser',
    role: 'Owner',
    image: '/placeholder.svg?height=300&width=300',
    email: 'david@dcpoolservice.com',
    phone: '770-262-0092',
  },
  {
    name: 'Corey Adams',
    role: 'Head of Sales',
    image: '/placeholder.svg?height=300&width=300',
    email: 'corey@dcpoolservice.com',
    phone: '770-802-3997',
  },
];

export function CallToAction() {
  return (
    <section id='contact' className='py-20 bg-primary text-white'>
      <div className='container mx-auto px-4'>
        <h2 className='text-3xl font-bold text-center mb-12'>Get in Touch</h2>
        <div className='grid md:grid-cols-2 gap-8'>
          {teamMembers.map((member) => (
            <Card
              key={member.name}
              className='bg-white/10 border-white/20 backdrop-blur-sm'
            >
              <CardHeader>
                <CardTitle className='text-2xl mb-2 text-white'>
                  {member.name}
                </CardTitle>
                <p className='text-lg opacity-80 text-white'>{member.role}</p>
              </CardHeader>
              <CardContent className='space-y-4'>
                <Button
                  asChild
                  variant='secondary'
                  className='w-full justify-start'
                >
                  <a href={`mailto:${member.email}`}>
                    <Mail className='mr-2 h-4 w-4' />
                    {member.email}
                  </a>
                </Button>
                <Button
                  asChild
                  variant='secondary'
                  className='w-full justify-start'
                >
                  <a href={`tel:${member.phone}`}>
                    <Phone className='mr-2 h-4 w-4' />
                    {member.phone}
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className='mt-12 text-center'>
          <p className='text-xl mb-6'>
            Ready to elevate your commercial pool services?
          </p>
          <Button asChild size='lg' variant='secondary'>
            <a href='mailto:corey@dcpoolservice.com'>Contact Us Today</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
