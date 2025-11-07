import React from 'react';
import { motion } from 'framer-motion';

const DashboardWidget = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  variant = 'default',
  trend,
  children 
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary/10 border-primary/20';
      case 'accent':
        return 'bg-accent/10 border-accent/20';
      case 'success':
        return 'bg-green-400/10 border-green-400/20';
      case 'warning':
        return 'bg-yellow-400/10 border-yellow-400/20';
      default:
        return 'bg-surface border-border';
    }
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.25 }}
      className={`card ${getVariantStyles()}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            {Icon && <Icon className="w-5 h-5 text-muted-foreground" />}
            <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
          </div>
          
          {value && (
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-foreground">{value}</span>
              {trend && (
                <span className={`text-sm font-medium ${
                  trend.type === 'up' ? 'text-green-400' : 
                  trend.type === 'down' ? 'text-red-400' : 
                  'text-muted-foreground'
                }`}>
                  {trend.value}
                </span>
              )}
            </div>
          )}
          
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>
      </div>
      
      {children && (
        <div className="mt-4 pt-4 border-t border-border">
          {children}
        </div>
      )}
    </motion.div>
  );
};

export default DashboardWidget;