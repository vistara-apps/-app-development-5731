import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import TokenGateGuard from '../components/TokenGateGuard';
import { Plus, TrendingUp, TrendingDown, Clock, Users, DollarSign } from 'lucide-react';

const PredictionMarkets = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);

  const markets = [
    {
      id: 1,
      question: "Will ETH reach $3,000 by end of January 2024?",
      description: "Ethereum price prediction based on current market trends and upcoming developments.",
      yesPrice: 0.67,
      noPrice: 0.33,
      totalVolume: 2450,
      participants: 156,
      endDate: "Jan 31, 2024",
      category: "Crypto",
      trending: true
    },
    {
      id: 2,
      question: "Will Bitcoin ETF be approved in Q1 2024?",
      description: "SEC decision on spot Bitcoin ETF applications from major financial institutions.",
      yesPrice: 0.82,
      noPrice: 0.18,
      totalVolume: 5670,
      participants: 234,
      endDate: "Mar 31, 2024",
      category: "Regulation",
      trending: false
    },
    {
      id: 3,
      question: "Will MATIC rebrand successfully boost adoption?",
      description: "Impact of Polygon's rebrand to POL token on ecosystem growth and usage metrics.",
      yesPrice: 0.45,
      noPrice: 0.55,
      totalVolume: 1230,
      participants: 89,
      endDate: "Feb 15, 2024",
      category: "DeFi",
      trending: true
    }
  ];

  const handleCreateMarket = () => {
    setShowCreateModal(true);
  };

  const handleTrade = (marketId: number, outcome: 'yes' | 'no') => {
    alert(`Trading ${outcome} on market ${marketId}`);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold text-gray-900">Prediction Markets</h1>
          <p className="text-xl text-gray-600 mt-4">
            Community-driven predictions on crypto events
          </p>
        </div>
        <Button onClick={handleCreateMarket} className="bg-green-600 hover:bg-green-700">
          <Plus className="w-4 h-4 mr-1" />
          Create Market
        </Button>
      </div>

      <TokenGateGuard requiredAccess="Prediction Markets" paymentAmount="$3">
        <div className="space-y-6">
          {/* Market Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Total Volume</p>
                  <p className="text-2xl font-bold text-blue-600">$45,230</p>
                </div>
                <DollarSign className="w-8 h-8 text-blue-600" />
              </div>
            </Card>
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Active Markets</p>
                  <p className="text-2xl font-bold text-green-600">12</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </Card>
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Total Participants</p>
                  <p className="text-2xl font-bold text-purple-600">1,456</p>
                </div>
                <Users className="w-8 h-8 text-purple-600" />
              </div>
            </Card>
          </div>

          {/* Markets List */}
          <div className="space-y-6">
            {markets.map((market) => (
              <Card key={market.id} variant="elevated">
                <div className="space-y-6">
                  {/* Market Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-sm font-medium">
                          {market.category}
                        </span>
                        {market.trending && (
                          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-sm font-medium flex items-center">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            Trending
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{market.question}</h3>
                      <p className="text-gray-600">{market.description}</p>
                    </div>
                  </div>

                  {/* Market Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Volume</p>
                      <p className="font-semibold text-gray-900">${market.totalVolume}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Participants</p>
                      <p className="font-semibold text-gray-900">{market.participants}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Ends</p>
                      <p className="font-semibold text-gray-900">{market.endDate}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Status</p>
                      <p className="font-semibold text-green-600">Active</p>
                    </div>
                  </div>

                  {/* Trading Interface */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card variant="transparent" className="bg-green-50">
                      <div className="text-center space-y-2">
                        <div className="flex items-center justify-center space-x-1">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          <span className="font-semibold text-green-600">YES</span>
                        </div>
                        <p className="text-2xl font-bold text-green-600">${market.yesPrice.toFixed(2)}</p>
                        <p className="text-sm text-gray-600">per share</p>
                        <Button
                          onClick={() => handleTrade(market.id, 'yes')}
                          className="w-full bg-green-600 hover:bg-green-700"
                        >
                          Buy YES
                        </Button>
                      </div>
                    </Card>
                    <Card variant="transparent" className="bg-red-50">
                      <div className="text-center space-y-2">
                        <div className="flex items-center justify-center space-x-1">
                          <TrendingDown className="w-4 h-4 text-red-500" />
                          <span className="font-semibold text-red-500">NO</span>
                        </div>
                        <p className="text-2xl font-bold text-red-500">${market.noPrice.toFixed(2)}</p>
                        <p className="text-sm text-gray-600">per share</p>
                        <Button
                          onClick={() => handleTrade(market.id, 'no')}
                          variant="destructive"
                          className="w-full"
                        >
                          Buy NO
                        </Button>
                      </div>
                    </Card>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </TokenGateGuard>
    </div>
  );
};

export default PredictionMarkets;