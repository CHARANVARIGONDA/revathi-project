import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Services from './components/services';
import BookingInfo from './components/BookingInfo';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';
import Home from './pages/Home';

function App() {
  const navigate = useNavigate();
  const [selectedSpecialization, setSelectedSpecialization] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Map ID to readable title
  const specTitles = {
    depression: 'Depression',
    anxiety: 'Anxiety',
    relationship: 'Relationship Issues',
    grief: 'Grief',
    addiction: 'Addiction',
    trauma: 'Trauma',
    study: 'Study Concerns',
    lifestyle: 'Sleep/Eating Issues',
    career: 'Career Concerns'
  };

  const handleBookSession = () => {
    navigate('/services');
  };

  return (
    <div className="min-h-screen relative font-sans text-slate-800 selection:bg-brand-200 selection:text-brand-900">
      
      <Navbar onBookSession={handleBookSession} />
      
      <main>
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                handleBookSession={handleBookSession}
                selectedSpecialization={selectedSpecialization}
                setSelectedSpecialization={setSelectedSpecialization}
              />
            } 
          />
          <Route path="/booking-info" element={<BookingInfo />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </main>

      <Footer />

      <BookingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedConcern={selectedSpecialization ? specTitles[selectedSpecialization] : null}
      />

    </div>
  );
}

export default App;
