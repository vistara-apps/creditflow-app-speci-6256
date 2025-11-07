import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, Shield } from 'lucide-react';

const LenderPoolCard = ({ 
  pool, 
  variant = 'contribute',
  onContribute,
  onViewDetails 
}) => {
  const getRiskColor = (riskTier) => {
    switch (riskTier) {
      case 'A':
        return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'B':
        return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'C':
        return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
      default:
        return 'text-muted-foreground bg-muted/10 border-muted/20';
    }
  };

  const utilizationPercentage = (pool.totalBorrowedFromPool / pool.totalCapital) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="card hover:shadow-lg transition-all duration-200"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <div className={`px-2 py-1 rounded text-xs font-medium border ${getRiskColor(pool.riskTier)}`}>
              Tier {pool.riskTier}
            </div>
            <span className="text-sm text-muted-foreground">Risk Pool</span>
          </div>
          <h3 className="text-lg font-semibold text-foreground">
            {pool.riskTier}-Rated Borrowers
          </h3>
        </div>
        <Shield className="w-5 h-5 text-muted-foreground" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className="flex items-center space-x-1 mb-1">
            <TrendingUp className="w-4 h-4 text-accent" />
            <span className="text-xs text-muted-foreground">APY</span>
          </div>
          <span className="text-lg font-bold text-accent">{pool.apy}%</span>
        </div>
        
        <div>
          <div className="flex items-center space-x-1 mb-1">
            <DollarSign className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground">TVL</span>
          </div>
          <span className="text-lg font-bold text-foreground">
            ${pool.totalCapital.toLocaleString()}
          </span>
        </div>
        
        <div>
          <div className="flex items-center space-x-1 mb-1">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Lenders</span>
          </div>
          <span className="text-sm font-medium text-foreground">{pool.lenderCount}</span>
        </div>
        
        <div>
          <span className="text-xs text-muted-foreground">Utilization</span>
          <div className="flex items-center space-x-2 mt-1">
            <div className="flex-1 bg-bg rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(utilizationPercentage, 100)}%` }}
              />
            </div>
            <span className="text-xs font-medium">{utilizationPercentage.toFixed(0)}%</span>
          </div>
        </div>
      </div>

      {/* Pool Description */}
      <p className="text-sm text-muted-foreground mb-4">
        {pool.description}
      </p>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        {variant === 'contribute' && (
          <>
            <button
              onClick={() => onContribute?.(pool)}
              className="btn-primary flex-1"
            >
              Contribute
            </button>
            <button
              onClick={() => onViewDetails?.(pool)}
              className="btn-secondary px-4"
            >
              Details
            </button>
          </>
        )}
        
        {variant === 'view-details' && (
          <button
            onClick={() => onViewDetails?.(pool)}
            className="btn-secondary w-full"
          >
            View Pool Details
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default LenderPoolCard;