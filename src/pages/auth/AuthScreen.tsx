import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Shield, Lock, Eye, EyeOff, Sparkles, ArrowRight, Fingerprint, Mail } from 'lucide-react';
import BackgroundStars from '../../components/BackgroundStars';

const AuthScreen: React.FC = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/quiz');
    }, 1500);
  };

  return (
    <div className="relative min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-6 overflow-hidden">
      <BackgroundStars />
      
      {/* Background Atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-galaxy-accent-teal/5 via-transparent to-galaxy-accent-purple/5 pointer-events-none" />
      
      <main className="relative z-10 w-full max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-white/40">
              <Shield className="w-3 h-3 text-galaxy-accent-teal" />
              <span>Identity Protection Protocol</span>
            </div>
            <h1 className="text-5xl font-black tracking-tighter">
              {mode === 'signup' ? 'Create Star' : 'Return to Orbit'}
            </h1>
            <p className="text-white/30 text-sm font-medium">
              {mode === 'signup' 
                ? 'Join the social galaxy. Anonymous by default.' 
                : 'Welcome back, explorer. Identity remains masked.'}
            </p>
          </div>

          <Card className="p-10 bg-white/[0.02] border-white/10 backdrop-blur-3xl rounded-[3rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-galaxy-accent-teal to-galaxy-accent-purple opacity-50" />
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] ml-4">Access Identifier</label>
                  <div className="relative">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input 
                      type="email" 
                      placeholder="email@constellation.com"
                      required
                      className="w-full bg-white/5 border border-white/5 rounded-2xl py-5 pl-14 pr-6 text-sm font-medium focus:outline-none focus:border-galaxy-accent-teal/40 focus:bg-white/[0.08] transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] ml-4">Secure Key</label>
                  <div className="relative">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input 
                      type={showPassword ? 'text' : 'password'} 
                      placeholder="••••••••"
                      required
                      className="w-full bg-white/5 border border-white/5 rounded-2xl py-5 pl-14 pr-14 text-sm font-medium focus:outline-none focus:border-galaxy-accent-purple/40 focus:bg-white/[0.08] transition-all"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {mode === 'signup' && (
                <div className="flex items-start gap-3 p-4 bg-galaxy-accent-teal/5 border border-galaxy-accent-teal/10 rounded-2xl">
                  <div className="mt-0.5">
                    <input type="checkbox" required className="rounded border-white/10 bg-white/5 text-galaxy-accent-teal focus:ring-galaxy-accent-teal" />
                  </div>
                  <p className="text-[10px] font-medium text-white/40 leading-relaxed">
                    I agree to the <span className="text-white/60 underline">Galaxy Protocol</span> and understand my real identity will never be shown to strangers.
                  </p>
                </div>
              )}

              <Button 
                variant="accent-teal" 
                className="w-full py-8 rounded-3xl font-black uppercase tracking-widest flex items-center justify-center gap-3 relative overflow-hidden group"
                disabled={isLoading}
              >
                {isLoading ? (
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <>
                    <span>{mode === 'signup' ? 'Initiate Sequence' : 'Login'}</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-10 pt-8 border-t border-white/5 flex flex-col items-center gap-6">
              <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">
                {mode === 'signup' ? 'Already a star?' : 'New to the galaxy?'}
                <button 
                  onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}
                  className="ml-2 text-galaxy-accent-teal hover:text-galaxy-accent-teal/80 transition-colors"
                >
                  {mode === 'signup' ? 'Login' : 'Signup'}
                </button>
              </p>

              <div className="flex items-center gap-4 w-full opacity-30">
                <div className="h-px bg-white/10 flex-1" />
                <span className="text-[8px] font-black uppercase tracking-[0.3em]">Secure Biometrics</span>
                <div className="h-px bg-white/10 flex-1" />
              </div>

              <div className="flex gap-4">
                <Button variant="ghost" className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 p-0 flex items-center justify-center hover:bg-white/10 transition-all">
                  <Fingerprint className="w-6 h-6 text-white/40" />
                </Button>
                <Button variant="ghost" className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 p-0 flex items-center justify-center hover:bg-white/10 transition-all">
                  <Mail className="w-6 h-6 text-white/40" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Footer Safety Info */}
          <div className="flex items-center justify-center gap-8 opacity-20">
            <div className="flex items-center gap-2">
              <Shield className="w-3 h-3" />
              <span className="text-[8px] font-black uppercase tracking-[0.2em]">End-to-End Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-3 h-3" />
              <span className="text-[8px] font-black uppercase tracking-[0.2em]">No Third Party Data</span>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default AuthScreen;
