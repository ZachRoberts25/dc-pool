'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className='relative min-h-screen flex items-center justify-center overflow-hidden'>
      <div className='absolute inset-0 z-0'>
        <img
          src='/commerical-pool.jpeg'
          alt='Luxury commercial pool at resort'
          className='object-cover h-full w-full'
        />
        <div className='absolute inset-0 bg-black/50' />
      </div>
      <div className='container mx-auto px-4 z-10'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className='max-w-3xl mx-auto text-center text-white p-8 rounded-lg'
        >
          <h1 className='text-4xl md:text-6xl font-extrabold mb-6 [text-shadow:_2px_2px_4px_rgb(0_0_0_/_80%)]'>
            Service Beyond Expectation
          </h1>
          <p className='text-xl mb-8 font-medium [text-shadow:_1px_1px_2px_rgb(0_0_0_/_50%)]'>
            Professional Installation, renovation and maintenance for commercial
            facilities.
          </p>
          <div className='flex justify-center'>
            <Button size='lg' asChild className='text-lg'>
              <a href='#contact'>Contact Us</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
