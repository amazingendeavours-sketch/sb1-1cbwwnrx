import { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import About from './components/About';
import Contact from './components/Contact';
import ServiceDetail from './components/ServiceDetail';
import { serviceDataMap } from './data/serviceData';

function App() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const handleServiceClick = (slug: string) => {
    setSelectedService(slug);
  };

  const handleCloseService = () => {
    setSelectedService(null);
  };

  if (selectedService && serviceDataMap[selectedService]) {
    return <ServiceDetail service={serviceDataMap[selectedService]} onClose={handleCloseService} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a2332] via-[#243447] to-[#1a2332]">
      <Navigation />
      <Hero onServiceClick={handleServiceClick} />
      <Services onServiceClick={handleServiceClick} />
      <Process />
      <About />
      <Contact />
    </div>
  );
}

export default App;
