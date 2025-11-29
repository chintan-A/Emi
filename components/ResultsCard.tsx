import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { EMIBreakdown, LoanParams } from '../types';
import { formatCurrency } from '../utils/calculations';
import { getFinancialAdvice } from '../services/geminiService';
import { Sparkles, Loader2 } from 'lucide-react';

interface ResultsCardProps {
  results: EMIBreakdown;
  params: LoanParams;
}

const COLORS = ['#4f46e5', '#10b981']; // Primary (Indigo), Secondary (Emerald)

const ResultsCard: React.FC<ResultsCardProps> = ({ results, params }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  const data = [
    { name: 'Principal', value: results.principal },
    { name: 'Interest', value: results.totalInterest },
  ];

  const handleGetAdvice = async () => {
    setLoadingAdvice(true);
    const tip = await getFinancialAdvice(params, results);
    setAdvice(tip);
    setLoadingAdvice(false);
  };

  return (
    <div className="relative h-full perspective-1000">
      {/* Main 3D Container */}
      <div className="h-full bg-gradient-to-br from-white to-slate-50 rounded-[2.5rem] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.15)] border-2 border-white/80 relative overflow-hidden flex flex-col transform transition-transform duration-500 hover:scale-[1.01] hover:-translate-y-1">
        
        {/* Top Highlight for Glass effect */}
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/80 to-transparent pointer-events-none z-0"></div>
        
        {/* Decorative Background Mesh */}
        <div className="absolute inset-0 opacity-30 z-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div className="relative z-10 p-8 flex flex-col h-full">
            
            {/* Header */}
            <h2 className="text-2xl font-bold text-slate-800 text-center mb-8 drop-shadow-sm">
                Repayment Breakdown
            </h2>

            {/* Chart Section - Floating Effect */}
            <div className="relative h-64 mb-8">
                {/* Chart Drop Shadow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-indigo-200/50 rounded-full blur-2xl"></div>
                
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={65}
                        outerRadius={85}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                        cornerRadius={6}
                        >
                        {data.map((entry, index) => (
                            <Cell 
                                key={`cell-${index}`} 
                                fill={COLORS[index % COLORS.length]} 
                                className="drop-shadow-md"
                            />
                        ))}
                        </Pie>
                        <Tooltip 
                            formatter={(value: number) => formatCurrency(value)}
                            contentStyle={{ 
                                borderRadius: '16px', 
                                border: '1px solid white', 
                                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                                backgroundColor: 'rgba(255,255,255,0.95)',
                                color: '#1e293b',
                                fontWeight: 'bold'
                            }}
                        />
                        <Legend 
                            verticalAlign="bottom" 
                            height={36} 
                            iconType="circle" 
                            wrapperStyle={{ fontSize: '12px', fontWeight: 600, color: '#64748b' }}
                        />
                    </PieChart>
                </ResponsiveContainer>
                
                {/* Center Stats */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[65%] text-center pointer-events-none">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Monthly EMI</p>
                    <p className="text-2xl font-black text-slate-800 tracking-tight">{formatCurrency(results.monthlyEMI)}</p>
                </div>
            </div>

            {/* Extruded Data Cards */}
            <div className="space-y-4 mb-8">
                {/* Principal Card */}
                <div className="bg-white p-4 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05),0_2px_4px_-1px_rgba(0,0,0,0.03),inset_0_-2px_4px_rgba(0,0,0,0.02)] border border-slate-100 flex justify-between items-center group hover:translate-x-1 transition-transform">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-8 bg-indigo-600 rounded-full"></div>
                        <span className="text-slate-500 font-medium text-sm">Principal Amount</span>
                    </div>
                    <span className="font-bold text-slate-800">{formatCurrency(results.principal)}</span>
                </div>

                {/* Interest Card */}
                <div className="bg-white p-4 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05),0_2px_4px_-1px_rgba(0,0,0,0.03),inset_0_-2px_4px_rgba(0,0,0,0.02)] border border-slate-100 flex justify-between items-center group hover:translate-x-1 transition-transform">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-8 bg-emerald-500 rounded-full"></div>
                        <span className="text-slate-500 font-medium text-sm">Total Interest</span>
                    </div>
                    <span className="font-bold text-slate-800">{formatCurrency(results.totalInterest)}</span>
                </div>
            </div>

            {/* Total Payable Block */}
            <div className="mt-auto bg-gradient-to-r from-slate-900 to-slate-800 p-6 rounded-2xl text-white shadow-2xl shadow-slate-300 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="relative z-10 flex justify-between items-end">
                    <div>
                        <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Total Amount Payable</p>
                        <p className="text-3xl md:text-4xl font-black tracking-tight">{formatCurrency(results.totalPayment)}</p>
                    </div>
                </div>
            </div>

            {/* AI Advisor Button/Section */}
            <div className="mt-6">
                {!advice && !loadingAdvice && (
                <button 
                    onClick={handleGetAdvice}
                    className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transform transition-all active:scale-[0.98] hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
                >
                    <Sparkles size={18} className="group-hover:animate-spin-slow" />
                    <span>Analyze Loan with AI</span>
                </button>
                )}

                {loadingAdvice && (
                <div className="w-full py-4 bg-slate-100 text-slate-500 rounded-2xl font-medium flex items-center justify-center gap-3">
                    <Loader2 size={20} className="animate-spin text-indigo-500" />
                    <span className="text-sm">Generating financial insights...</span>
                </div>
                )}

                {advice && (
                <div className="bg-indigo-50 p-5 rounded-2xl border border-indigo-100 shadow-sm animate-fade-in-up">
                    <div className="flex gap-3">
                        <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center shrink-0">
                            <Sparkles size={16} className="text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-indigo-700 uppercase mb-1">AI Financial Tip</p>
                            <p className="text-sm text-slate-700 leading-relaxed font-medium">{advice}</p>
                        </div>
                    </div>
                </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsCard;