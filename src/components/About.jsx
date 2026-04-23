import { motion } from 'framer-motion';
import { UserCheck, ShieldCheck, Zap } from 'lucide-react';

const About = () => {
  const points = [
    {
      icon: UserCheck,
      title: 'Personalized Approach',
      desc: 'Therapy tailored to your unique personal story, lifestyle, and specific mental health goals.'
    },
    {
      icon: ShieldCheck,
      title: 'Confidential Support',
      desc: 'A strictly private, judgment-free space where you can share your deepest concerns safely.'
    },
    {
      icon: Zap,
      title: 'Practical Guidance',
      desc: 'Actionable strategies and coping mechanisms that you can implement in your daily life.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-50 rounded-l-[100px] opacity-50 -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold text-brand-600 tracking-widest uppercase mb-3">About Revathi H</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Therapy rooted in empathy and science.</h3>
            
            <div className="space-y-6 text-lg text-slate-600">
              <p>
                As a Master's degree holder in Psychological Counselling and an M.Phil Clinical Psychology Trainee, 
                I combine strong academic foundations with deep empathy.
              </p>
              <p>
                My philosophy is simple: healing is not a linear journey, but with the right guidance, 
                it is a possible one. We work together to unpack the past, navigate the present, and build a resilient future.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {points.map((point, index) => {
              const Icon = point.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex gap-6 items-start hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-brand-100 text-brand-600 rounded-2xl flex items-center justify-center shrink-0">
                    <Icon size={28} strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">{point.title}</h4>
                    <p className="text-slate-600 leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
