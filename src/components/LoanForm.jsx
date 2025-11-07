import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, AlertCircle, CheckCircle } from 'lucide-react';
import { useCreditContext } from '../contexts/CreditContext';
import { useLoanContext } from '../contexts/LoanContext';

const LoanForm = ({ variant = 'borrow' }) => {
  const { creditTier } = useCreditContext();
  const { createLoan, repayLoan, isLoading } = useLoanContext();
  const [collateralAmount, setCollateralAmount] = useState('');
  const [borrowAmount, setBorrowAmount] = useState('');
  const [selectedLoan, setSelectedLoan] = useState(null);

  const getMaxBorrowRatio = () => {
    switch (creditTier) {
      case 'A': return 1.4;
      case 'B': return 1.2;
      case 'C': return 1.1;
      default: return 1.0;
    }
  };

  const calculateMaxBorrow = (collateral) => {
    const ratio = getMaxBorrowRatio();
    return (parseFloat(collateral) * ratio).toFixed(2);
  };

  const handleCollateralChange = (value) => {
    setCollateralAmount(value);
    if (value && !isNaN(value)) {
      setBorrowAmount(calculateMaxBorrow(value));
    } else {
      setBorrowAmount('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (variant === 'borrow') {
      await createLoan({
        collateralAmount: parseFloat(collateralAmount),
        borrowAmount: parseFloat(borrowAmount),
        creditTier
      });
    } else {
      await repayLoan(selectedLoan);
    }
  };

  const isValidAmount = collateralAmount && borrowAmount && 
    parseFloat(borrowAmount) <= parseFloat(calculateMaxBorrow(collateralAmount));

  if (variant === 'repay') {
    return (
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="card space-y-6"
      >
        <div className="flex items-center space-x-3">
          <CheckCircle className="w-6 h-6 text-green-400" />
          <h2 className="text-xl font-semibold">Repay Loan</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Select Loan to Repay
            </label>
            <select 
              className="input w-full"
              value={selectedLoan || ''}
              onChange={(e) => setSelectedLoan(e.target.value)}
              required
            >
              <option value="">Choose a loan...</option>
              <option value="loan-1">Loan #1 - 140 USDC (Due: Dec 25, 2024)</option>
              <option value="loan-2">Loan #2 - 85 USDC (Due: Jan 15, 2025)</option>
            </select>
          </div>

          {selectedLoan && (
            <div className="bg-bg rounded-md p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Principal:</span>
                <span className="font-medium">140.00 USDC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Interest:</span>
                <span className="font-medium">7.50 USDC</span>
              </div>
              <div className="flex justify-between border-t border-border pt-2">
                <span className="font-semibold">Total Repayment:</span>
                <span className="font-bold text-accent">147.50 USDC</span>
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={!selectedLoan || isLoading}
          className="btn-primary w-full"
        >
          {isLoading ? 'Processing...' : 'Repay Loan'}
        </button>
      </motion.form>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="card space-y-6"
    >
      <div className="flex items-center space-x-3">
        <Calculator className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-semibold">Borrow Funds</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            Collateral Amount (USDC)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            placeholder="100.00"
            className="input w-full"
            value={collateralAmount}
            onChange={(e) => handleCollateralChange(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            Borrow Amount (USDC)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            placeholder="140.00"
            className="input w-full"
            value={borrowAmount}
            onChange={(e) => setBorrowAmount(e.target.value)}
            required
          />
          <p className="text-xs text-muted-foreground mt-1">
            Max borrowable: {collateralAmount ? calculateMaxBorrow(collateralAmount) : '0.00'} USDC
          </p>
        </div>

        {/* Loan Terms */}
        <div className="bg-bg rounded-md p-4 space-y-2">
          <h4 className="font-medium text-sm text-muted-foreground">Loan Terms</h4>
          <div className="flex justify-between">
            <span className="text-sm">Interest Rate:</span>
            <span className="text-sm font-medium">5.5% APR</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">Loan Duration:</span>
            <span className="text-sm font-medium">30 days</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">Credit Tier:</span>
            <span className="text-sm font-medium">Tier {creditTier || '—'}</span>
          </div>
        </div>

        {/* Warning for invalid amounts */}
        {collateralAmount && borrowAmount && !isValidAmount && (
          <div className="flex items-center space-x-2 p-3 bg-red-400/10 border border-red-400/20 rounded-md">
            <AlertCircle className="w-4 h-4 text-red-400" />
            <span className="text-sm text-red-400">
              Borrow amount exceeds your credit limit
            </span>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={!isValidAmount || isLoading || !creditTier}
        className="btn-primary w-full"
      >
        {isLoading ? 'Processing...' : 'Create Loan'}
      </button>

      {!creditTier && (
        <p className="text-sm text-muted-foreground text-center">
          Connect your wallet to check credit eligibility
        </p>
      )}
    </motion.form>
  );
};

export default LoanForm;