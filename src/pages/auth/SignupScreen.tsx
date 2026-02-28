import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ArrowLeft, ShieldCheck, Mail, Lock } from 'lucide-react';
import BackgroundStars from '../../components/BackgroundStars';

const SignupScreen: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [id, setId] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (acceptedTerms) {
      navigate('/quiz');
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6">
      <BackgroundStars />
      
      <div className="w-full max-w-md relative z-10 space-y-8">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/')}
          className="group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </Button>

        <Card className="p-8 space-y-8">
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-bold">Safe & Private Signup</h1>
            <p className="text-white/50 text-sm">
              We’ll never show your real identity to strangers. You stay anonymous until you choose to meet.
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-galaxy-accent-teal outline-none transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70 ml-1">Unique User ID (Optional)</label>
              <div className="relative">
                <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="text"
                  placeholder="e.g. wanderer-42"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-galaxy-accent-teal outline-none transition-all"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                />
              </div>
            </div>

            <label className="flex items-start gap-3 cursor-pointer group pt-4">
              <input 
                type="checkbox" 
                className="mt-1 w-4 h-4 rounded border-white/10 bg-white/5 text-galaxy-accent-teal focus:ring-galaxy-accent-teal"
                checked={acceptedTerms}
                onChange={() => setAcceptedTerms(!acceptedTerms)}
                required
              />
              <span className="text-sm text-white/50 group-hover:text-white/70 transition-colors">
                I agree to the <span className="underline">Terms of Service</span> and <span className="underline">Privacy Policy</span>. I understand my identity remains protected.
              </span>
            </label>

            <Button 
              type="submit" 
              variant="primary" 
              className="w-full py-6 text-lg rounded-2xl"
              disabled={!acceptedTerms}
            >
              Secure Signup
            </Button>
          </form>

          <div className="pt-4 text-center border-t border-white/5">
            <p className="text-sm text-white/40">
              Already have an account? <span className="text-galaxy-accent-teal hover:underline cursor-pointer">Log in</span>
            </p>
          </div>
        </Card>

        <div className="flex justify-center items-center gap-2 text-white/30 text-xs uppercase tracking-widest">
          <Lock className="w-3 h-3" />
          <span>ID-Based Authentication</span>
        </div>
      </div>
    </div>
  );
};

export default SignupScreen;
