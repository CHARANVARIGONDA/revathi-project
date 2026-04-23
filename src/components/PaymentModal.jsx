import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, CreditCard, Wallet, Loader2 } from 'lucide-react';

const PaymentModal = ({ isOpen, onClose, service }) => {
  const [step, setStep] = useState(1); // 1: Details, 2: Payment, 3: Processing, 4: Success
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '' });

  useEffect(() => {
    if (isOpen) {
      // Fetch available slots from backend
      fetch("http://localhost:3000/slots")
        .then(res => res.json())
        .then(data => setSlots(data))
        .catch(err => console.error("Error fetching slots", err));
    } else {
      // Reset state when modal closes
      setStep(1);
      setSelectedSlot(null);
      setFormData({ name: '', email: '' });
      setPaymentMethod('card');
    }
  }, [isOpen]);

  if (!isOpen || !service) return null;

  const handleNext = () => {
    if (!formData.name || !formData.email || !selectedSlot) {
      alert("Please fill in all details and select a time slot.");
      return;
    }
    setStep(step + 1);
  };
  
  const handlePay = async () => {
    setStep(3);
    
    try {
      // Make real POST request to book the slot
      const response = await fetch("http://localhost:3000/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slotId: selectedSlot,
          name: formData.name,
          email: formData.email,
          serviceId: service.id
        })
      });

      const data = await response.json();

      if (data.success) {
        setStep(4);
      } else {
        alert("Booking failed: " + data.message);
        setStep(1); // Go back if failed
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert("Network error occurred.");
      setStep(1);
    }
  };

  const selectedSlotData = slots.find(s => s.id === selectedSlot);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          {step !== 4 && step !== 3 && (
            <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 sticky top-0 z-10">
              <h2 className="text-xl font-bold text-slate-900">
                {step === 1 ? 'Confirm Booking Details' : 'Payment Gateway'}
              </h2>
              <button 
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          )}

          {/* Body Content */}
          <div className="p-6">
            
            {/* STEP 1: Details */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="bg-brand-50 p-4 rounded-2xl mb-6">
                  <h3 className="font-bold text-slate-900 mb-1">{service.name}</h3>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">{service.duration} mins</span>
                    <span className="font-bold text-brand-700">₹{service.price}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Your Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-400 outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-400 outline-none" 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Available Slots (Today)</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {slots.length === 0 ? (
                         <div className="col-span-full py-4 text-center text-sm text-slate-500">Loading slots...</div>
                      ) : (
                         slots.map(slot => (
                           <button
                             key={slot.id}
                             disabled={slot.booked}
                             onClick={() => setSelectedSlot(slot.id)}
                             className={`min-h-[3rem] px-2 py-3 rounded-xl border-2 transition-all flex flex-col items-center justify-center text-sm
                               ${slot.booked 
                                 ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-70' 
                                 : selectedSlot === slot.id
                                   ? 'bg-brand-50 border-brand-500 text-brand-800 font-bold shadow-md'
                                   : 'bg-white border-slate-200 text-slate-700 hover:border-brand-300 hover:bg-slate-50'
                               }
                             `}
                           >
                             <span className={slot.booked ? 'line-through decoration-slate-400' : ''}>{slot.time}</span>
                             {slot.booked && (
                               <span className="text-[10px] uppercase font-bold text-slate-500 mt-1 max-w-full truncate px-1" title={`Booked by ${slot.bookedBy}`}>
                                 {slot.bookedBy}
                               </span>
                             )}
                           </button>
                         ))
                      )}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleNext}
                  disabled={!formData.name || !formData.email || !selectedSlot}
                  className="w-full mt-8 bg-slate-900 text-white font-bold py-3.5 rounded-xl shadow-lg hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed disabled:shadow-none transition-all"
                >
                  Proceed to Pay ₹{service.price}
                </button>
              </motion.div>
            )}

            {/* STEP 2: Payment Gateway */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                
                <div className="mb-6">
                  <p className="text-slate-500 mb-2 font-medium text-sm">Choose Payment Method</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => setPaymentMethod('card')}
                      className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${paymentMethod === 'card' ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-100 bg-white text-slate-500 hover:border-slate-200'}`}
                    >
                      <CreditCard size={24} />
                      <span className="font-semibold text-sm">Card</span>
                    </button>
                    <button 
                      onClick={() => setPaymentMethod('upi')}
                      className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${paymentMethod === 'upi' ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-100 bg-white text-slate-500 hover:border-slate-200'}`}
                    >
                      <Wallet size={24} />
                      <span className="font-semibold text-sm">UPI</span>
                    </button>
                  </div>
                </div>

                {paymentMethod === 'card' ? (
                  <div className="space-y-4">
                    <div>
                      <input type="text" placeholder="Card Number" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50" />
                    </div>
                    <div className="flex gap-4">
                      <input type="text" placeholder="MM/YY" className="w-1/2 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50" />
                      <input type="text" placeholder="CVV" className="w-1/2 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50" />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 text-center py-4">
                    <div className="w-32 h-32 bg-slate-100 mx-auto rounded-xl flex items-center justify-center p-2 mb-2 border border-slate-200">
                       <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="QR" className="w-full h-full opacity-50" />
                    </div>
                    <p className="text-sm text-slate-500">Scan QR or enter UPI ID below</p>
                    <input type="text" placeholder="example@upi" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-center" />
                  </div>
                )}

                <div className="flex gap-3 mt-8">
                  <button onClick={() => setStep(1)} className="px-6 py-3.5 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors">
                    Back
                  </button>
                  <button onClick={handlePay} className="flex-1 bg-brand-500 text-brand-900 font-bold py-3.5 rounded-xl shadow-lg shadow-brand-500/20 hover:bg-brand-400 transition-colors">
                    Pay Now
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Processing */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 flex flex-col items-center justify-center">
                <Loader2 size={48} className="text-brand-500 animate-spin mb-4" />
                <h3 className="text-lg font-bold text-slate-900">Processing Payment...</h3>
                <p className="text-sm text-slate-500 mt-2">Please do not close this window</p>
              </motion.div>
            )}

            {/* STEP 4: Success */}
            {step === 4 && (
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-8 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-6">
                  <CheckCircle size={40} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Payment Successful!</h2>
                 <p className="text-slate-600 mb-8 max-w-sm">
                  Your session for <strong>{service.name}</strong> at <strong>{selectedSlotData?.time}</strong> has been secured. Your name has been added to our live available slots system seamlessly! 
                </p>
                <button 
                  onClick={onClose}
                  className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-slate-800 transition-colors"
                >
                  Done
                </button>
              </motion.div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default PaymentModal;
