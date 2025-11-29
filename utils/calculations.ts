import { EMIBreakdown } from '../types';

export const calculateEMI = (principal: number, rate: number, tenureYears: number): EMIBreakdown => {
  const monthlyRate = rate / 12 / 100;
  const tenureMonths = tenureYears * 12;

  // Edge case for 0 interest (unlikely but possible in some promotions)
  if (rate === 0) {
    const emi = principal / tenureMonths;
    return {
      monthlyEMI: Math.round(emi),
      totalInterest: 0,
      totalPayment: Math.round(principal),
      principal: principal
    };
  }

  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  const totalPayment = emi * tenureMonths;
  const totalInterest = totalPayment - principal;

  return {
    monthlyEMI: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment),
    principal: principal
  };
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};