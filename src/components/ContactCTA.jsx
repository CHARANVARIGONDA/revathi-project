import { motion } from 'framer-motion';

const ContactCTA = ({ onBookSession }) => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Take the first step towards better mental health
          </h2>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            You don't have to navigate your challenges alone. Let's work together to build the life and mindset you deserve.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBookSession}
            className="bg-brand-500 text-white px-10 py-5 rounded-full text-xl font-bold shadow-xl shadow-brand-500/30 hover:shadow-brand-500/50 hover:bg-brand-600 transition-all"
          >
            Book Your Session Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTA;
