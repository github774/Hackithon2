import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Map, Sparkles, MapPin, UserCheck, MessageSquare, ChevronRight, Zap, Target } from 'lucide-react';
import BackgroundStars from '../../components/BackgroundStars';
import { motion } from 'framer-motion';
import type { Match } from '../../types';

const MOCK_MATCHES: Match[] = [
  { id: '1', handle: 'Star #1392', compatibilityScore: 98, personalityTags: ['Deep Talker', 'Logic-Driven'], publicStanding: 'Good', location: 'San Francisco, CA', x: 200, y: 150 },
  { id: '2', handle: 'Star #4821', compatibilityScore: 92, personalityTags: ['Chaos Coder', 'Night Owl'], publicStanding: 'Good', location: 'Oakland, CA', x: 450, y: 300 },
  { id: '3', handle: 'Star #7729', compatibilityScore: 89, personalityTags: ['Minimalist', 'Polish-Focused'], publicStanding: 'Good', location: 'Berkeley, CA', x: 100, y: 500 },
  { id: '4', handle: 'Star #2103', compatibilityScore: 85, personalityTags: ['Introvert', 'Bookworm'], publicStanding: 'Good', location: 'San Jose, CA', x: 600, y: 100 },
  { id: '5', handle: 'Star #9941', compatibilityScore: 82, personalityTags: ['Action-Oriented', 'Team Player'], publicStanding: 'Good', location: 'Palo Alto, CA', x: 300, y: 600 },
];

const ResultsScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-[#020617] text-white flex flex-col items-center overflow-x-hidden">
      <BackgroundStars />
      
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-galaxy-accent-teal/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-galaxy-accent-purple/5 blur-[120px] rounded-full pointer-events-none" />

      <main className="relative z-10 w-full max-w-6xl px-6 py-20 space-y-16 flex flex-col items-center">
        
        {/* Header Section */}
        <div className="text-center space-y-6 max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-galaxy-accent-teal/10 border border-galaxy-accent-teal/20 text-galaxy-accent-teal text-[10px] font-black uppercase tracking-[0.3em]"
          >
            <Target className="w-3 h-3" />
            <span>Resonance Analysis Complete</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter"
          >
            Your Social <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">Galaxy</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-lg md:text-xl font-medium"
          >
            We've identified 5 high-compatibility stars within your conversational sector.
          </motion.p>
        </div>

        {/* Primary CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full"
        >
          <Button 
            variant="accent-teal" 
            className="w-full py-10 rounded-[2.5rem] text-2xl font-black uppercase tracking-widest shadow-2xl shadow-galaxy-accent-teal/20 group"
            onClick={() => navigate('/map')}
          >
            <Map className="w-8 h-8 mr-4 group-hover:scale-110 transition-transform" />
            Launch Interactive Map
          </Button>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
          
          {/* User Profile Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-4"
          >
            <Card className="p-10 h-full flex flex-col items-center text-center space-y-10 bg-white/[0.02] border-white/10 backdrop-blur-3xl rounded-[3rem]">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-galaxy-accent-teal to-galaxy-accent-purple rounded-full blur-2xl opacity-20 animate-pulse" />
                <div className="w-32 h-32 rounded-full border-2 border-white/10 p-1 relative z-10">
                  <div className="w-full h-full rounded-full bg-[#020617] flex items-center justify-center">
                    <Sparkles className="w-12 h-12 text-galaxy-accent-teal" />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-galaxy-accent-teal text-[#020617] p-2 rounded-full border-4 border-[#020617] z-20">
                  <UserCheck className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl font-black tracking-tighter">Star #4821</h2>
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-galaxy-accent-teal uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 rounded-full bg-galaxy-accent-teal animate-pulse" />
                  Optimal Standing
                </div>
              </div>

              <div className="space-y-4 w-full">
                <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] border-b border-white/5 pb-4">Analyzed Vector</h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {['Introvert', 'Logic-Driven', 'Fast-Shipper', 'Text-First'].map(tag => (
                    <span key={tag} className="px-4 py-2 bg-white/5 border border-white/5 rounded-xl text-[10px] font-bold text-white/60">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-8 border-t border-white/5 w-full space-y-4">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-white/20">Privacy Protocol</span>
                  <span className="text-galaxy-accent-teal">Encrypted</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-white/20">Visible to Matches</span>
                  <span className="text-galaxy-accent-teal">Active</span>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Matches List */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="flex items-center justify-between px-4">
              <h3 className="text-xl font-black tracking-tight flex items-center gap-3">
                Proximal Stars
                <span className="text-[10px] bg-white/5 border border-white/10 px-3 py-1 rounded-full font-black text-white/30 uppercase tracking-[0.2em]">5 Identfied</span>
              </h3>
            </div>
            
            <div className="space-y-4">
              {MOCK_MATCHES.map((match, i) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + (i * 0.1) }}
                >
                  <Card className="p-8 group hover:bg-white/[0.04] transition-all duration-500 border-white/5 hover:border-white/10 rounded-[2.5rem] backdrop-blur-2xl">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
                      <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                          <Zap className={`w-7 h-7 ${i === 0 ? 'text-galaxy-accent-teal' : 'text-white/20'}`} />
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <h4 className="font-black text-2xl tracking-tighter">{match.handle}</h4>
                            <span className="text-[10px] px-3 py-1 bg-galaxy-accent-teal/10 text-galaxy-accent-teal rounded-full font-black uppercase tracking-widest">
                              {match.compatibilityScore}% Match
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/30">
                            <span className="flex items-center gap-1.5">
                              <MapPin className="w-3 h-3" />
                              {match.location}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-white/10" />
                            <span>{match.personalityTags.slice(0, 2).join(' · ')}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-3 w-full sm:w-auto">
                        <Button 
                          variant="outline" 
                          className="flex-1 sm:flex-none py-5 px-8 rounded-2xl border-white/10 hover:border-white/20 font-bold uppercase tracking-widest text-[10px]"
                          onClick={() => navigate('/hangout')}
                        >
                          Plan Meetup
                        </Button>
                        <Button 
                          variant="ghost" 
                          className="w-14 h-14 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
                          onClick={() => navigate('/map')}
                        >
                          <ChevronRight className="w-5 h-5 text-white/30 group-hover:text-white" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Safety Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="w-full max-w-4xl"
        >
          <Card className="p-6 border-galaxy-accent-pink/20 bg-galaxy-accent-pink/[0.02] flex flex-col md:flex-row items-center justify-between gap-6 rounded-[2rem] backdrop-blur-md">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className="bg-galaxy-accent-pink/20 p-3 rounded-2xl">
                <MessageSquare className="w-6 h-6 text-galaxy-accent-pink" />
              </div>
              <div>
                <p className="text-sm font-black uppercase tracking-widest">Safe & Encrypted Communication</p>
                <p className="text-xs text-white/30 font-medium">Identity remains masked until mutual hangout confirmation.</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-galaxy-accent-pink hover:bg-galaxy-accent-pink/10 font-black uppercase tracking-widest text-[10px]"
              onClick={() => navigate('/report')}
            >
              Safety Center
            </Button>
          </Card>
        </motion.div>
      </main>
    </div>
  );
};

export default ResultsScreen;
