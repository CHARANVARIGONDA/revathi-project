import { motion } from 'framer-motion';
import { CloudRain, Wind, HeartHandshake, HeartCrack, Wine, ShieldAlert, BookOpen, Moon, Briefcase } from 'lucide-react';

const specializations = [
  { id: 'depression', title: 'Depression', desc: 'Feeling low, lack of motivation', icon: CloudRain },
  { id: 'anxiety', title: 'Anxiety', desc: 'Overthinking, panic, stress', icon: Wind },
  { id: 'relationship', title: 'Relationship Issues', desc: 'Conflicts, emotional disconnect', icon: HeartHandshake },
  { id: 'grief', title: 'Grief', desc: 'Loss, emotional healing', icon: HeartCrack },
  { id: 'addiction', title: 'Addiction', desc: 'Alcohol / substance dependency', icon: Wine },
  { id: 'trauma', title: 'Trauma', desc: 'Post-traumatic stress support', icon: ShieldAlert },
  { id: 'study', title: 'Study Concerns', desc: 'Focus, exams, pressure', icon: BookOpen },
  { id: 'lifestyle', title: 'Sleep/Eating Issues', desc: 'Lifestyle & mental health', icon: Moon },
  { id: 'career', title: 'Career Concerns', desc: 'Job stress, confusion', icon: Briefcase }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const HowIHelp = ({ selected, onSelect }) => {
  return (
    <section id="specializations" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <h2 className="text-sm font-bold text-brand-600 tracking-widest uppercase mb-3">Targeted Care</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">How I Can Help You</h3>
          <p className="text-lg text-slate-600">
            Select your primary concern below to customize your booking experience. Your path forward starts with identifying what's holding you back.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {specializations.map((spec) => {
            const Icon = spec.icon;
            const isSelected = selected === spec.id;
            
            return (
              <motion.button
                key={spec.id}
                variants={itemVariants}
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect(isSelected ? null : spec.id)}
                className={`relative text-left p-6 md:p-8 rounded-3xl border-2 transition-all duration-300 isolate overflow-hidden group ${
                  isSelected 
                    ? 'border-brand-400 bg-brand-50 shadow-xl shadow-brand-500/10' 
                    : 'border-slate-100 bg-white hover:border-slate-200 shadow-md hover:shadow-xl hover:-translate-y-1'
                }`}
              >
                {/* Background glow effect on selected state */}
                {isSelected && (
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-100 to-transparent -z-10 animate-pulse"></div>
                )}
                
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors ${
                  isSelected 
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30' 
                    : 'bg-slate-50 text-slate-700 group-hover:bg-brand-50 group-hover:text-brand-600'
                }`}>
                  <Icon size={26} strokeWidth={isSelected ? 2.5 : 2} />
                </div>
                
                <h4 className={`text-xl font-bold mb-2 transition-colors ${isSelected ? 'text-slate-900' : 'text-slate-800'}`}>
                  {spec.title}
                </h4>
                <p className="text-slate-500 text-sm md:text-base leading-relaxed">
                  {spec.desc}
                </p>
                
                {/* Active indicator */}
                {isSelected && (
                  <div className="absolute top-6 right-6 w-3 h-3 bg-brand-500 rounded-full ring-4 ring-brand-100"></div>
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default HowIHelp;
