import { motion } from 'framer-motion';

const Hero = ({ onBookSession }) => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden bg-brand-50">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-32 -right-24 w-96 h-96 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-24 left-32 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10 w-full">
        
        {/* Left Column (Text) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-block py-1.5 px-4 rounded-full bg-brand-100 text-brand-800 text-sm font-semibold tracking-wide w-max">
            Psychological Counsellor • Revathi H
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight tracking-tight">
            Helping You <span className="text-brand-600 relative">
              Heal
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-300 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="transparent"/>
              </svg>
            </span>,
            <br /> Grow & Move Forward
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg">
            A safe, confidential space dedicated to your emotional well-being, personal growth, and resolving life's complex challenges.
          </p>
          
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBookSession}
              className="bg-slate-900 text-white px-8 py-4 rounded-full font-semibold shadow-xl shadow-slate-900/20 hover:shadow-slate-900/40 transition-all text-lg"
            >
              Book Session
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/services"
              className="bg-white text-slate-900 px-8 py-4 rounded-full font-semibold shadow-md border border-slate-100 hover:border-slate-200 transition-all text-lg"
            >
              Explore Services
            </motion.a>
          </div>
        </motion.div>

        {/* Right Column (Image) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative flex justify-center md:justify-end"
        >
          {/* Subtle decoration behind image */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-300 to-transparent rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
          
          <div className="bg-white p-4 rounded-[3rem] shadow-2xl relative w-full max-w-md aspect-[4/5] overflow-hidden">
             {/* Using a nice placeholder colored block that feels premium since we don't have a specific image */}
             <div className="w-full h-full rounded-[2.5rem] bg-slate-100 flex flex-col items-center justify-center text-slate-400 overflow-hidden relative">
                <div className="w-full h-full bg-gradient-to-br from-brand-100 to-slate-200"></div>
                {/* Abstract shape simulating portrait */}
                <svg className="absolute bottom-0 w-3/4 text-slate-300/50" viewBox="0 0 200 200" fill="currentColor">
                  <path d="M 50 200 Q 50 100 100 80 Q 150 100 150 200 Z" />
                  <circle cx="100" cy="50" r="35" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold uppercase tracking-widest text-slate-800/40 mix-blend-overlay">Revathi H</span>
                </div>
             </div>
          </div>

          {/* Floating badge */}
          <motion.div 
             animate={{ y: [0, -10, 0] }}
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             className="absolute -bottom-6 -left-6 bg-white p-4 lg:p-5 rounded-2xl shadow-xl border border-slate-50 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-bold text-xl">
              5+
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Experience</p>
              <p className="font-bold text-slate-800">Years of Practice</p>
            </div>
          </motion.div>
        </motion.div>
        
      </div>
    </section>
  );
};

export default Hero;
