import './App.css';
import { CallToAction } from './comonents/contact-us';
import { Hero } from './comonents/hero';
import { Navbar } from './comonents/navbar';
import { Projects } from './comonents/projects';
import { Services } from './comonents/services';

export const App = () => {
  return (
    <main className='scroll-smooth w-full h-full'>
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <CallToAction />
    </main>
  );
};
