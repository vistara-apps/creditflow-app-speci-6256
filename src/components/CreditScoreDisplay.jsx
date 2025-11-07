import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Star, Award } from 'lucide-react';

const CreditScoreDisplay = ({ tier, variant = 'default' }) => {
  const getTierConfig = (tier) => {
    switch (tier) {
      case 'A':
        return {
          icon: Award,
          color: 'text-green-400',
          bgColor: 'bg-green-400/10',
          borderColor: 'border-green-400/20',
          label: 'Excellent Credit',
          description: 'Borrow up to 140% of collateral',
          multiplier: '1.4x'
        };
      case 'B':
        return {
          icon: Star,
          color: 'text-yellow-400',
          bgColor: 'bg-yellow-400/10',
          borderColor: 'border-yellow-400/20',
          label: 'Good Credit',
          description: 'Borrow up to 120% of collateral',
          multiplier: '1.2x'
        };
      case 'C':
        return {
          icon: Shield,
          color: 'text-orange-400',
          bgColor: 'bg-orange-400/10',
          borderColor: 'border-orange-400/20',
          label: 'Fair Credit',
          description: 'Borrow up to 110% of collateral',
          multiplier: '1.1x'
        };
      default:
        return {
          icon: Shield,
          color: 'text-muted-foreground',
          bgColor: 'bg-muted/10',
          borderColor: 'border-muted/20',
          label: 'No Credit Score',
          description: 'Connect wallet to check credit',
          multiplier: '—'
        };
    }
  };

  const config = getTierConfig(tier);
  const Icon = config.icon;

  if (variant === 'compact') {
    return (
      <div className={`flex items-center space-x-2 px-3 py-2 rounded-md ${config.bgColor} ${config.borderColor} border`}>
        <Icon className={`w-4 h-4 ${config.color}`} />
        <span className="text-sm font-medium">Tier {tier || '—'}</span>
        <span className={`text-xs ${config.color} font-semibold`}>{config.multiplier}</span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`card ${config.bgColor} ${config.borderColor} border-2`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className={`p-3 rounded-lg ${config.bgColor}`}>
            <Icon className={`w-6 h-6 ${config.color}`} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Credit Tier {tier || '—'}
            </h3>
            <p className="text-sm text-muted-foreground">{config.label}</p>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-2xl font-bold ${config.color}`}>
            {config.multiplier}
          </div>
          <div className="text-xs text-muted-foreground">Leverage</div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">{config.description}</p>
      </div>
    </motion.div>
  );
};

export default CreditScoreDisplay;