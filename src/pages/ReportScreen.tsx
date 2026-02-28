import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { 
  ShieldAlert, 
  Flag, 
  ShieldCheck, 
  ArrowLeft, 
  AlertTriangle, 
  Scale,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import BackgroundStars from '../components/BackgroundStars';

const REPORT_CATEGORIES = [
  'Harassment or Bullying',
  'Inappropriate Behavior',
  'Spam or Fake Account',
  'Safety Concern',
  'Other Issues'
];

const ReportScreen: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(2);
    }, 1500);
  };

  return (
    <div className="relative min-h-screen bg-[#020617] text-white flex flex-col items-center overflow-x-hidden">
      <BackgroundStars />
      
      {/* Background Warning Atmosphere */}
      <div className="absolute top-[-20%] right-[-20%] w-[800px] h-[800px] bg-galaxy-accent-pink/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-20%] w-[800px] h-[800px] bg-galaxy-accent-teal/5 blur-[150px] rounded-full pointer-events-none" />

      <main className="relative z-10 w-full max-w-4xl px-6 py-20 flex flex-col items-center gap-12">
        
        {/* Navigation */}
        <div className="w-full flex items-center justify-between">
          <Button 
            variant="ghost" 
            className="group flex items-center gap-2 text-white/40 hover:text-white transition-colors"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-widest">Return</span>
          </Button>
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
            <ShieldCheck className="w-3 h-3 text-galaxy-accent-teal" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Safety Center</span>
          </div>
        </div>

        {/* Header Section */}
        <div className="text-center space-y-4 max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-galaxy-accent-pink/10 border border-galaxy-accent-pink/20 text-galaxy-accent-pink text-[10px] font-black uppercase tracking-widest"
          >
            <ShieldAlert className="w-3 h-3" />
            <span>Community Accountability</span>
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter">
            Report an <span className="text-transparent bg-clip-text bg-gradient-to-r from-galaxy-accent-pink to-galaxy-accent-purple">Issue</span>
          </h1>
          <p className="text-white/30 text-lg font-medium leading-relaxed">
            Your safety is our priority. Report interactions that violate the social gravity protocol.
          </p>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full">
          
          {/* Main Report Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-7"
          >
            <Card className="p-10 bg-white/[0.02] border-white/10 backdrop-blur-3xl rounded-[3rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-galaxy-accent-pink to-galaxy-accent-purple opacity-50" />
              
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] ml-4">Select Category</h3>
                  <div className="space-y-3">
                    {REPORT_CATEGORIES.map(category => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full flex items-center justify-between p-6 rounded-2xl border transition-all duration-300 text-left ${
                          selectedCategory === category 
                            ? 'bg-galaxy-accent-pink/10 border-galaxy-accent-pink/40 text-white' 
                            : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/[0.08] hover:border-white/10'
                        }`}
                      >
                        <span className="text-sm font-bold tracking-tight uppercase tracking-widest">{category}</span>
                        {selectedCategory === category && <CheckCircle2 className="w-5 h-5 text-galaxy-accent-pink" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] ml-4">Incident Details</h3>
                  <textarea 
                    placeholder="Describe what happened..."
                    className="w-full bg-white/5 border border-white/5 rounded-[2rem] p-8 text-sm font-medium focus:outline-none focus:border-galaxy-accent-pink/40 focus:bg-white/[0.08] transition-all min-h-[160px]"
                  />
                </div>

                <Button 
                  variant="outline" 
                  className="w-full py-8 rounded-[2rem] border-galaxy-accent-pink/20 hover:border-galaxy-accent-pink/40 text-galaxy-accent-pink font-black uppercase tracking-widest flex items-center justify-center gap-3"
                  disabled={!selectedCategory || isSubmitting}
                >
                  {isSubmitting ? 'Processing...' : 'Submit Security Report'}
                  {!isSubmitting && <Flag className="w-5 h-5" />}
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Safety Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Public Standing Insight */}
            <Card className="p-8 bg-galaxy-accent-teal/[0.02] border-galaxy-accent-teal/10 rounded-[2.5rem] space-y-8 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-galaxy-accent-teal/10 rounded-2xl">
                  <Scale className="w-6 h-6 text-galaxy-accent-teal" />
                </div>
                <div>
                  <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">System Status</h3>
                  <p className="text-xl font-black tracking-tighter">Public Standing</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-white/40">Your Integrity Score</span>
                    <span className="text-galaxy-accent-teal">Pristine</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-full bg-galaxy-accent-teal" />
                  </div>
                </div>

                <p className="text-xs text-white/30 font-medium leading-relaxed">
                  Reports are analyzed by our AI safety layer. Verified violations reduce public standing, limiting visibility in the galaxy.
                </p>

                <div className="flex gap-2">
                  <div className="w-full h-8 bg-galaxy-accent-teal/20 rounded-lg flex items-center justify-center border border-galaxy-accent-teal/20">
                    <span className="text-[8px] font-black uppercase tracking-widest text-galaxy-accent-teal">Good Standing</span>
                  </div>
                  <div className="w-full h-8 bg-white/5 rounded-lg flex items-center justify-center border border-white/5 opacity-30">
                    <span className="text-[8px] font-black uppercase tracking-widest">Caution</span>
                  </div>
                  <div className="w-full h-8 bg-white/5 rounded-lg flex items-center justify-center border border-white/5 opacity-30">
                    <span className="text-[8px] font-black uppercase tracking-widest">Low</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Emergency / Immediate Help */}
            <Card className="p-8 bg-galaxy-accent-pink/[0.02] border-galaxy-accent-pink/10 rounded-[2.5rem] space-y-6 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-galaxy-accent-pink/10 rounded-2xl">
                  <AlertTriangle className="w-6 h-6 text-galaxy-accent-pink" />
                </div>
                <div>
                  <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Crisis Support</h3>
                  <p className="text-xl font-black tracking-tighter">Immediate Danger?</p>
                </div>
              </div>

              <p className="text-xs text-white/30 font-medium leading-relaxed">
                If you are in immediate physical danger, contact local emergency services immediately. Social Gravity reports are for protocol violations.
              </p>

              <Button 
                variant="ghost" 
                className="w-full py-5 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-white/60 hover:text-white"
              >
                Safety Resources
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </Card>
          </motion.div>
        </div>

        {/* Protocol Note */}
        <p className="text-[9px] font-black text-white/10 uppercase tracking-[0.4em] text-center max-w-xl">
          Reports are encrypted and anonymized during the review process to protect all parties involved.
        </p>

        {/* Submission Modal */}
        <AnimatePresence>
          {step === 2 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#020617]/90 backdrop-blur-md"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="w-full max-w-md"
              >
                <Card className="p-12 text-center space-y-8 bg-white/[0.05] border-white/10 rounded-[4rem] backdrop-blur-2xl">
                  <div className="w-24 h-24 bg-galaxy-accent-teal/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-galaxy-accent-teal/30">
                    <ShieldCheck className="w-10 h-10 text-galaxy-accent-teal" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-4xl font-black tracking-tighter">Report Filed</h2>
                    <p className="text-white/40 text-sm font-medium leading-relaxed">
                      Thank you for keeping the galaxy safe. Our protocol team will review your submission and take necessary action.
                    </p>
                  </div>
                  <div className="pt-8">
                    <Button 
                      variant="accent-teal" 
                      className="w-full py-8 rounded-[2rem] font-black uppercase tracking-widest"
                      onClick={() => navigate('/map')}
                    >
                      Return to Galaxy
                    </Button>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default ReportScreen;
