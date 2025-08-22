import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PaymentProvider } from './contexts/PaymentContext';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import AnalystFeed from './pages/AnalystFeed';
import PredictionMarkets from './pages/PredictionMarkets';
import Portfolio from './pages/Portfolio';

function App() {
  return (
    <PaymentProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main className="container py-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/feed" element={<AnalystFeed />} />
              <Route path="/markets" element={<PredictionMarkets />} />
              <Route path="/portfolio" element={<Portfolio />} />
            </Routes>
          </main>
        </div>
      </Router>
    </PaymentProvider>
  );
}

export default App;