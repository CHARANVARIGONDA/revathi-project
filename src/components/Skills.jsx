import { motion } from 'framer-motion';

const tags = [
  'Parenting',
  'Education / Exam',
  'Self-Development',
  'Work Related',
  'Career / Unemployment',
  'Anxiety',
  'Depression',
  'Relationship'
];

const Skills = () => {
  return (
    <section id="specializations" className="py-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold text-slate-800 mb-8">More Areas of Expertise</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {tags.map((tag, index) => (
            <motion.span
              key={index}
              whileHover={{ scale: 1.05, y: -2 }}
              className="px-6 py-3 bg-white text-slate-600 font-medium rounded-full border border-slate-200 shadow-sm cursor-default hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 transition-colors"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
