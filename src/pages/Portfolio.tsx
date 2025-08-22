import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useTokenGating } from '../hooks/useTokenGating';
import { TrendingUp, TrendingDown, DollarSign, BarChart3, Target, Activity } from 'lucide-react';

const Portfolio = () => {
  const { hasAccess } = useTokenGating();
  const [activeTab, setActiveTab] = useState<'trades' | 'predictions'>('trades');

  const portfolioStats = {
    totalPnL: 2345.67,
    totalTrades: 47,
    winRate: 68.5,
    totalPredictions: 23,
    predictionAccuracy: 73.9,
    activePositions: 8
  };

  const tradeHistory = [
    {
      id: 1,
      symbol: "ETH/USDC",
      type: "Long",
      entry: 2150.50,
      exit: 2234.75,
      quantity: 0.5,
      pnl: 42.13,
      date: "2024-01-15",
      status: "Closed"
    },
    {
      id: 2,
      symbol: "MATIC/USDC",
      type: "Short",
      entry: 1.25,
      exit: 1.18,
      quantity: 1000,
      pnl: 70.00,
      date: "2024-01-14",
      status: "Closed"
    },
    {
      id: 3,
      symbol: "BTC/USDC",
      type: "Long",
      entry: 42150.00,
      exit: null,
      quantity: 0.1,
      pnl: -125.50,
      date: "2024-01-13",
      status: "Open"
    }
  ];

  const predictionHistory = [
    {
      id: 1,
      market: "ETH > $3000 by Jan 31",
      position: "YES",
      shares: 10,
      avgPrice: 0.67,
      currentPrice: 0.72,
      pnl: 5.00,
      status: "Active"
    },
    {
      id: 2,
      market: "BTC ETF Approval Q1",
      position: "YES",
      shares: 25,
      avgPrice: 0.78,
      currentPrice: 0.82,
      pnl: 10.00,
      status: "Active"
    },
    {
      id: 3,
      market: "DeFi TVL > $100B",
      position: "NO",
      shares: 15,
      avgPrice: 0.45,
      currentPrice: 0.40,
      pnl: 7.50,
      status: "Resolved - Won"
    }
  ];

  if (!hasAccess) {
    return (
      <div className="text-center py-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">Portfolio</h1>
        <p className="text-xl text-gray-600">Connect your wallet to view your portfolio</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-gray-900">Portfolio Overview</h1>
        <p className="text-xl text-gray-600">
          Track your trading performance and prediction market participation
        </p>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total PnL</p>
              <p className={`text-3xl font-bold ${portfolioStats.totalPnL >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                {portfolioStats.totalPnL >= 0 ? '+' : ''}${portfolioStats.totalPnL.toFixed(2)}
              </p>
            </div>
            <DollarSign className={`w-8 h-8 ${portfolioStats.totalPnL >= 0 ? 'text-green-600' : 'text-red-500'}`} />
          </div>
        </Card>

        <Card variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Win Rate</p>
              <p className="text-3xl font-bold text-blue-600">{portfolioStats.winRate}%</p>
              <p className="text-xs text-gray-600">{portfolioStats.totalTrades} trades</p>
            </div>
            <BarChart3 className="w-8 h-8 text-blue-600" />
          </div>
        </Card>

        <Card variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Prediction Accuracy</p>
              <p className="text-3xl font-bold text-purple-600">{portfolioStats.predictionAccuracy}%</p>
              <p className="text-xs text-gray-600">{portfolioStats.totalPredictions} predictions</p>
            </div>
            <Target className="w-8 h-8 text-purple-600" />
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('trades')}
          className={`pb-4 px-6 font-medium transition-colors ${
            activeTab === 'trades'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Trading History
        </button>
        <button
          onClick={() => setActiveTab('predictions')}
          className={`pb-4 px-6 font-medium transition-colors ${
            activeTab === 'predictions'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Prediction Markets
        </button>
      </div>

      {/* Content */}
      {activeTab === 'trades' && (
        <Card>
          <h2 className="text-2xl font-semibold mb-6">Trading History</h2>
          <div className="space-y-4">
            {tradeHistory.map((trade) => (
              <div key={trade.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-md">
                <div className="flex-1">
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-gray-900">{trade.symbol}</span>
                    <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                      trade.type === 'Long' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {trade.type}
                    </span>
                    <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                      trade.status === 'Open' ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-700'
                    }`}>
                      {trade.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Entry: ${trade.entry} | Exit: {trade.exit ? `$${trade.exit}` : 'Open'} | Qty: {trade.quantity}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${trade.pnl >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {trade.pnl >= 0 ? '+' : ''}${trade.pnl.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-600">{trade.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'predictions' && (
        <Card>
          <h2 className="text-2xl font-semibold mb-6">Prediction Market History</h2>
          <div className="space-y-4">
            {predictionHistory.map((prediction) => (
              <div key={prediction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-md">
                <div className="flex-1">
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-gray-900">{prediction.market}</span>
                    <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                      prediction.position === 'YES' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {prediction.position}
                    </span>
                    <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                      prediction.status.includes('Active') ? 'bg-blue-100 text-blue-700' : 
                      prediction.status.includes('Won') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {prediction.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {prediction.shares} shares @ ${prediction.avgPrice} | Current: ${prediction.currentPrice}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${prediction.pnl >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {prediction.pnl >= 0 ? '+' : ''}${prediction.pnl.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default Portfolio;