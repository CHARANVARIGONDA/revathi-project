import { motion } from 'framer-motion';

const Achievements = () => {
  const stats = [
    { value: '5+', label: 'Years Experience' },
    { value: '500+', label: 'Clients Helped' },
    { value: 'M.Sc.', label: 'Psychology' },
    { value: '100%', label: 'Confidentiality' }
  ];

  return (
    <section className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-slate-800 text-center"
        >
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col gap-2">
              <span className="text-4xl md:text-5xl font-extrabold text-brand-400">
                {stat.value}
              </span>
              <span className="text-slate-400 font-medium tracking-wide uppercase text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
