export enum LoanType {
  HOME = 'Home Loan',
  CAR = 'Car Loan',
  PERSONAL = 'Personal Loan'
}

export interface EMIBreakdown {
  monthlyEMI: number;
  totalInterest: number;
  totalPayment: number;
  principal: number;
}

export interface LoanParams {
  amount: number;
  rate: number;
  tenureYears: number;
  type: LoanType;
}