import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToCalculator = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-50 pt-20">
      {/* 3D Background Gradient Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
         <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-indigo-200/30 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-pulse"></div>
         <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-200/30 rounded-full mix-blend-multiply filter blur-[80px] opacity-60 animate-pulse" style={{ animationDelay: '2s'}}></div>
         <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] bg-emerald-100/40 rounded-full mix-blend-multiply filter blur-[60px] opacity-50"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full grid md:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <div className="space-y-8 text-center md:text-left">
          
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight">
             EMI Calculator – <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Car, Home & Personal Loan</span>
          </h1>
          
          <p className="text-xl text-slate-500 max-w-lg mx-auto md:mx-0 font-light leading-relaxed">
             Equated Monthly Installments made simple: Plan your repayment effortlessly with zero errors.
          </p>
          
          <div className="pt-4 flex justify-center md:justify-start">
             <button 
                onClick={scrollToCalculator}
                className="group relative px-10 py-4 bg-slate-900 text-white text-lg font-bold rounded-2xl shadow-[0_10px_20px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_30px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-1 active:translate-y-0 overflow-hidden"
             >
                <span className="relative z-10 flex items-center gap-3">
                   Calculate EMI Now 
                   <ArrowDown className="group-hover:translate-y-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
             </button>
          </div>
        </div>

        {/* 3D Visual Content */}
        <div className="flex justify-center items-center relative h-[500px] perspective-1000">
           {/* Floating Card Stack Construction */}
           <div className="relative w-72 h-96 transition-transform duration-500 hover:rotate-y-12 preserve-3d">
              
              {/* Card 3 (Back) */}
              <div className="absolute top-0 left-12 w-full h-full bg-gradient-to-br from-purple-100 to-white rounded-3xl shadow-2xl border border-white/50 transform rotate-[-10deg] translate-z-[-40px] opacity-60"></div>

              {/* Card 2 (Middle) */}
              <div className="absolute top-4 left-6 w-full h-full bg-gradient-to-br from-indigo-50 to-white rounded-3xl shadow-2xl border border-white/60 transform rotate-[-5deg] translate-z-[-20px] opacity-80 flex items-center justify-center">
              </div>

              {/* Card 1 (Front - Main Calculator UI Visual) */}
              <div className="absolute top-8 left-0 w-full h-full glass-card rounded-3xl shadow-[0_30px_60px_-10px_rgba(0,0,0,0.15)] p-6 flex flex-col justify-between transform transition-transform hover:-translate-y-2 duration-300">
                  
                  {/* Top Icons */}
                  <div className="flex justify-between items-center">
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                    </div>
                    <div className="w-16 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-green-700 uppercase tracking-wide">Active</span>
                    </div>
                  </div>

                  {/* Amount Display */}
                  <div className="mt-4">
                    <p className="text-slate-400 text-sm font-medium">Loan Amount</p>
                    <h3 className="text-3xl font-bold text-slate-800">₹ 50L</h3>
                  </div>

                  {/* Fake Sliders */}
                  <div className="space-y-4 my-2">
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-indigo-500 rounded-full"></div>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full w-1/2 bg-purple-500 rounded-full"></div>
                    </div>
                  </div>

                  {/* Result Block */}
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-4 text-white shadow-lg shadow-indigo-200">
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-xs text-indigo-100 mb-1">Estimated EMI</p>
                        <p className="text-xl font-bold">₹ 42,500</p>
                      </div>
                      <div className="bg-white/20 p-1.5 rounded-lg backdrop-blur-sm">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12l5 5l10 -10"/></svg>
                      </div>
                    </div>
                  </div>

              </div>

              {/* Floating Badge */}
              <div className="absolute -right-8 top-24 glass-card p-4 rounded-2xl shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
                  <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg shadow-green-200">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 font-semibold">Approval</p>
                        <p className="text-sm font-bold text-slate-800">Fast Track</p>
                      </div>
                  </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;