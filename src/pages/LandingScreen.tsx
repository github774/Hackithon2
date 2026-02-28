import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Sparkles, ArrowRight } from 'lucide-react';
import BackgroundStars from '../components/BackgroundStars';
import { motion } from 'framer-motion';

const LandingScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden bg-galaxy-900">
      <BackgroundStars />
      
      {/* Dynamic Galaxy Portal Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-galaxy-accent-teal/10 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-galaxy-accent-purple/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-galaxy-accent-teal text-sm font-semibold mb-10"
        >
          <Sparkles className="w-4 h-4" />
          <span className="tracking-wide uppercase text-[10px]">A new dimension of social connection</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none mb-8"
        >
          Social <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30">Gravity</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xl md:text-2xl font-medium text-white/80 max-w-2xl mx-auto leading-relaxed mb-4"
        >
          See who you really connect with.
        </motion.p>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-lg text-white/40 max-w-lg mx-auto font-light leading-relaxed mb-12"
        >
          Anonymous until you choose to meet. Personality first, privacy-first, and zero dark patterns.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-6 justify-center w-full max-w-md"
        >
          <Button 
            variant="accent-teal" 
            size="lg" 
            className="group text-lg px-10 py-7 rounded-full font-bold shadow-2xl shadow-galaxy-accent-teal/20"
            onClick={() => navigate('/quiz')}
          >
            Start Personality Quiz
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-10 py-7 rounded-full border-white/10 hover:bg-white/5 hover:border-white/20 transition-all font-bold"
            onClick={() => navigate('/signup')}
          >
            Log in
          </Button>
        </motion.div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-galaxy-900 to-transparent z-10 pointer-events-none" />
    </div>
  );
};

export default LandingScreen;
