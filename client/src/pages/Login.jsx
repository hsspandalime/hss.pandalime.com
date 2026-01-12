import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Smartphone, Lock, CheckCircle, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios'; // Import our new API helper

const Login = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');

  // --- 1. SEND OTP (Real API) ---
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (phoneNumber.length < 10) {
      alert("Please enter a valid 10-digit number");
      return;
    }
    
    setLoading(true);
    try {
      // Call Backend
      await api.post('/auth/send-otp', { phone: phoneNumber });
      setLoading(false);
      setStep(2); // Move to next step
    } catch (error) {
      setLoading(false);
      alert(error.response?.data?.error || "Failed to send OTP");
    }
  };

  // --- 2. VERIFY OTP (Real API) ---
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Call Backend
      const response = await api.post('/auth/verify-otp', { 
        phone: phoneNumber, 
        code: otp 
      });

      // SUCCESS!
      const { token, user } = response.data;
      
      // Save Token & User Info
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      console.log("Login Successful:", user);
      
      // Redirect to Home
      navigate('/');
      
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 relative">
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[100px] -z-10" />

      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl rounded-3xl p-8 overflow-hidden relative">
        
        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mb-8">
          <div className={`h-2 rounded-full transition-all duration-300 ${step === 1 ? 'w-8 bg-ios-blue' : 'w-2 bg-gray-200'}`} />
          <div className={`h-2 rounded-full transition-all duration-300 ${step === 2 ? 'w-8 bg-ios-blue' : 'w-2 bg-gray-200'}`} />
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-ios-dark">
            {step === 1 ? 'Welcome Back' : 'Verify Identity'}
          </h2>
          <p className="text-ios-gray text-sm mt-1">
            {step === 1 ? 'Enter your mobile number to continue.' : `Enter the code sent to +91 ${phoneNumber}`}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            // --- STEP 1: PHONE INPUT ---
            <motion.form 
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onSubmit={handleSendOtp}
              className="flex flex-col gap-4"
            >
              <div className="relative group">
                <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-ios-blue transition-colors" size={20} />
                <input 
                  type="tel" 
                  placeholder="9876543210"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-4 text-lg outline-none focus:ring-2 focus:ring-ios-blue/20 focus:border-ios-blue transition-all"
                  autoFocus
                />
              </div>

              <button 
                disabled={loading}
                className="w-full bg-ios-dark text-white font-semibold py-4 rounded-xl mt-2 flex items-center justify-center gap-2 hover:bg-black active:scale-[0.98] transition-all disabled:opacity-70"
              >
                {loading ? <Loader2 className="animate-spin" /> : <>Get OTP <ArrowRight size={18} /></>}
              </button>
            </motion.form>
          ) : (
            // --- STEP 2: OTP INPUT ---
            <motion.form 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handleVerifyOtp}
              className="flex flex-col gap-4"
            >
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-ios-blue transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder="Enter 6-digit code"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-4 text-lg outline-none focus:ring-2 focus:ring-ios-blue/20 focus:border-ios-blue transition-all tracking-widest font-mono"
                  autoFocus
                />
              </div>

              <button 
                disabled={loading}
                className="w-full bg-ios-blue text-white font-semibold py-4 rounded-xl mt-2 flex items-center justify-center gap-2 hover:bg-blue-600 active:scale-[0.98] transition-all disabled:opacity-70"
              >
                {loading ? <Loader2 className="animate-spin" /> : <>Verify & Login <CheckCircle size={18} /></>}
              </button>
              
              <button 
                type="button" 
                onClick={() => setStep(1)} 
                className="text-sm text-ios-gray hover:text-ios-dark mt-2"
              >
                Wrong number? Go back
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Login;