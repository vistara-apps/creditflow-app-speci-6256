import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import AppShell from './components/AppShell';
import Dashboard from './pages/Dashboard';
import Borrow from './pages/Borrow';
import Lend from './pages/Lend';
import { CreditProvider } from './contexts/CreditContext';
import { LoanProvider } from './contexts/LoanContext';

function App() {
  return (
    <CreditProvider>
      <LoanProvider>
        <Router>
          <div className="min-h-screen bg-bg">
            <AppShell>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
              >
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/borrow" element={<Borrow />} />
                  <Route path="/lend" element={<Lend />} />
                </Routes>
              </motion.div>
            </AppShell>
          </div>
        </Router>
      </LoanProvider>
    </CreditProvider>
  );
}

export default App;