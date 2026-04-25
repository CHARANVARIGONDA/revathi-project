import { motion } from 'framer-motion';
import { Clock, IndianRupee } from 'lucide-react';

const fallbackServiceImage = 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80';
const serviceImageFallbacks = {
  'Depression Counselling': 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80',
  'Anxiety Counselling': 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
  'Relationship Issues': 'https://images.unsplash.com/photo-1516685018646-5492645812c9?auto=format&fit=crop&w=800&q=80',
  'Trauma Therapy': 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&w=800&q=80'
};

const ServiceCard = ({ service, manualImageUrls, onBookNow }) => {
  const imageSrc = manualImageUrls?.[service.id] || service.image || serviceImageFallbacks[service.name] || fallbackServiceImage;
  const handleImageError = (e) => {
    e.target.src = fallbackServiceImage;
  };

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col h-full"
    >
      <div className="relative h-56 overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          whileHover={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          src={imageSrc} 
          alt={service.name || 'Service image'} 
          className="w-full h-full object-cover bg-slate-200"
          onError={handleImageError}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-bold text-white mb-1">{service.name}</h3>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
          {service.description}
        </p>

        <div className="flex bg-slate-50 rounded-2xl p-4 mb-6">
          <div className="flex-1 flex items-center gap-2 border-r border-slate-200">
            <IndianRupee className="text-brand-500 w-5 h-5" />
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Price</p>
              <p className="font-bold text-slate-800">₹{service.price}</p>
            </div>
          </div>
          <div className="flex-1 flex items-center gap-2 pl-4">
            <Clock className="text-brand-500 w-5 h-5" />
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Duration</p>
              <p className="font-bold text-slate-800">{service.duration} min</p>
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onBookNow(service)}
          className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold tracking-wide shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-colors"
        >
          Book Now
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
