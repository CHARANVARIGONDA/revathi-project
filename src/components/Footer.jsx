const Footer = () => {
  return (
    <footer className="bg-slate-900 py-12 text-slate-400 text-sm overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-xs">
              R
            </div>
            <span className="font-bold text-lg text-white tracking-tight">Revathi H</span>
          </div>
          <p className="max-w-xs leading-relaxed">
            Professional psychological counselling dedicated to helping you heal, grow, and navigate life's challenges.
          </p>
        </div>
        
        <div className="md:col-span-2 flex flex-col md:flex-row gap-12 md:justify-end">
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-xs">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-brand-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-brand-400 transition-colors">About</a></li>
              <li><a href="#specializations" className="hover:text-brand-400 transition-colors">Specializations</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-xs">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} Revathi H. All rights reserved.</p>
        <p className="text-slate-500">Premium Therapy Interface</p>
      </div>
    </footer>
  );
};

export default Footer;
