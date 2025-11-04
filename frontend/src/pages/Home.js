import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Car, Shield, Clock, Zap } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1929] via-[#0f2942] to-[#0A1929]" data-testid="home-page">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img 
              src="/logo.svg" 
              alt="ParkAstraX Logo" 
              className="w-32 h-32 animate-fade-in hover:scale-110 transition-transform duration-500"
            />
          </div>
          
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-7xl font-bold text-white tracking-tight">
              Smart Parking,
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Made Simple
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Experience hassle-free parking with real-time slot availability, instant booking, and secure payments.
            </p>
          </div>

          <div className="flex justify-center space-x-4">
            <Link to="/signup">
              <Button 
                className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-6 text-lg rounded-full"
                data-testid="hero-signup-btn"
              >
                Get Started
              </Button>
            </Link>
            <Link to="/login">
              <Button 
                variant="outline" 
                className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 px-8 py-6 text-lg rounded-full"
                data-testid="hero-login-btn"
              >
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-32 grid md:grid-cols-4 gap-8">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Real-time Availability</h3>
            <p className="text-slate-400">Check available slots instantly and book in seconds</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Secure Payments</h3>
            <p className="text-slate-400">Safe and encrypted payment processing with Razorpay</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
              <Car className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">8 Parking Slots</h3>
            <p className="text-slate-400">Multiple slots available for your convenience</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Quick Booking</h3>
            <p className="text-slate-400">Book your slot in under 30 seconds</p>
          </div>
        </div>

        {/* Pricing */}
        <div className="mt-24 text-center">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-12 max-w-md mx-auto">
            <h2 className="text-3xl font-bold text-white mb-2">Simple Pricing</h2>
            <div className="flex items-baseline justify-center space-x-2 my-6">
              <span className="text-5xl font-bold text-cyan-400">₹50</span>
              <span className="text-xl text-slate-400">/hour</span>
            </div>
            <p className="text-slate-400">Pay only for the hours you park. No hidden charges.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
