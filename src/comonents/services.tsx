'use client';

import { motion } from 'framer-motion';
import {
  PocketIcon as Pool,
  Sun,
  Gauge,
  PaintBucket,
  Grid,
  Footprints,
  Accessibility,
  InspectionPanel,
  SaveOff,
  GlassWater,
  WavesLadder,
  AirVent,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const services = [
  {
    title: 'Installation and Renovation ',
    description:
      "Ensure efficient water circulation and filtration by designing or upgrading pump rooms to optimize performance, enhance safety, and extend the lifespan of your pool's equipment.",
    icon: InspectionPanel,
  },
  {
    title: 'Filtration Systems',
    description:
      'Installation and maintenance of various filter types including sand, cartridge, and Defender. ',
    icon: Pool,
  },
  {
    title: 'Neptune-Benson Defender',
    description:
      'High-performance, ultra-fine pool filtration system capable of filtering particles down to 1 micron, providing highly effective removal of fine debris and contaminants from pool water.',
    icon: Sun,
  },
  {
    title: 'Variable Frequency Drives',
    description:
      'Optimize pool motor performance by adjusting the speed and power to match the specific demand, improving energy efficiency, increasing savings and extending the lifespan of the motor.',
    icon: Gauge,
  },
  {
    title: 'Pool Resurfacing',
    description:
      'Restores your pool’s appearance and structural integrity, providing a smooth, durable surface that enhances both its beauty and functionality, while increasing its lifespan.',
    icon: PaintBucket,
  },
  {
    title: 'Deck Resurfacing',
    description:
      'Enhance the safety, appearance, and durability of your pool area by repairing cracks and adding a stylish, slip-resistant finish that withstands the elements.',
    icon: Grid,
  },
  {
    title: 'UV/ ETS-UV Systems',
    description:
      'An eco-friendly and chemical-free way to sanitize your pool water, effectively killing bacteria and algae. Helps Reduce Chloramines, minimizing chlorine odors. ',
    icon: Footprints,
  },
  {
    title: 'Lane Tile Installation',
    description: 'Precision lane tile placement during pool resurfacing',
    icon: Grid,
  },
  {
    title: 'Pool Lift Installation',
    description: 'ADA-compliant pool lift systems for accessibility',
    icon: Accessibility,
  },
  {
    title: 'Automatic Controller',
    description:
      'Automatically regulates and monitors pool water chemistry, precisely dosing chemicals like chlorine or pH adjusters to maintain balanced and safe water conditions.',
    icon: Gauge,
  },
  {
    title: 'Safety Covers',
    description:
      'Provides a secure barrier that prevents accidental falls and keeps debris out, ensuring the pool is safe when not in use and helping to maintain water quality.',
    icon: SaveOff,
  },
  {
    title: 'Chemical Treatment Systems',
    description:
      'Help maintain water balance by controlling factors like pH, alkalinity, and sanitization levels using chlorine, acid, and CO2 feeding systems.',
    icon: Grid,
  },
  {
    title: 'Waterslide Repair and Renovation',
    description:
      "Restore the slide's smoothness, enhance its appearance, and protect it from wear and environmental damage, ensuring a safer and more visually appealing experience for users.",
    icon: GlassWater,
  },
  {
    title: 'Custom Grating and Drainage',
    description: `Covers drains and filtration systems, preventing debris from entering while allowing water to flow efficiently and safely through the pool's drainage system.`,
    icon: Sun,
  },
  {
    title: 'Deck Equipment',
    description: `A range of products like pool ladders, handrails, diving boards, lane dividers, and starting platforms that enhance safety, accessibility, and comfort around the pool area.`,
    icon: WavesLadder,
  },
  {
    title: 'Chemical Sales',
    description:
      'We offer a wide range of high-quality pool chemicals to help you maintain perfect water balance, ensuring a clean, safe, and enjoyable swimming experience.',
    icon: AirVent,
  },
];

export function Services() {
  return (
    <section id='services' className='py-20 gradient-bg gradient-text'>
      <div className='container mx-auto px-4'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className='text-center mb-12'
        >
          <h2 className='text-3xl font-bold mb-4'>Our Services</h2>
          <p className='opacity-80 max-w-2xl mx-auto'>
            Comprehensive commercial pool services tailored to your facility's
            needs
          </p>
        </motion.div>
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className='h-full'
            >
              <Card className='bg-white/10 border-white/20 backdrop-blur-sm gradient-text h-full flex flex-col'>
                <CardHeader className='flex-grow-0'>
                  <div className='flex items-center justify-center h-16 w-16 rounded-full bg-primary/20 mb-4'>
                    <service.icon className='h-8 w-8 text-white' />
                  </div>
                  <CardTitle className='text-xl mb-2'>
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className='flex-grow flex items-center'>
                  <p className='opacity-80 text-sm'>{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
