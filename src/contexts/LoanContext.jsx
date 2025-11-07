import React, { createContext, useContext, useState } from 'react';
import { useAccount } from 'wagmi';

const LoanContext = createContext();

export const useLoanContext = () => {
  const context = useContext(LoanContext);
  if (!context) {
    throw new Error('useLoanContext must be used within a LoanProvider');
  }
  return context;
};

export const LoanProvider = ({ children }) => {
  const { address } = useAccount();
  const [loans, setLoans] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock loan creation
  const createLoan = async ({ collateralAmount, borrowAmount, creditTier }) => {
    setIsLoading(true);
    
    try {
      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newLoan = {
        id: `loan-${Date.now()}`,
        borrowerAddress: address,
        collateralAmount,
        borrowedAmount: borrowAmount,
        interestRate: 5.5,
        repaymentDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        creditScoreSnapshot: creditTier,
        createdAt: new Date().toISOString(),
      };
      
      setLoans(prev => [...prev, newLoan]);
      return newLoan;
    } catch (error) {
      console.error('Loan creation failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Mock loan repayment
  const repayLoan = async (loanId) => {
    setIsLoading(true);
    
    try {
      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setLoans(prev => 
        prev.map(loan => 
          loan.id === loanId 
            ? { ...loan, status: 'repaid', repaidAt: new Date().toISOString() }
            : loan
        )
      );
    } catch (error) {
      console.error('Loan repayment failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const getActiveLoans = () => {
    return loans.filter(loan => loan.status === 'active');
  };

  const getTotalBorrowed = () => {
    return getActiveLoans().reduce((total, loan) => total + loan.borrowedAmount, 0);
  };

  const getTotalCollateral = () => {
    return getActiveLoans().reduce((total, loan) => total + loan.collateralAmount, 0);
  };

  const value = {
    loans,
    isLoading,
    createLoan,
    repayLoan,
    getActiveLoans,
    getTotalBorrowed,
    getTotalCollateral,
  };

  return (
    <LoanContext.Provider value={value}>
      {children}
    </LoanContext.Provider>
  );
};