import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Send, Loader2, Sparkles, User, Bot, ArrowLeft } from 'lucide-react';
import BackgroundStars from '../../components/BackgroundStars';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  text: string;
  sender: 'ai' | 'user';
  timestamp: Date;
}

const QUIZ_STEPS = [
  { id: 'intro', text: "Hello there. I'm your Social Gravity co-pilot. I'll help you find your place in the constellation. To start, how would you describe your ideal weekend morning?" },
  { id: 'social', text: "Interesting. When you're in a large group of people, do you tend to seek out deep 1:1 conversations, or do you thrive in the energy of the crowd?" },
  { id: 'work', text: "Got it. When working on a project, are you someone who ships fast and iterates, or do you prefer to polish every detail until it's perfect?" },
  { id: 'communication', text: "Last one for now: If you have something important to say, do you reach for your phone to text, or do you prefer the clarity of a voice call?" },
  { id: 'outro', text: "Thank you. I'm now processing your personality vector and mapping your social gravity..." }
];

const QuizFlow: React.FC = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial AI message
    addAiMessage(QUIZ_STEPS[0].text);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const addAiMessage = (text: string) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Math.random().toString(),
        text,
        sender: 'ai',
        timestamp: new Date()
      }]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userMessage: Message = {
      id: Math.random().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    const nextStep = currentStep + 1;
    if (nextStep < QUIZ_STEPS.length) {
      setCurrentStep(nextStep);
      addAiMessage(QUIZ_STEPS[nextStep].text);
      
      if (nextStep === QUIZ_STEPS.length - 1) {
        setTimeout(() => {
          setIsCalculating(true);
          setTimeout(() => navigate('/results'), 4000);
        }, 3000);
      }
    }
  };

  if (isCalculating) {
    return (
      <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center bg-galaxy-900">
        <BackgroundStars />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 space-y-10"
        >
          <div className="relative w-32 h-32 mx-auto">
            <div className="absolute inset-0 border-4 border-galaxy-accent-teal/20 rounded-full animate-ping" />
            <div className="absolute inset-0 border-4 border-t-galaxy-accent-teal rounded-full animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-galaxy-accent-teal animate-pulse" />
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-4xl font-black tracking-tighter text-white">Mapping your Social Gravity</h2>
            <p className="text-white/40 text-lg max-w-md mx-auto">Analyzing your conversational patterns to find your perfect constellations.</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-galaxy-900 overflow-hidden">
      <BackgroundStars />
      
      {/* Header */}
      <header className="relative z-20 p-6 flex items-center justify-between border-b border-white/5 backdrop-blur-md bg-galaxy-900/50">
        <Button variant="ghost" size="sm" onClick={() => navigate('/')} className="text-white/50 hover:text-white">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Exit Session
        </Button>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-galaxy-accent-teal animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">AI Analysis Active</span>
        </div>
        <div className="w-24" /> {/* Spacer */}
      </header>

      {/* Chat Area */}
      <main className="flex-1 relative z-10 overflow-hidden flex flex-col max-w-4xl mx-auto w-full">
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth"
        >
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-4 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${
                    msg.sender === 'user' 
                      ? 'bg-galaxy-accent-purple/20 border-galaxy-accent-purple/30 text-galaxy-accent-purple' 
                      : 'bg-galaxy-accent-teal/20 border-galaxy-accent-teal/30 text-galaxy-accent-teal'
                  }`}>
                    {msg.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                  </div>
                  <div className={`p-5 rounded-3xl text-lg leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-white text-galaxy-900 font-medium rounded-tr-none'
                      : 'bg-white/5 border border-white/10 text-white/90 backdrop-blur-xl rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="flex gap-4 items-center bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-md">
                  <Loader2 className="w-4 h-4 text-galaxy-accent-teal animate-spin" />
                  <span className="text-xs font-bold uppercase tracking-widest text-white/30">AI is thinking...</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input Area */}
        <div className="p-6 bg-gradient-to-t from-galaxy-900 via-galaxy-900 to-transparent">
          <form 
            onSubmit={handleSend}
            className="relative max-w-3xl mx-auto group"
          >
            <input
              type="text"
              placeholder="Tell me more..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-6 pl-8 pr-20 text-xl text-white focus:outline-none focus:border-galaxy-accent-teal/50 focus:ring-4 focus:ring-galaxy-accent-teal/10 transition-all backdrop-blur-xl"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isTyping || currentStep === QUIZ_STEPS.length - 1}
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping || currentStep === QUIZ_STEPS.length - 1}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-galaxy-accent-teal text-galaxy-900 flex items-center justify-center hover:scale-110 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
          <p className="text-center text-[10px] text-white/20 uppercase tracking-[0.3em] mt-6">
            Your responses are private and used only for constellation mapping
          </p>
        </div>
      </main>
    </div>
  );
};

export default QuizFlow;
