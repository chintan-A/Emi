import React from 'react';
import { HelpCircle, Calculator, CheckCircle2, AlertCircle, Home, Car, User, BookOpen, TrendingUp, Lightbulb, AlertTriangle, PieChart, GraduationCap, Briefcase, Percent, ShieldCheck } from 'lucide-react';

const SEOContent: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-24 space-y-24 relative z-10">
      
      {/* What is EMI Section */}
      <div className="grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-7 space-y-6">
          <div className="flex items-center gap-2 text-indigo-600 font-semibold uppercase tracking-wider text-sm">
            <HelpCircle size={18} />
            <span>Basics of Finance</span>
          </div>
          <h2 className="text-4xl font-bold text-slate-900">What is an EMI?</h2>
          <div className="prose prose-lg text-slate-500 leading-relaxed">
            <p>
              An <strong>Equated Monthly Installment (EMI)</strong> is a fixed payment amount made by a borrower to a lender at a specified date each calendar month. EMIs are applied to both interest and principal each month so that over a specified number of years, the loan is paid off in full.
            </p>
            <p>
              It allows you to buy expensive items like a house or car now and pay for them in small chunks over time. The key components are the <strong>Principal Amount</strong>, the <strong>Interest Rate</strong>, and the <strong>Tenure</strong>.
            </p>
          </div>
        </div>
        <div className="md:col-span-5">
           <div className="glass-card p-8 rounded-3xl shadow-card transform rotate-1 hover:rotate-0 transition-transform duration-500 border border-white/60 bg-gradient-to-br from-white to-indigo-50/50">
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Calculator className="text-indigo-500" />
                EMI Formula
              </h3>
              <div className="bg-slate-900 text-white p-6 rounded-2xl font-mono text-center shadow-inner">
                <p className="text-lg opacity-80 mb-2 text-xs uppercase tracking-widest">Mathematical Formula</p>
                <p className="text-xl md:text-2xl font-bold tracking-wide">
                  E = [P x R x (1+R)^N] / [(1+R)^N-1]
                </p>
              </div>
              <div className="mt-6 space-y-3 text-sm font-medium text-slate-600">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span>E</span> <span>EMI Amount</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span>P</span> <span>Principal Loan Amount</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span>R</span> <span>Rate of Interest (Monthly)</span>
                </div>
                <div className="flex justify-between">
                  <span>N</span> <span>Tenure in Months</span>
                </div>
              </div>
           </div>
        </div>
      </div>

      {/* Loan Types Comparison - 3D Cards */}
      <div>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Loan Type Comparison</h2>
          <p className="text-slate-500 text-lg">Compare typical interest rates, tenure options, and ideal use cases to make the right choice.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Home Loan Card */}
          <div className="group relative bg-white rounded-3xl shadow-3d border border-slate-100 hover:shadow-3d-hover hover:-translate-y-2 transition-all duration-300 overflow-hidden">
             <div className="h-2 w-full bg-indigo-600"></div>
             <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform shadow-sm">
                        <Home size={28} />
                    </div>
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold uppercase rounded-full tracking-wider">Popular</span>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Home Loan</h3>
                <p className="text-slate-500 text-sm mb-6 min-h-[40px]">Best for buying apartments, villas, or constructing a new house.</p>
                
                <div className="space-y-4 mb-8">
                    <div className="flex justify-between items-center text-sm p-3 bg-slate-50 rounded-xl">
                        <span className="text-slate-500">Interest Rate</span>
                        <span className="font-bold text-slate-800">8.3% - 9.5%</span>
                    </div>
                    <div className="flex justify-between items-center text-sm p-3 bg-slate-50 rounded-xl">
                        <span className="text-slate-500">Tenure</span>
                        <span className="font-bold text-slate-800">Up to 30 Years</span>
                    </div>
                </div>

                <div className="space-y-3">
                   <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                        <CheckCircle2 size={14} className="text-green-500" />
                        <span>Tax Benefits under Sec 80C</span>
                   </div>
                   <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                        <CheckCircle2 size={14} className="text-green-500" />
                        <span>Lowest EMI options</span>
                   </div>
                </div>
             </div>
          </div>

          {/* Car Loan Card */}
          <div className="group relative bg-white rounded-3xl shadow-3d border border-slate-100 hover:shadow-3d-hover hover:-translate-y-2 transition-all duration-300 overflow-hidden">
             <div className="h-2 w-full bg-emerald-500"></div>
             <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform shadow-sm">
                        <Car size={28} />
                    </div>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Car Loan</h3>
                <p className="text-slate-500 text-sm mb-6 min-h-[40px]">Secured loan for purchasing new or used vehicles.</p>
                
                <div className="space-y-4 mb-8">
                    <div className="flex justify-between items-center text-sm p-3 bg-slate-50 rounded-xl">
                        <span className="text-slate-500">Interest Rate</span>
                        <span className="font-bold text-slate-800">8.8% - 12%</span>
                    </div>
                    <div className="flex justify-between items-center text-sm p-3 bg-slate-50 rounded-xl">
                        <span className="text-slate-500">Tenure</span>
                        <span className="font-bold text-slate-800">3 to 7 Years</span>
                    </div>
                </div>

                <div className="space-y-3">
                   <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                        <CheckCircle2 size={14} className="text-green-500" />
                        <span>Quick Disbursement</span>
                   </div>
                   <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                        <CheckCircle2 size={14} className="text-green-500" />
                        <span>Hypothecation Required</span>
                   </div>
                </div>
             </div>
          </div>

          {/* Personal Loan Card */}
          <div className="group relative bg-white rounded-3xl shadow-3d border border-slate-100 hover:shadow-3d-hover hover:-translate-y-2 transition-all duration-300 overflow-hidden">
             <div className="h-2 w-full bg-amber-500"></div>
             <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform shadow-sm">
                        <User size={28} />
                    </div>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Personal Loan</h3>
                <p className="text-slate-500 text-sm mb-6 min-h-[40px]">Unsecured loan for emergencies, weddings, or travel.</p>
                
                <div className="space-y-4 mb-8">
                    <div className="flex justify-between items-center text-sm p-3 bg-slate-50 rounded-xl">
                        <span className="text-slate-500">Interest Rate</span>
                        <span className="font-bold text-slate-800">10.5% - 22%</span>
                    </div>
                    <div className="flex justify-between items-center text-sm p-3 bg-slate-50 rounded-xl">
                        <span className="text-slate-500">Tenure</span>
                        <span className="font-bold text-slate-800">1 to 5 Years</span>
                    </div>
                </div>

                <div className="space-y-3">
                   <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                        <CheckCircle2 size={14} className="text-green-500" />
                        <span>No Collateral Needed</span>
                   </div>
                   <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                        <AlertCircle size={14} className="text-amber-500" />
                        <span>Higher Interest Cost</span>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>

      {/* FAQs Section */}
      <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-inner-3d border border-slate-100">
        <div className="text-center mb-12">
           <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-12">
           <div className="space-y-8">
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-start gap-2">
                   <span className="text-indigo-500 mt-1"><HelpCircle size={18} /></span>
                   Does tenure affect my EMI?
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed pl-7">
                  Yes, they are inversely related. A longer tenure results in a smaller monthly EMI but a larger total interest payout. Conversely, a shorter tenure increases your EMI but saves you significant money on interest.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-start gap-2">
                   <span className="text-indigo-500 mt-1"><HelpCircle size={18} /></span>
                   Can I prepay my loan?
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed pl-7">
                  Most banks allow prepayment after a lock-in period (usually 6-12 months). Prepayment helps reduce the outstanding principal directly, thus lowering future interest. Check for prepayment penalty clauses.
                </p>
              </div>
           </div>

           <div className="space-y-8">
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-start gap-2">
                   <span className="text-indigo-500 mt-1"><HelpCircle size={18} /></span>
                   How do I reduce my EMI?
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed pl-7">
                  You can reduce your EMI by making a higher down payment (reducing principal), negotiating a lower interest rate with the lender (based on credit score), or opting for a longer tenure (though this increases total interest).
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-start gap-2">
                   <span className="text-indigo-500 mt-1"><HelpCircle size={18} /></span>
                   Is EMI taxable?
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed pl-7">
                  The EMI itself isn't taxable, but for Home Loans, you can claim tax deductions on both the Principal repayment (under Sec 80C) and Interest payment (under Sec 24b) in India.
                </p>
              </div>
           </div>
        </div>
      </div>

      {/* NEW: Financial Blog Posts Section */}
      <div className="space-y-12">
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">
            <BookOpen size={18} />
            <span>Financial Knowledge Base</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Expert Financial Guides 2025</h2>
          <p className="text-slate-500 text-lg">Essential tips, comparisons, and secrets to master your loans.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            
            {/* 1. Car Loan Rates */}
            <article className="bg-white rounded-3xl p-8 shadow-3d border border-slate-100 hover:shadow-3d-hover transition-all flex flex-col">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-6">
                    <TrendingUp size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Best Car Loan Interest Rates 2025</h3>
                <p className="text-slate-500 text-sm mb-6 flex-grow">
                    Car loan rates in 2025 are competitive. Don't get tricked by "advertised rates". Here’s the real breakdown.
                </p>
                <div className="bg-slate-50 p-4 rounded-xl mb-6 text-sm">
                    <p className="font-semibold text-slate-700 mb-2">Current Avg Rates (India):</p>
                    <ul className="space-y-1 text-slate-600">
                        <li>• New Car: 8.40% – 11.50%</li>
                        <li>• Used Car: 12% – 16%</li>
                        <li>• EV Car: 7.25% – 9.50%</li>
                    </ul>
                </div>
                <div>
                   <p className="font-bold text-slate-800 text-sm mb-2">Tips to Lower EMI:</p>
                   <ul className="text-xs text-slate-500 space-y-1 list-disc pl-4">
                       <li>Choose shorter tenure</li>
                       <li>Make higher down payment</li>
                       <li>Improve credit score</li>
                   </ul>
                </div>
            </article>

            {/* 2. Home Loan Tips */}
            <article className="bg-white rounded-3xl p-8 shadow-3d border border-slate-100 hover:shadow-3d-hover transition-all flex flex-col">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-6">
                    <Home size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Home Loan EMI Tips for Beginners</h3>
                <p className="text-slate-500 text-sm mb-6 flex-grow">
                    Home loans are long-term commitments. A small mistake can cost lakhs. Follow these rules to save money.
                </p>
                <div className="space-y-3">
                    <div className="flex gap-3 items-start text-sm text-slate-600">
                        <CheckCircle2 size={16} className="text-green-500 mt-0.5 shrink-0" />
                        <span>Choose tenure wisely — longer tenure = higher interest.</span>
                    </div>
                    <div className="flex gap-3 items-start text-sm text-slate-600">
                        <CheckCircle2 size={16} className="text-green-500 mt-0.5 shrink-0" />
                        <span>Always check Floating vs Fixed rates.</span>
                    </div>
                    <div className="flex gap-3 items-start text-sm text-slate-600">
                        <CheckCircle2 size={16} className="text-green-500 mt-0.5 shrink-0" />
                        <span>Prepay early (first 5 years give max savings).</span>
                    </div>
                    <div className="flex gap-3 items-start text-sm text-slate-600">
                        <CheckCircle2 size={16} className="text-green-500 mt-0.5 shrink-0" />
                        <span>Maintain a good credit score.</span>
                    </div>
                </div>
            </article>

            {/* 3. Personal Loan vs Credit Card */}
            <article className="bg-white rounded-3xl p-8 shadow-3d border border-slate-100 hover:shadow-3d-hover transition-all flex flex-col">
                <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 mb-6">
                    <Percent size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Personal Loan vs Credit Card EMI</h3>
                <p className="text-slate-500 text-sm mb-4">
                    Most people pick the wrong option. Here is the cost comparison.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-amber-50 p-3 rounded-lg">
                        <p className="font-bold text-amber-800 text-xs uppercase mb-1">Personal Loan</p>
                        <p className="text-xs text-slate-600">Interest: 10%–24%</p>
                        <p className="text-xs text-slate-600">Tenure: 12–60 mo</p>
                    </div>
                    <div className="bg-red-50 p-3 rounded-lg">
                        <p className="font-bold text-red-800 text-xs uppercase mb-1">Credit Card</p>
                        <p className="text-xs text-slate-600">Interest: 14%–30%</p>
                        <p className="text-xs text-slate-600">Tenure: 3–24 mo</p>
                    </div>
                </div>
                <div className="bg-slate-900 text-white p-4 rounded-xl text-sm mt-auto">
                    <p className="font-bold mb-1">Verdict:</p>
                    <p className="opacity-90 text-xs">{'>'} ₹30k? Personal Loan is cheaper.</p>
                    <p className="opacity-90 text-xs">Short term (3-6mo)? Credit Card is faster.</p>
                </div>
            </article>

            {/* 4. Calculate Without Excel */}
            <article className="bg-white rounded-3xl p-8 shadow-3d border border-slate-100 hover:shadow-3d-hover transition-all flex flex-col">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                    <Calculator size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">How to Calculate EMI Without Excel</h3>
                <p className="text-slate-500 text-sm mb-6">
                    You don’t need a spreadsheet. Use this mathematical formula for manual calculation.
                </p>
                <div className="bg-slate-100 p-4 rounded-xl font-mono text-xs md:text-sm text-slate-800 mb-4 text-center">
                    EMI = [P × R × (1+R)^N] / [(1+R)^N – 1]
                </div>
                <div className="text-xs text-slate-500 space-y-1 mb-4">
                    <p><strong>P</strong> = Loan Amount</p>
                    <p><strong>R</strong> = Monthly Interest Rate (Yearly % / 12)</p>
                    <p><strong>N</strong> = Tenure in Months</p>
                </div>
                <p className="text-xs text-slate-400 mt-auto italic">
                    Example: ₹1L Loan @ 10% for 12mo ≈ ₹8,792 EMI
                </p>
            </article>

            {/* 5. EMI Explained for Students */}
            <article className="bg-white rounded-3xl p-8 shadow-3d border border-slate-100 hover:shadow-3d-hover transition-all flex flex-col">
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 mb-6">
                    <GraduationCap size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">EMI Formula Explained for Students</h3>
                <p className="text-slate-500 text-sm mb-6">
                    Don’t overthink EMI. It's simply dividing a loan into equal monthly payments containing both Principal + Interest.
                </p>
                <div className="space-y-4">
                   <div className="flex gap-3">
                       <div className="w-1 h-full bg-purple-200 rounded-full"></div>
                       <div>
                           <p className="text-sm font-bold text-slate-800">Concept</p>
                           <p className="text-xs text-slate-500">You pay the same amount every month. Interest portion reduces, Principal portion increases over time.</p>
                       </div>
                   </div>
                   <div className="flex gap-3">
                       <div className="w-1 h-full bg-purple-200 rounded-full"></div>
                       <div>
                           <p className="text-sm font-bold text-slate-800">Usage</p>
                           <p className="text-xs text-slate-500">Student loans, Phones, Bikes, Laptops.</p>
                       </div>
                   </div>
                </div>
            </article>

            {/* 6. Tenure vs EMI */}
            <article className="bg-white rounded-3xl p-8 shadow-3d border border-slate-100 hover:shadow-3d-hover transition-all flex flex-col">
                <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center text-pink-600 mb-6">
                    <PieChart size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Loan Tenure vs EMI – What to Choose?</h3>
                <p className="text-slate-500 text-sm mb-6">
                    Most people mess this up. Your choice massively affects your total cost.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="border border-slate-100 p-3 rounded-lg">
                        <p className="font-bold text-slate-800 text-xs mb-1">Short Tenure</p>
                        <p className="text-xs text-green-600 font-semibold">✔ Low Total Interest</p>
                        <p className="text-xs text-red-500">✘ Higher Monthly EMI</p>
                    </div>
                    <div className="border border-slate-100 p-3 rounded-lg">
                        <p className="font-bold text-slate-800 text-xs mb-1">Long Tenure</p>
                        <p className="text-xs text-green-600 font-semibold">✔ Lower Monthly EMI</p>
                        <p className="text-xs text-red-500">✘ High Total Interest</p>
                    </div>
                </div>
                <div className="mt-auto bg-pink-50 text-pink-800 px-4 py-2 rounded-lg text-xs font-medium text-center">
                    Rule: Pick the highest EMI you can comfortably pay to save max money.
                </div>
            </article>

            {/* 7. Zero Down Payment */}
            <article className="bg-white rounded-3xl p-8 shadow-3d border border-slate-100 hover:shadow-3d-hover transition-all flex flex-col">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600 mb-6">
                    <AlertTriangle size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Zero Down Payment Car Loan Reality</h3>
                <p className="text-slate-500 text-sm mb-6">
                    It sounds attractive (Pay ₹0 upfront), but here is the financial reality check.
                </p>
                <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
                        <span className="text-slate-600">Pros</span>
                        <span className="text-green-600 font-medium">No initial cash needed</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
                        <span className="text-slate-600">Cons</span>
                        <span className="text-red-600 font-medium">Higher Interest & EMI</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
                        <span className="text-slate-600">Cost</span>
                        <span className="text-red-600 font-medium">Loan cost increases 20-40%</span>
                    </div>
                </div>
                <p className="text-xs text-slate-500 mt-auto">
                    <strong>Verdict:</strong> Avoid unless necessary. Always try to pay 10-20% down.
                </p>
            </article>

             {/* 8. Low Income Earners */}
             <article className="bg-white rounded-3xl p-8 shadow-3d border border-slate-100 hover:shadow-3d-hover transition-all flex flex-col">
                <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 mb-6">
                    <ShieldCheck size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">EMI Planning for Low Income Earners</h3>
                <p className="text-slate-500 text-sm mb-6">
                    If your salary is limited, proper planning prevents debt traps.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 mb-6">
                    <li className="flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-teal-500" />
                        EMI should be &lt; 30% of income
                    </li>
                    <li className="flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-teal-500" />
                        Choose longer tenure initially
                    </li>
                    <li className="flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-teal-500" />
                        Avoid Credit Card EMIs
                    </li>
                </ul>
                <div className="bg-teal-50 p-3 rounded-lg text-xs text-teal-800 mt-auto">
                    Example: Income ₹18,000 → Safe EMI Max ₹5,000
                </div>
            </article>

            {/* 9. Small Business */}
            <article className="bg-white rounded-3xl p-8 shadow-3d border border-slate-100 hover:shadow-3d-hover transition-all flex flex-col">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-6">
                    <Briefcase size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Simple EMI Calculator for Small Business</h3>
                <p className="text-slate-500 text-sm mb-6">
                    Cashflow is king. Use EMI planning to manage peak and off-season finances.
                </p>
                <div className="space-y-2 text-sm text-slate-600 mb-6">
                    <p><strong>Calculate:</strong> EMI, Total Interest, Cashflow Impact.</p>
                    <p><strong>Benefits:</strong> Prevents overborrowing & avoids penalties.</p>
                </div>
                <div className="flex items-start gap-2 bg-orange-50 p-3 rounded-lg text-xs text-orange-800 mt-auto">
                    <Lightbulb size={16} className="shrink-0" />
                    <p>Tip: Always check Processing Fees + Foreclosure charges—they are often hidden costs for business loans.</p>
                </div>
            </article>

            {/* 10. Flat vs Reducing */}
            <article className="bg-white rounded-3xl p-8 shadow-3d border border-slate-100 hover:shadow-3d-hover transition-all flex flex-col">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 mb-6">
                    <AlertCircle size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Flat Rate vs Reducing Balance EMI</h3>
                <p className="text-slate-500 text-sm mb-6">
                    This is where most people get fooled. Know the difference.
                </p>
                
                <div className="grid grid-cols-1 gap-4 mb-4">
                    <div className="bg-red-50 p-3 rounded-lg border border-red-100">
                        <p className="font-bold text-red-800 text-sm">Flat Rate EMI</p>
                        <p className="text-xs text-red-700 mt-1">Interest calculated on entire loan amount throughout tenure. <span className="font-bold uppercase">Very Costly.</span></p>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                        <p className="font-bold text-green-800 text-sm">Reducing Balance EMI</p>
                        <p className="text-xs text-green-700 mt-1">Interest calculated only on remaining balance. <span className="font-bold uppercase">Much Cheaper.</span></p>
                    </div>
                </div>
                <p className="text-xs text-slate-400 mt-auto">
                    Most Banks = Reducing. Small Lenders = Flat. Be careful.
                </p>
            </article>

        </div>
      </div>
    </section>
  );
};

export default SEOContent;