import React, { useState, useEffect, useRef } from 'react';
import ThreeDSlider from './ThreeDSlider';
import ResultsCard from './ResultsCard';
import { LoanType, EMIBreakdown } from '../types';
import { calculateEMI } from '../utils/calculations';
import { Car, Home, Banknote } from 'lucide-react';

const DEFAULTS = {
  [LoanType.HOME]: { amount: 5000000, rate: 8.5, tenure: 20, maxAmount: 10000000, maxTenure: 30 },
  [LoanType.CAR]: { amount: 1000000, rate: 9.5, tenure: 5, maxAmount: 5000000, maxTenure: 7 },
  [LoanType.PERSONAL]: { amount: 500000, rate: 11, tenure: 3, maxAmount: 2500000, maxTenure: 5 },
};

type TenureUnit = 'Years' | 'Months';

const EMICalculator: React.FC = () => {
  const [loanType, setLoanType] = useState<LoanType>(LoanType.HOME);
  const [amount, setAmount] = useState(DEFAULTS[LoanType.HOME].amount);
  const [rate, setRate] = useState(DEFAULTS[LoanType.HOME].rate);
  
  // Tenure State
  const [tenure, setTenure] = useState(DEFAULTS[LoanType.HOME].tenure);
  const [tenureUnit, setTenureUnit] = useState<TenureUnit>('Years');

  const calculatorRef = useRef<HTMLDivElement>(null);

  // Derived tenure in years for calculation
  const effectiveTenureYears = tenureUnit === 'Years' ? tenure : tenure / 12;
  const [results, setResults] = useState<EMIBreakdown>(calculateEMI(amount, rate, effectiveTenureYears));

  // Recalculate whenever inputs change
  useEffect(() => {
    setResults(calculateEMI(amount, rate, effectiveTenureYears));
  }, [amount, rate, effectiveTenureYears]);

  // Update defaults when loan type changes
  const handleLoanTypeChange = (type: LoanType) => {
    setLoanType(type);
    setAmount(DEFAULTS[type].amount);
    setRate(DEFAULTS[type].rate);
    
    // Reset tenure to default years
    setTenure(DEFAULTS[type].tenure);
    setTenureUnit('Years');
  };

  const handleTenureUnitToggle = () => {
    if (tenureUnit === 'Years') {
      // Switch to Months: Convert years to months
      setTenure(Math.round(tenure * 12));
      setTenureUnit('Months');
    } else {
      // Switch to Years: Convert months to years
      // Use Math.max(1, ...) to avoid 0 years
      setTenure(Math.max(1, Math.round(tenure / 12)));
      setTenureUnit('Years');
    }
  };

  // Determine Max Tenure based on Unit
  const maxTenure = tenureUnit === 'Years' 
    ? DEFAULTS[loanType].maxTenure 
    : DEFAULTS[loanType].maxTenure * 12;

  const minTenure = tenureUnit === 'Years' ? 1 : 6; // Min 1 year or 6 months

  const getLoanIcon = (type: LoanType) => {
    switch (type) {
      case LoanType.HOME: return <Home size={20} className={loanType === type ? 'text-white' : 'text-slate-500'} />;
      case LoanType.CAR: return <Car size={20} className={loanType === type ? 'text-white' : 'text-slate-500'} />;
      case LoanType.PERSONAL: return <Banknote size={20} className={loanType === type ? 'text-white' : 'text-slate-500'} />;
    }
  };

  return (
    <section id="calculator" className="py-20 px-4 md:px-8 max-w-7xl mx-auto relative z-10" ref={calculatorRef}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        
        {/* Left Column: Controls */}
        <div className="lg:col-span-7">
           <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-100 h-full flex flex-col">
              
              {/* Loan Type Tabs */}
              <div className="flex flex-wrap gap-3 md:gap-4 mb-10 md:mb-12">
                {Object.values(LoanType).map((type) => {
                  const isActive = loanType === type;
                  return (
                    <button
                      key={type}
                      onClick={() => handleLoanTypeChange(type)}
                      className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-2xl font-bold text-xs md:text-sm transition-all duration-200 transform hover:-translate-y-0.5 ${
                        isActive
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {getLoanIcon(type)}
                      {type}
                    </button>
                  );
                })}
              </div>

              {/* Sliders */}
              <div className="space-y-4 flex-grow">
                <ThreeDSlider
                  label="Loan Amount"
                  value={amount}
                  min={100000}
                  max={DEFAULTS[loanType].maxAmount}
                  step={50000}
                  unit="₹"
                  colorTheme="indigo"
                  onChange={setAmount}
                />

                <ThreeDSlider
                  label="Interest Rate"
                  value={rate}
                  min={1}
                  max={30}
                  step={0.1}
                  unit="%"
                  colorTheme="emerald"
                  onChange={setRate}
                />

                <ThreeDSlider
                  label="Loan Tenure"
                  value={tenure}
                  min={minTenure}
                  max={maxTenure}
                  step={1}
                  unit={tenureUnit}
                  colorTheme="amber"
                  onChange={setTenure}
                  onUnitClick={handleTenureUnitToggle}
                />
              </div>
           </div>
        </div>

        {/* Right Column: Results - Sticky Desktop */}
        <div className="lg:col-span-5 h-auto min-h-[600px] lg:h-auto lg:sticky lg:top-24">
            <ResultsCard 
              results={results} 
              params={{ amount, rate, tenureYears: effectiveTenureYears, type: loanType }} 
            />
            <div className="mt-4 text-center">
              <p className="text-xs text-slate-500 italic">
                Calculations are indicative and for estimation purposes only. Actual loan terms may vary.
              </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default EMICalculator;