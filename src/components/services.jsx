import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import ServiceCard from "./ServiceCard";
import PaymentModal from "./PaymentModal";

function Services() {
    const [services, setservices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [manualImageUrls, _setManualImageUrls] = useState({
        depression: 'https://plus.unsplash.com/premium_photo-1690418709056-fd0f36e2eb45?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZGVwcmVzc2lvbiUyMGNvdW5zZWxsaW5nJTIwaW1hZ2VzfGVufDB8fDB8fHww',
        anxiety: 'https://media.istockphoto.com/id/1435001168/photo/a-teen-girl-in-psychotherapy.webp?a=1&b=1&s=612x612&w=0&k=20&c=4rv9BoKVy7HNlwZ7xRwlx2I3r6Yte1BWgAAa16eHqxk=',
        relationship: 'https://images.unsplash.com/photo-1534630103086-5b1c106f74e0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHJlbGF0aW9uc2hpcCUyMGNvdW5zZWxsaW5nJTIwaW1hZ2VzfGVufDB8fDB8fHww',
        grief: 'https://plus.unsplash.com/premium_photo-1669635062506-50d1c0577f75?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c3RyZXNzfGVufDB8fDB8fHww',
        addiction: 'https://images.unsplash.com/photo-1620302044732-9e2161517ecd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YWRkaWN0aW9ufGVufDB8fDB8fHww',
        trauma: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHJhdW1hfGVufDB8fDB8fHww'
    });
    // If the default images are not right, paste your own URLs here.
    // Example: { depression: 'https://...', anxiety: 'https://...', relationship: 'https://...' }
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
                                manualImageUrls={manualImageUrls}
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