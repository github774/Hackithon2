import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ArrowLeft, ShieldAlert, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import BackgroundStars from '../../components/BackgroundStars';

const ReportScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    userId: '',
    category: 'harassment',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      navigate('/results');
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <BackgroundStars />
        <Card className="p-12 space-y-8 animate-in zoom-in-95 duration-500 border-galaxy-accent-pink/20 bg-galaxy-accent-pink/5">
          <div className="w-20 h-20 bg-galaxy-accent-pink/20 rounded-full flex items-center justify-center mx-auto text-galaxy-accent-pink animate-pulse">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">Report Received</h2>
            <p className="text-white/50 text-lg">Our safety team will review this shortly.</p>
          </div>
          <p className="text-sm text-white/30 italic">Thank you for helping keep Social Gravity safe.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6">
      <BackgroundStars />
      
      <div className="w-full max-w-lg relative z-10 space-y-8">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/results')}
          className="group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </Button>

        <div className="space-y-2 text-center">
          <h1 className="text-4xl font-bold">Safety Center</h1>
          <p className="text-white/50">Report bad behavior or unsafe incidents.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-4 border-galaxy-accent-teal/20 bg-galaxy-accent-teal/5 flex flex-col items-center text-center space-y-2">
            <ShieldCheck className="w-8 h-8 text-galaxy-accent-teal" />
            <h3 className="text-sm font-bold uppercase tracking-widest">Good Standing</h3>
            <p className="text-[10px] text-white/40 leading-relaxed">Most users maintain good standing. Reports impact this visibility.</p>
          </Card>
          <Card className="p-4 border-galaxy-accent-pink/20 bg-galaxy-accent-pink/5 flex flex-col items-center text-center space-y-2">
            <AlertTriangle className="w-8 h-8 text-galaxy-accent-pink" />
            <h3 className="text-sm font-bold uppercase tracking-widest">Zero Tolerance</h3>
            <p className="text-[10px] text-white/40 leading-relaxed">Harassment or dangerous behavior leads to permanent ban.</p>
          </Card>
        </div>

        <Card className="p-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-white/5">
             <ShieldAlert className="w-6 h-6 text-galaxy-accent-pink" />
             <h2 className="text-xl font-bold">Report User</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Who are you reporting?</label>
              <input 
                type="text" 
                placeholder="Star #4821 or recent interaction" 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:ring-2 focus:ring-galaxy-accent-pink outline-none transition-all text-white/80"
                value={formData.userId}
                onChange={(e) => setFormData({...formData, userId: e.target.value})}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Category</label>
              <select 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:ring-2 focus:ring-galaxy-accent-pink outline-none transition-all text-white/80"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option className="bg-galaxy-900" value="harassment">Harassment</option>
                <option className="bg-galaxy-900" value="spam">Spam / Bot</option>
                <option className="bg-galaxy-900" value="unsafe">Unsafe Behavior</option>
                <option className="bg-galaxy-900" value="impersonation">Impersonation</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">What happened?</label>
              <textarea 
                rows={4}
                placeholder="Please describe the incident in detail..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:ring-2 focus:ring-galaxy-accent-pink outline-none transition-all text-white/80 resize-none"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
              />
            </div>

            <Button 
              type="submit" 
              variant="accent-pink" 
              className="w-full py-6 rounded-2xl text-lg font-bold uppercase tracking-widest"
            >
              Submit Report
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default ReportScreen;
