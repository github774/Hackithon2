import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  RefreshCcw,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';
import BackgroundStars from '../../components/BackgroundStars';

const AI_SUGGESTIONS = [
  {
    id: 1,
    title: 'Focused Co-working',
    location: 'Archive Coffee & Art, Downtown',
    time: 'Saturday, 2:00 PM',
    description: 'A 90-minute session in a quiet, high-ceiling space perfect for deep work.',
    intensity: 'Low'
  },
  {
    id: 2,
    title: 'Park Walk & Talk',
    location: 'Golden Gate Park, Spreckels Lake',
    time: 'Sunday, 11:30 AM',
    description: 'A relaxed outdoor loop to discuss tech, life, and everything in between.',
    intensity: 'Medium'
  },
  {
    id: 3,
    title: 'Late Night Code & Tea',
    location: 'The Social Study, Geary Blvd',
    time: 'Friday, 8:00 PM',
    description: 'Dim lights, low-fi beats, and a shared passion for building things.',
    intensity: 'High'
  }
];

const HangoutPlannerScreen: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [suggestionIndex, setSuggestionIndex] = useState(0);
  const currentSuggestion = AI_SUGGESTIONS[suggestionIndex];

  return (
    <div className="relative min-h-screen bg-[#020617] text-white flex flex-col items-center overflow-x-hidden">
      <BackgroundStars />
      
      {/* Background Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-galaxy-accent-purple/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-galaxy-accent-teal/10 blur-[120px] rounded-full pointer-events-none" />

      <main className="relative z-10 w-full max-w-4xl px-6 py-20 flex flex-col items-center gap-12">
        
        {/* Navigation / Header */}
        <div className="w-full flex items-center justify-between">
          <Button 
            variant="ghost" 
            className="group flex items-center gap-2 text-white/40 hover:text-white transition-colors"
            onClick={() => navigate('/results')}
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-widest">Back to Matches</span>
          </Button>
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
            <ShieldCheck className="w-3 h-3 text-galaxy-accent-teal" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Safety Protocol Active</span>
          </div>
        </div>

        {/* Title Section */}
        <div className="text-center space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-galaxy-accent-purple/10 border border-galaxy-accent-purple/20 text-galaxy-accent-purple text-[10px] font-black uppercase tracking-widest"
          >
            <Sparkles className="w-3 h-3" />
            <span>AI Coordination Engine</span>
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter">Plan your <span className="text-transparent bg-clip-text bg-gradient-to-r from-galaxy-accent-teal to-galaxy-accent-purple">Hangout</span></h1>
          <p className="text-white/30 text-lg font-medium max-w-xl mx-auto">
            Co-create a safe, public meetup with Star #1392.
          </p>
        </div>

        {/* AI Suggestion Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full"
        >
          <Card className="relative p-8 md:p-12 bg-white/[0.02] border-white/10 backdrop-blur-3xl rounded-[3rem] overflow-hidden group">
            <div className="absolute top-0 right-0 p-8">
              <Sparkles className="w-12 h-12 text-white/5" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
              <div className="space-y-8">
                <div className="space-y-2">
                  <h3 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">AI Selection</h3>
                  <AnimatePresence mode="wait">
                    <motion.h2 
                      key={currentSuggestion.title}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="text-4xl font-black tracking-tighter"
                    >
                      {currentSuggestion.title}
                    </motion.h2>
                  </AnimatePresence>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-galaxy-accent-teal/10 border border-galaxy-accent-teal/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-galaxy-accent-teal" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-1">Venue</p>
                      <p className="font-bold text-white/80">{currentSuggestion.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-galaxy-accent-purple/10 border border-galaxy-accent-purple/20 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-galaxy-accent-purple" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-1">Proposed Time</p>
                      <p className="font-bold text-white/80">{currentSuggestion.time}</p>
                    </div>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.p 
                    key={currentSuggestion.description}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-white/40 text-sm font-medium leading-relaxed italic"
                  >
                    "{currentSuggestion.description}"
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="flex flex-col justify-end gap-4">
                <div className="p-6 bg-white/5 border border-white/5 rounded-[2rem] space-y-4 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Personality Fit</span>
                    <span className="text-[10px] font-black text-galaxy-accent-teal uppercase tracking-widest">98% Match</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Safety Rating</span>
                    <span className="text-[10px] font-black text-galaxy-accent-purple uppercase tracking-widest">Verified Venue</span>
                  </div>
                </div>

                <Button 
                  variant="accent-teal" 
                  className="w-full py-8 rounded-3xl text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-2xl shadow-galaxy-accent-teal/20"
                  onClick={() => setStep(2)}
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Accept Plan
                </Button>
                
                <Button 
                  variant="ghost" 
                  className="w-full py-6 rounded-3xl text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white flex items-center justify-center gap-2"
                  onClick={() => setSuggestionIndex((prev) => (prev + 1) % AI_SUGGESTIONS.length)}
                >
                  <RefreshCcw className="w-4 h-4" />
                  Shuffle Suggestions
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Step Indicator */}
        <div className="flex items-center gap-4">
          <div className={`w-3 h-3 rounded-full border-2 transition-all ${step >= 1 ? 'bg-galaxy-accent-teal border-galaxy-accent-teal' : 'border-white/10'}`} />
          <div className="w-8 h-px bg-white/10" />
          <div className={`w-3 h-3 rounded-full border-2 transition-all ${step >= 2 ? 'bg-galaxy-accent-purple border-galaxy-accent-purple' : 'border-white/10'}`} />
          <div className="w-8 h-px bg-white/10" />
          <div className={`w-3 h-3 rounded-full border-2 transition-all ${step >= 3 ? 'bg-white border-white' : 'border-white/10'}`} />
        </div>

        {/* Customization Note */}
        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] text-center">
          Identity reveals only after both parties arrive at venue
        </p>

        {/* Success Modal (Mock) */}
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
                    <Calendar className="w-10 h-10 text-galaxy-accent-teal" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-4xl font-black tracking-tighter">Plan Proposed!</h2>
                    <p className="text-white/40 text-sm font-medium leading-relaxed">
                      Star #1392 has been notified of your proposal. You'll receive a secure notification once they accept.
                    </p>
                  </div>
                  <div className="pt-8 space-y-4">
                    <Button 
                      variant="accent-teal" 
                      className="w-full py-8 rounded-[2rem] font-black uppercase tracking-widest"
                      onClick={() => navigate('/map')}
                    >
                      Return to Galaxy
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="text-[10px] font-black uppercase tracking-widest text-white/30"
                      onClick={() => setStep(1)}
                    >
                      Modify Proposal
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

export default HangoutPlannerScreen;
