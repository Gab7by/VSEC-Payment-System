import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import vsecLogo from '../assets/vsec_logo.png';

export default function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
   
    if (email && password) {
      
      if (email.includes('admin')) {
        navigate('/admin');
      } else {
        navigate('/mobile');
      }
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-[390px]">
        {/* Logo and Header */}
        <div className="text-center mb-12">
            <style>{`
                .spin-vertical{
                animation: spinY 5s linear infinite;
                transform-style: preserve-3d;
                will-change: transform;
                }
                @keyframes spinY {
                from { transform: rotateY(0deg); }
                to   { transform: rotateY(360deg); }
                }
            `}</style>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-6">
            <img src={vsecLogo} alt="VSEC Logo" className="h-20 max-auto spin-vertical" />
          </div>
          <h1 className="text-3xl font-semibold text-[#D4AF37] mb-2">Welcome Back</h1>
          <p className="text-[#D4AF37]">Sign in to your account</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-[#D4AF37]">Email / Student ID</Label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#D4AF37]" />
              <Input
                id="email"
                type="text"
                placeholder="Enter your email or student ID"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-12 h-14 bg-white border border-[#D4AF37] rounded-xl"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-[#D4AF37]">Password</Label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#D4AF37]" />
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-12 h-14 bg-white border border-[#D4AF37] rounded-xl"
              />
            </div>
          </div>

          <div className="text-right">
            <button
              type="button"
              className="text-black text-sm font-medium hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <Button
            type="submit"
            className="w-full h-14 bg-[#0B3D91] hover:bg-[#0B3D50] text-white rounded-xl text-base"
          >
            Login
          </Button>
        </form>

        
      </div>
    </div>
  );
}
