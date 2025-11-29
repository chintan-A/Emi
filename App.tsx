import React, { useState } from 'react';
import Hero from './components/Hero';
import EMICalculator from './components/EMICalculator';
import SEOContent from './components/SEOContent';
import { PrivacyPolicy, TermsOfService } from './components/LegalPages';
import { Calculator, Menu, X } from 'lucide-react';

type ViewState = 'home' | 'privacy' | 'terms';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateTo = (newView: ViewState) => {
    setView(newView);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (view) {
      case 'privacy':
        return <PrivacyPolicy onBack={() => navigateTo('home')} />;
      case 'terms':
        return <TermsOfService onBack={() => navigateTo('home')} />;
      default:
        return (
          <>
            <Hero />
            <EMICalculator />
            <SEOContent />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-700 flex flex-col">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <button onClick={() => navigateTo('home')} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-2 rounded-lg shadow-lg shadow-indigo-200">
              <Calculator size={20} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">Smart<span className="text-indigo-600">EMI</span></span>
          </button>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
             <button onClick={() => navigateTo('home')} className={`text-sm font-semibold transition-colors ${view === 'home' ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-600'}`}>Calculator</button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-600">
                  {mobileMenuOpen ? <X /> : <Menu />}
              </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
            <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-slate-100 p-4 flex flex-col gap-4 shadow-xl">
                 <button onClick={() => navigateTo('home')} className="text-left py-2 font-medium text-slate-600">Calculator</button>
            </div>
        )}
      </nav>

      <main className="flex-grow">
        {renderContent()}
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 mt-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
             <span className="font-bold text-lg tracking-tight text-slate-800 block mb-1">Smart<span className="text-indigo-600">EMI</span></span>
             <p className="text-slate-400 text-sm">© {new Date().getFullYear()} Smart EMI Calculator. All rights reserved.</p>
          </div>
          <div className="flex gap-6 text-sm font-medium text-slate-500">
            <button onClick={() => navigateTo('privacy')} className="hover:text-indigo-600 transition-colors">Privacy Policy</button>
            <button onClick={() => navigateTo('terms')} className="hover:text-indigo-600 transition-colors">Terms of Service</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;