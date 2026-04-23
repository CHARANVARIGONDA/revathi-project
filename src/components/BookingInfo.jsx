import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const BookingInfo = () => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('available'); // 'available' or 'booked'

  useEffect(() => {
    fetchSlots();
  }, []);

  const fetchSlots = async () => {
    try {
      const response = await fetch("http://localhost:3000/slots");
      const data = await response.json();
      setSlots(data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching slots", err);
      setLoading(false);
    }
  };

  const availableSlots = slots.filter(slot => !slot.booked);
  const bookedSlots = slots.filter(slot => slot.booked);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2 
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pt-32 pb-16 px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calendar size={32} className="text-brand-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900">Booking Information</h1>
          </div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            View all available and booked session slots. Click "Book Now" to schedule your session.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-4 mb-12 justify-center"
        >
          <button
            onClick={() => setActiveTab('available')}
            className={`px-8 py-3 rounded-full font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'available'
                ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/30'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'
            }`}
          >
            <CheckCircle size={20} />
            Available Slots ({availableSlots.length})
          </button>
          <button
            onClick={() => setActiveTab('booked')}
            className={`px-8 py-3 rounded-full font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'booked'
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/30'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
            }`}
          >
            <AlertCircle size={20} />
            Booked Slots ({bookedSlots.length})
          </button>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <Loader2 size={48} className="text-brand-600 animate-spin mb-4" />
            <p className="text-slate-600 font-medium">Loading booking information...</p>
          </motion.div>
        )}

        {!loading && (
          <>
            {/* Available Slots */}
            {activeTab === 'available' && (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {availableSlots.length === 0 ? (
                  <motion.div 
                    variants={itemVariants}
                    className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-slate-200"
                  >
                    <Clock size={48} className="text-slate-300 mx-auto mb-4" />
                    <p className="text-xl font-semibold text-slate-600 mb-2">No Available Slots</p>
                    <p className="text-slate-500">All time slots are currently booked. Please check back later!</p>
                  </motion.div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {availableSlots.map((slot, idx) => (
                      <motion.div
                        key={slot.id}
                        variants={itemVariants}
                        className="bg-white border-2 border-green-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-green-400 transition-all group"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="bg-green-100 p-3 rounded-xl">
                            <Clock size={24} className="text-green-600" />
                          </div>
                          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">AVAILABLE</span>
                        </div>
                        
                        <div className="mb-6">
                          <p className="text-sm text-slate-600 mb-1">Time Slot</p>
                          <p className="text-3xl font-bold text-slate-900">{slot.time}</p>
                        </div>

                        <a
                          href="/services"
                          className="w-full bg-green-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-green-600/20 hover:bg-green-700 hover:shadow-green-600/40 transition-all text-center block group-hover:scale-105"
                        >
                          Book Now
                        </a>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Booked Slots */}
            {activeTab === 'booked' && (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {bookedSlots.length === 0 ? (
                  <motion.div 
                    variants={itemVariants}
                    className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-slate-200"
                  >
                    <CheckCircle size={48} className="text-slate-300 mx-auto mb-4" />
                    <p className="text-xl font-semibold text-slate-600 mb-2">No Booked Slots</p>
                    <p className="text-slate-500">All time slots are currently available!</p>
                  </motion.div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bookedSlots.map((slot, idx) => (
                      <motion.div
                        key={slot.id}
                        variants={itemVariants}
                        className="bg-gradient-to-br from-slate-50 to-slate-100 border-2 border-slate-300 rounded-2xl p-6 shadow-sm relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 w-20 h-20 bg-slate-200 rounded-full -mr-10 -mt-10 opacity-50"></div>
                        
                        <div className="flex items-start justify-between mb-4 relative z-10">
                          <div className="bg-slate-200 p-3 rounded-xl">
                            <Clock size={24} className="text-slate-600" />
                          </div>
                          <span className="px-3 py-1 bg-slate-200 text-slate-700 text-xs font-bold rounded-full">BOOKED</span>
                        </div>
                        
                        <div className="mb-4 relative z-10">
                          <p className="text-sm text-slate-600 mb-1">Time Slot</p>
                          <p className="text-3xl font-bold text-slate-900 line-through decoration-slate-400 decoration-2">{slot.time}</p>
                        </div>

                        <div className="p-4 bg-white/50 rounded-xl relative z-10">
                          <p className="text-xs text-slate-600 mb-1 font-semibold">BOOKED BY</p>
                          <p className="text-lg font-bold text-slate-800">{slot.bookedBy}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </>
        )}

        {/* Info Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 bg-gradient-to-r from-brand-50 to-blue-50 rounded-3xl p-8 border border-brand-200"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <Calendar size={28} className="text-brand-600" />
            How to Book a Session
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-brand-600 text-white font-bold text-lg">1</div>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">View Available Slots</h3>
                <p className="text-slate-600 text-sm">Check the available time slots shown in the green cards above.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-brand-600 text-white font-bold text-lg">2</div>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">Select Your Service</h3>
                <p className="text-slate-600 text-sm">Choose from our specialized therapy services tailored to your needs.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-brand-600 text-white font-bold text-lg">3</div>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">Complete Booking</h3>
                <p className="text-slate-600 text-sm">Fill in your details and proceed with payment to confirm your session.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BookingInfo;
