import React from 'react';
import { motion } from 'framer-motion';
import { useAccount } from 'wagmi';
import { TrendingUp, Wallet, AlertCircle } from 'lucide-react';
import LoanForm from '../components/LoanForm';
import CreditScoreDisplay from '../components/CreditScoreDisplay';
import { useCreditContext } from '../contexts/CreditContext';

const Borrow = () => {
  const { isConnected } = useAccount();
  const { creditTier } = useCreditContext();

  if (!isConnected) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <Wallet className="w-16 h-16 text-muted-foreground mx-auto" />
          <h2 className="text-2xl font-bold text-foreground">Connect Your Wallet</h2>
          <p className="text-muted-foreground max-w-md">
            Connect your wallet to access undercollateralized lending.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Borrow Funds</h1>
        <p className="text-muted-foreground mt-2">
          Access undercollateralized loans based on your on-chain reputation
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Loan Form */}
        <div className="lg:col-span-2">
          <LoanForm variant="borrow" />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Credit Score */}
          <CreditScoreDisplay tier={creditTier} variant="compact" />

          {/* Borrowing Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card space-y-4"
          >
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Borrowing Power</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Tier A Credit:</span>
                <span className="text-sm font-medium">Up to 140%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Tier B Credit:</span>
                <span className="text-sm font-medium">Up to 120%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Tier C Credit:</span>
                <span className="text-sm font-medium">Up to 110%</span>
              </div>
            </div>
          </motion.div>

          {/* Risk Warning */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card bg-yellow-400/5 border-yellow-400/20"
          >
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5" />
              <div className="space-y-2">
                <h4 className="font-medium text-yellow-400">Important Notice</h4>
                <p className="text-sm text-muted-foreground">
                  Undercollateralized loans carry additional risk. Ensure you can repay 
                  within the loan term to avoid liquidation of your collateral.
                </p>
              </div>
            </div>
          </motion.div>

          {/* How It Works */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card"
          >
            <h3 className="font-semibold mb-4">How It Works</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                  1
                </div>
                <p className="text-muted-foreground">
                  Your credit score is assessed based on on-chain reputation
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                  2
                </div>
                <p className="text-muted-foreground">
                  Lock collateral and borrow up to your credit limit
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                  3
                </div>
                <p className="text-muted-foreground">
                  Repay within 30 days to unlock your collateral
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Borrow;