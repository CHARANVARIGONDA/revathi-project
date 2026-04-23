import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import ServiceCard from "./ServiceCard";
import PaymentModal from "./PaymentModal";

function Services() {
    const [services, setservices] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Payment Modal State
    const [selectedService, setSelectedService] = useState(null);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

    useEffect(() => {
        fetch("http://localhost:3000/services")
            .then((response) => response.json())
            .then((data) => {
                setservices(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching services:", error);
                setLoading(false);
            });
    }, []);

    const handleBookNow = (service) => {
        setSelectedService(service);
        setIsPaymentModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-brand-50 pt-32 pb-24 relative overflow-hidden">
            
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
                <div className="absolute top-48 right-0 w-96 h-96 bg-brand-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-block py-1.5 px-4 rounded-full bg-brand-100 text-brand-800 text-sm font-semibold tracking-wide mb-4"
                    >
                        How I Can Help
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4"
                    >
                        Explore My Services
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg text-slate-600 max-w-2xl mx-auto"
                    >
                        Choose the right path for your journey. A safe, confidential space dedicated to your emotional well-being.
                    </motion.p>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Loader2 size={48} className="text-brand-500 animate-spin mb-4" />
                        <p className="text-slate-600">Loading services...</p>
                    </div>
                ) : (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {services.map((service) => (
                            <ServiceCard 
                                key={service.id} 
                                service={service} 
                                onBookNow={handleBookNow} 
                            />
                        ))}
                    </motion.div>
                )}
            </div>

            <PaymentModal 
                isOpen={isPaymentModalOpen}
                onClose={() => setIsPaymentModalOpen(false)}
                service={selectedService}
            />

        </div>
    );
}

export default Services;