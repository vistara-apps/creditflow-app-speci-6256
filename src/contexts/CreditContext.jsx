import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAccount } from 'wagmi';

const CreditContext = createContext();

export const useCreditContext = () => {
  const context = useContext(CreditContext);
  if (!context) {
    throw new Error('useCreditContext must be used within a CreditProvider');
  }
  return context;
};

export const CreditProvider = ({ children }) => {
  const { address, isConnected } = useAccount();
  const [creditTier, setCreditTier] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [lastAssessment, setLastAssessment] = useState(null);

  // Mock credit assessment function
  const assessCreditScore = async (walletAddress) => {
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock credit assessment logic based on wallet address
      const addressHash = walletAddress.toLowerCase();
      const lastChar = addressHash.slice(-1);
      
      let tier;
      if (['0', '1', '2', '3'].includes(lastChar)) {
        tier = 'A';
      } else if (['4', '5', '6', '7'].includes(lastChar)) {
        tier = 'B';
      } else {
        tier = 'C';
      }
      
      setCreditTier(tier);
      setLastAssessment(new Date().toISOString());
      
      return tier;
    } catch (error) {
      console.error('Credit assessment failed:', error);
      setCreditTier(null);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-assess credit when wallet connects
  useEffect(() => {
    if (isConnected && address && !creditTier) {
      assessCreditScore(address);
    } else if (!isConnected) {
      setCreditTier(null);
      setLastAssessment(null);
    }
  }, [isConnected, address]);

  const refreshCreditScore = () => {
    if (address) {
      return assessCreditScore(address);
    }
  };

  const getBorrowingPower = (collateralAmount) => {
    if (!creditTier || !collateralAmount) return 0;
    
    const multipliers = { A: 1.4, B: 1.2, C: 1.1 };
    return collateralAmount * multipliers[creditTier];
  };

  const value = {
    creditTier,
    isLoading,
    lastAssessment,
    assessCreditScore,
    refreshCreditScore,
    getBorrowingPower,
  };

  return (
    <CreditContext.Provider value={value}>
      {children}
    </CreditContext.Provider>
  );
};