import Hero from '../components/Hero';
import HowIHelp from '../components/HowIHelp';
import About from '../components/About';
import Achievements from '../components/Achievements';
import Testimonials from '../components/Testimonials';
import Skills from '../components/Skills';
import ContactCTA from '../components/ContactCTA';

const Home = ({ 
  handleBookSession, 
  selectedSpecialization, 
  setSelectedSpecialization 
}) => {
  return (
    <>
      <Hero onBookSession={handleBookSession} />
      
      <HowIHelp 
        selected={selectedSpecialization} 
        onSelect={setSelectedSpecialization} 
      />
      
      <About />
      
      <Achievements />
      
      <Testimonials />
      
      <Skills />
      
      <ContactCTA onBookSession={handleBookSession} />
    </>
  );
};

export default Home;
