import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const projects = [
  {
    title: 'Alys Beach, FL',
    description: 'Mechanical and Chemical Room Installation',
    images: '/alys-beach',
    totalImages: 6,
  },
  {
    title: 'Briarwood Park Brookhaven, GA',
    description: 'Mechanical Room Installation',
    images: '/briarwood-park',
    totalImages: 5,
  },
  {
    title: 'Cherokee County Aquatic Center Canton, GA',
    description: 'Diamond Brite Resurface For Outdoor Leisure Pool',
    images: '/cherokee-county',
    totalImages: 5,
  },
  {
    title: 'Downtown Alpharetta Fountain',
    description: 'Installed New LED Lighting With Equipment And Controls',
    images: '/alpharetta',
    totalImages: 3,
  },
  {
    title: 'Ensworth Aquatics Masters Nashville, TN',
    description: 'Defender Maintenance',
    images: '/ensworth',
    totalImages: 2,
  },
  {
    title: 'Georgia State University Indian Creek Lodge',
    description: 'LOOP-LOC Cover Installation',
    images: '/georgia-state-u',
    totalImages: 2,
  },
  {
    title: 'Houston County Warner Robin, GA',
    description: 'Mechanical Room, UV, and Defender Installation',
    images: '/houston-county',
    totalImages: 7,
  },
  {
    title: 'Kroc Center Greenville, SC',
    description: 'Defender Filtration System Installation',
    images: '/kroc',
    totalImages: 4,
  },
  {
    title: 'Oakleigh Subdivision Powder Springs, GA',
    description: 'Pool Resurface With Textured Deck Added On',
    images: '/oakleigh',
    totalImages: 2,
  },
  {
    title: 'West Gwinnett Aquatic Center Peachtree Corners, GA',
    description: 'ETS-UV Installation',
    images: '/west-gwinett',
    totalImages: 3,
  },
];

export const Projects = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    // autoplay: true,
    // autoplaySpeed: 5000,
    pauseOnHover: true,
    mobileFirst: true,
  };

  return (
    <section id='projects' className='py-20 bg-gray-50'>
      <div className='container mx-auto px-4'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className='text-center mb-12'
        >
          <h2 className='text-3xl font-bold mb-4'>Featured Projects</h2>
          <p className='text-muted-foreground max-w-2xl mx-auto'>
            Explore our portfolio of commercial pool installations and
            maintenance projects
          </p>
        </motion.div>
        <div className='grid sm:grid-cols-2 xl:grid-cols-3 grid-cols-1 gap-8'>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Card className='max-w-xl'>
                <CardContent className='p-0'>
                  {mounted && (
                    <Slider {...settings}>
                      {Array.from({ length: project.totalImages }).map(
                        (_, imageIndex) => (
                          <div key={imageIndex} className='relative'>
                            <div className='relative h-48 sm:h-64 md:h-80 w-full'>
                              <img
                                src={`${project.images}/${imageIndex + 1}.jpg`}
                                alt={`${project.title} - Image ${
                                  imageIndex + 1
                                }`}
                                className='w-full h-full object-cover'
                              />
                            </div>
                          </div>
                        )
                      )}
                    </Slider>
                  )}
                  <div className='p-4 sm:p-6'>
                    <h3 className='text-lg sm:text-xl font-semibold mb-2'>
                      {project.title}
                    </h3>
                    <p className='text-sm text-muted-foreground'>
                      {project.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
