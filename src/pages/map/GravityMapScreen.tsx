import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { X, MapPin, UserCheck, MessageSquare, Filter, Search, Target, Compass } from 'lucide-react';
import BackgroundStars from '../../components/BackgroundStars';
import type { Match } from '../../types';

const MOCK_MAP_DATA: Match[] = [
  { id: '1', handle: 'Star #1392', compatibilityScore: 98, personalityTags: ['Deep Talker', 'Logic-Driven'], publicStanding: 'Good', location: 'San Francisco, CA', x: 35, y: 25 },
  { id: '2', handle: 'Star #4821', compatibilityScore: 92, personalityTags: ['Chaos Coder', 'Night Owl'], publicStanding: 'Good', location: 'Oakland, CA', x: 65, y: 40 },
  { id: '3', handle: 'Star #7729', compatibilityScore: 89, personalityTags: ['Minimalist', 'Polish-Focused'], publicStanding: 'Good', location: 'Berkeley, CA', x: 25, y: 70 },
  { id: '4', handle: 'Star #2103', compatibilityScore: 85, personalityTags: ['Introvert', 'Bookworm'], publicStanding: 'Good', location: 'San Jose, CA', x: 80, y: 65 },
  { id: '5', handle: 'Star #9941', compatibilityScore: 82, personalityTags: ['Action-Oriented', 'Team Player'], publicStanding: 'Good', location: 'Palo Alto, CA', x: 50, y: 85 },
];

