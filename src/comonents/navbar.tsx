import { Menu, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function Navbar() {
  return (
    <header className='fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b'>
      <div className='w-full px-4'>
        <div className='flex h-16 items-center justify-between'>
          <div className='flex items-center space-x-2 sm:space-x-4'>
            <a href='/' className='flex items-center'>
              <img
                src='logo.png'
                alt='DC Pool Service'
                className='h-[50px] w-auto'
              />
            </a>
            <Button
              asChild
              variant='outline'
              size='sm'
              className='flex items-center'
            >
              <a href='tel:7702620092'>
                <Phone className='mr-2 h-4 w-4' />
                <span className='hidden sm:inline'>Call Now:</span> 770-262-0092
              </a>
            </Button>
          </div>
          <nav className='hidden md:flex items-center gap-6'>
            <a
              href='#services'
              className='text-sm font-medium hover:text-primary transition-colors'
            >
              Services
            </a>
            <a
              href='#projects'
              className='text-sm font-medium hover:text-primary transition-colors'
            >
              Projects
            </a>
            {/* <a
              href='#testimonials'
              className='text-sm font-medium hover:text-primary transition-colors'
            >
              Testimonials
            </a> */}
            <Button asChild>
              <a href='#contact'>Contact Us</a>
            </Button>
          </nav>
          <Sheet>
            <SheetTrigger asChild className='md:hidden'>
              <Button variant='outline' size='icon'>
                <Menu className='h-6 w-6' />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <nav className='flex flex-col gap-4'>
                <a href='#services' className='text-sm font-medium'>
                  Services
                </a>
                <a href='#projects' className='text-sm font-medium'>
                  Projects
                </a>
                <a href='#clients' className='text-sm font-medium'>
                  Clients
                </a>
                <a href='#testimonials' className='text-sm font-medium'>
                  Testimonials
                </a>
                <Button asChild>
                  <a href='#contact'>Contact Us</a>
                </Button>
                {/* <Button asChild variant="outline">
                  <a href="tel:7702620092" className="flex items-center justify-center">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now: 770-262-0092
                  </a>
                </Button> */}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
