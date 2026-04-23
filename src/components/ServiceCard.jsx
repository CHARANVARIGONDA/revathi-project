import { motion } from 'framer-motion';
import { Clock, IndianRupee } from 'lucide-react';

const ServiceCard = ({ service, onBookNow }) => {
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
          src={service.image} 
          alt={service.name} 
          className="w-full h-full object-cover"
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