const GravityMapScreen: React.FC = () => {
  const navigate = useNavigate();
  const [selectedStar, setSelectedStar] = useState<Match | null>(null);
  const [hoveredStar, setHoveredStar] = useState<Match | null>(null);
  const [zoom, setZoom] = useState(1);

  // Generate background noise stars for depth
  const staticStars = useMemo(() => {
    return Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.1,
      duration: Math.random() * 3 + 2,
    }));
  }, []);

  return (
    <div className="relative h-screen w-screen bg-[#020617] overflow-hidden text-white font-sans">
      <BackgroundStars />
      
      {/* UI Overlay - Top Bar */}
      <div className="absolute top-0 left-0 w-full z-30 p-8 flex justify-between items-start pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="pointer-events-auto"
        >
          <div className="flex items-center gap-4 bg-[#020617]/40 backdrop-blur-3xl border border-white/10 p-2 rounded-[2rem] shadow-2xl">
            <Button 
              variant="ghost" 
              className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center p-0"
              onClick={() => navigate('/results')}
            >
              <Compass className="w-5 h-5" />
            </Button>
            <div className="pr-6">
              <h1 className="text-sm font-black uppercase tracking-[0.3em] leading-none mb-1">Sector 7-G</h1>
              <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Active Resonance Scan</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-3 pointer-events-auto"
        >
          <Button variant="ghost" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-0">
            <Search className="w-5 h-5 text-white/40" />
          </Button>
          <Button variant="ghost" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-0">
            <Filter className="w-5 h-5 text-white/40" />
          </Button>
        </motion.div>
      </div>

      {/* Main Map Canvas */}
      <div className="relative w-full h-full cursor-grab active:cursor-grabbing overflow-hidden">
        <motion.div 
          className="absolute inset-0 transition-transform duration-700 ease-out"
          style={{ 
            scale: zoom,
            transformOrigin: 'center center'
          }}
        >
          {/* Constellation Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(45, 212, 191, 0.2)" />
                <stop offset="100%" stopColor="rgba(168, 85, 247, 0.2)" />
              </linearGradient>
            </defs>
            {MOCK_MAP_DATA.map((match, i) => {
              if (i === 0) return null;
              const prev = MOCK_MAP_DATA[i - 1];
              return (
                <motion.line
                  key={`line-${match.id}`}
                  x1={`${prev.x}%`}
                  y1={`${prev.y}%`}
                  x2={`${match.x}%`}
                  y2={`${match.y}%`}
                  stroke="url(#lineGrad)"
                  strokeWidth="1"
                  strokeDasharray="4 8"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2, delay: 0.5 }}
                />
              );
            })}
          </svg>

          {/* Background Static Stars */}
          {staticStars.map(star => (
            <motion.div
              key={star.id}
              className="absolute bg-white rounded-full"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: star.size,
                height: star.size,
                opacity: star.opacity
              }}
              animate={{
                opacity: [star.opacity, star.opacity * 2, star.opacity],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: star.duration,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}

          {/* User Stars */}
          {MOCK_MAP_DATA.map((match) => (
            <div
              key={match.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
              style={{ left: `${match.x}%`, top: `${match.y}%` }}
              onMouseEnter={() => setHoveredStar(match)}
              onMouseLeave={() => setHoveredStar(null)}
              onClick={() => setSelectedStar(match)}
            >
              <div className="relative group">
                {/* Glow Effect */}
                <motion.div 
                  className={`absolute inset-0 rounded-full blur-xl transition-opacity duration-500 ${
                    selectedStar?.id === match.id ? 'bg-galaxy-accent-teal opacity-60' : 'bg-galaxy-accent-teal opacity-20 group-hover:opacity-40'
                  }`}
                  style={{ width: '40px', height: '40px', left: '-12px', top: '-12px' }}
                />
                
                {/* Core Star */}
                <motion.div 
                  className={`relative w-4 h-4 rounded-full border-2 transition-all duration-500 ${
                    selectedStar?.id === match.id ? 'bg-white border-galaxy-accent-teal scale-125' : 'bg-galaxy-accent-teal/40 border-galaxy-accent-teal/60 group-hover:scale-110'
                  }`}
                  whileHover={{ scale: 1.2 }}
                />

                {/* Tooltip (Hover) */}
                <AnimatePresence>
                  {hoveredStar?.id === match.id && !selectedStar && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.9 }}
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 whitespace-nowrap z-50"
                    >
                      <div className="bg-[#020617]/80 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-2xl shadow-2xl">
                        <div className="flex items-center gap-3">
                          <span className="font-black text-sm tracking-tight">{match.handle}</span>
                          <span className="text-[10px] font-black text-galaxy-accent-teal">{match.compatibilityScore}%</span>
                        </div>
                      </div>
                      <div className="w-2 h-2 bg-[#020617]/80 border-r border-b border-white/10 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}

          {/* Current User Marker */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="relative">
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.1, 0.2] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 w-32 h-32 -left-16 -top-16 bg-galaxy-accent-purple rounded-full blur-3xl"
              />
              <div className="w-6 h-6 rounded-full bg-white border-4 border-galaxy-accent-purple relative z-10 shadow-[0_0_20px_rgba(168,85,247,0.5)]" />
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 whitespace-nowrap text-center">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-galaxy-accent-purple drop-shadow-md">You</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Side Panel */}
      <AnimatePresence>
        {selectedStar && (
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute top-0 right-0 h-full w-full max-w-md z-40 p-6 md:p-8"
          >
            <Card className="h-full bg-[#020617]/60 backdrop-blur-3xl border-white/10 rounded-[3rem] p-10 flex flex-col shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-galaxy-accent-teal to-galaxy-accent-purple" />
              
              <div className="flex justify-between items-start mb-12">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-galaxy-accent-teal/10 border border-galaxy-accent-teal/20 text-galaxy-accent-teal text-[9px] font-black uppercase tracking-widest">
                    <Target className="w-3 h-3" />
                    High Resonance
                  </div>
                  <h2 className="text-4xl font-black tracking-tighter">{selectedStar.handle}</h2>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                    <MapPin className="w-3 h-3" />
                    {selectedStar.location}
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 p-0"
                  onClick={() => setSelectedStar(null)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-10 flex-1 overflow-y-auto pr-4 scrollbar-hide">
                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Compatibility</h3>
                  <div className="flex items-end gap-3">
                    <span className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
                      {selectedStar.compatibilityScore}%
                    </span>
                    <span className="text-xs font-bold text-galaxy-accent-teal mb-2 uppercase tracking-widest">Resonance</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedStar.compatibilityScore}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-galaxy-accent-teal to-galaxy-accent-purple"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Personality Markers</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedStar.personalityTags.map(tag => (
                      <span key={tag} className="px-5 py-2.5 bg-white/5 border border-white/5 rounded-2xl text-[10px] font-bold text-white/70 uppercase tracking-widest">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Safety Status</h3>
                  <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Public Standing</span>
                      <span className="text-[10px] font-black text-galaxy-accent-teal uppercase tracking-widest flex items-center gap-2">
                        <UserCheck className="w-3 h-3" />
                        Pristine
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Identity Mask</span>
                      <span className="text-[10px] font-black text-galaxy-accent-purple uppercase tracking-widest">Active</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-10 border-t border-white/10 space-y-4">
                <Button 
                  variant="accent-teal" 
                  className="w-full py-8 rounded-[2rem] text-sm font-black uppercase tracking-[0.2em] shadow-2xl shadow-galaxy-accent-teal/20"
                  onClick={() => navigate('/hangout')}
                >
                  <MessageSquare className="w-5 h-5 mr-3" />
                  Initiate Connection
                </Button>
                <p className="text-[9px] text-center font-bold text-white/20 uppercase tracking-[0.15em]">
                  Encrypted protocol • Safe meetup recommended
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Controls */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center gap-6 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 bg-[#020617]/40 backdrop-blur-3xl border border-white/10 p-2 rounded-full pointer-events-auto"
        >
          <Button 
            variant="ghost" 
            className="w-10 h-10 rounded-full p-0 text-white/40 hover:text-white"
            onClick={() => setZoom(prev => Math.max(0.5, prev - 0.2))}
          >
            -
          </Button>
          <div className="w-px h-4 bg-white/10" />
          <span className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">
            {Math.round(zoom * 100)}%
          </span>
          <div className="w-px h-4 bg-white/10" />
          <Button 
            variant="ghost" 
            className="w-10 h-10 rounded-full p-0 text-white/40 hover:text-white"
            onClick={() => setZoom(prev => Math.min(2, prev + 0.2))}
          >
            +
          </Button>
        </motion.div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-10 left-10 z-30 hidden lg:block">
        <div className="space-y-4 bg-[#020617]/20 backdrop-blur-md p-6 rounded-[2rem] border border-white/5">
          <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Galaxy Legend</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-galaxy-accent-teal shadow-[0_0_8px_rgba(45,212,191,0.5)]" />
              <span className="text-[9px] font-bold text-white/40 uppercase tracking-widest">High Resonance</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-galaxy-accent-purple shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
              <span className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Your Sector</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-white/20" />
              <span className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Distant Stars</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GravityMapScreen;
