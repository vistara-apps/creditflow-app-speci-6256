import React from 'react';
import { motion } from 'framer-motion';
import { useAccount } from 'wagmi';
import { 
  Wallet, 
  TrendingUp, 
  DollarSign, 
  Clock,
  RefreshCw,
  AlertTriangle
} from 'lucide-react';
import CreditScoreDisplay from '../components/CreditScoreDisplay';
import DashboardWidget from '../components/DashboardWidget';
import { useCreditContext } from '../contexts/CreditContext';
import { useLoanContext } from '../contexts/LoanContext';

const Dashboard = () => {
  const { isConnected } = useAccount();
  const { creditTier, isLoading: creditLoading, refreshCreditScore } = useCreditContext();
  const { getActiveLoans, getTotalBorrowed, getTotalCollateral } = useLoanContext();

  const activeLoans = getActiveLoans();
  const totalBorrowed = getTotalBorrowed();
  const totalCollateral = getTotalCollateral();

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
            Connect your wallet to access undercollateralized lending with your on-chain reputation.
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
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0"
      >
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Manage your loans and track your financial health
          </p>
        </div>
        
        <button
          onClick={refreshCreditScore}
          disabled={creditLoading}
          className="btn-secondary flex items-center space-x-2 w-full sm:w-auto"
        >
          <RefreshCw className={`w-4 h-4 ${creditLoading ? 'animate-spin' : ''}`} />
          <span>Refresh Credit</span>
        </button>
      </motion.div>

      {/* Credit Score Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CreditScoreDisplay tier={creditTier} />
        </div>
        
        <div className="space-y-4">
          <DashboardWidget
            title="Available Credit"
            value={creditTier ? `${creditTier === 'A' ? '140' : creditTier === 'B' ? '120' : '110'}%` : '—'}
            subtitle="Of collateral value"
            icon={TrendingUp}
            variant="primary"
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <DashboardWidget
          title="Total Borrowed"
          value={`$${totalBorrowed.toLocaleString()}`}
          subtitle="Across all loans"
          icon={DollarSign}
          variant={totalBorrowed > 0 ? 'accent' : 'default'}
        />
        
        <DashboardWidget
          title="Total Collateral"
          value={`$${totalCollateral.toLocaleString()}`}
          subtitle="Locked in contracts"
          icon={Wallet}
        />
        
        <DashboardWidget
          title="Active Loans"
          value={activeLoans.length.toString()}
          subtitle="Currently outstanding"
          icon={Clock}
          variant={activeLoans.length > 0 ? 'success' : 'default'}
        />
        
        <DashboardWidget
          title="Health Score"
          value="98%"
          subtitle="Excellent standing"
          icon={TrendingUp}
          variant="success"
        />
      </div>

      {/* Active Loans */}
      {activeLoans.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold text-foreground mb-4">Active Loans</h2>
          <div className="space-y-4">
            {activeLoans.map((loan, index) => (
              <motion.div
                key={loan.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-foreground">
                        Loan #{loan.id.slice(-4)}
                      </span>
                      <span className="px-2 py-1 bg-green-400/10 text-green-400 text-xs rounded border border-green-400/20">
                        Active
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Borrowed:</span>
                        <span className="ml-2 font-medium">${loan.borrowedAmount}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Collateral:</span>
                        <span className="ml-2 font-medium">${loan.collateralAmount}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right space-y-1">
                    <div className="text-sm text-muted-foreground">Due Date</div>
                    <div className="font-medium">
                      {new Date(loan.repaymentDeadline).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
      >
        <div className="card text-center space-y-4">
          <TrendingUp className="w-12 h-12 text-primary mx-auto" />
          <div>
            <h3 className="text-lg font-semibold text-foreground">Need Capital?</h3>
            <p className="text-sm text-muted-foreground">
              Borrow up to {creditTier === 'A' ? '140' : creditTier === 'B' ? '120' : '110'}% of your collateral
            </p>
          </div>
          <button className="btn-primary w-full">
            Start Borrowing
          </button>
        </div>
        
        <div className="card text-center space-y-4">
          <DollarSign className="w-12 h-12 text-accent mx-auto" />
          <div>
            <h3 className="text-lg font-semibold text-foreground">Earn Yield</h3>
            <p className="text-sm text-muted-foreground">
              Lend to risk-tiered pools and earn competitive returns
            </p>
          </div>
          <button className="btn-secondary w-full">
            Explore Pools
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;