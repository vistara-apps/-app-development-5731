import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useTokenGating } from '../hooks/useTokenGating';
import { TrendingUp, Target, BarChart3, DollarSign, Users, Activity } from 'lucide-react';

const Dashboard = () => {
  const { hasAccess, isConnected } = useTokenGating();

  const stats = [
    { label: 'Total PnL', value: '+$2,345.67', icon: DollarSign, color: 'text-green-600' },
    { label: 'Active Markets', value: '12', icon: Target, color: 'text-blue-600' },
    { label: 'Trades Executed', value: '47', icon: Activity, color: 'text-purple-600' },
    { label: 'Community Members', value: '1,234', icon: Users, color: 'text-orange-600' },
  ];

  const recentActivity = [
    { type: 'trade', action: 'Bought ETH', amount: '+0.5 ETH', time: '2 hours ago', pnl: '+$125.50' },
    { type: 'prediction', action: 'Predicted BTC > $45k', amount: '10 shares', time: '4 hours ago', pnl: '+$23.40' },
    { type: 'trade', action: 'Sold MATIC', amount: '-1000 MATIC', time: '1 day ago', pnl: '+$87.20' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-gray-900">Welcome to AlphaPulse</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Your exclusive hub for premium trading alpha and community-driven prediction markets
        </p>
        {!isConnected && (
          <Card className="max-w-md mx-auto text-center">
            <p className="text-gray-600 mb-4">Connect your wallet to get started</p>
            <Button variant="outline">Get Started</Button>
          </Card>
        )}
      </div>

      {/* Stats Grid */}
      {isConnected && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} variant="elevated">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      {hasAccess && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center">
            <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Alpha Feed</h3>
            <p className="text-gray-600 mb-6">
              Access exclusive trading insights from top analysts
            </p>
            <Link to="/feed">
              <Button className="w-full">View Feed</Button>
            </Link>
          </Card>

          <Card className="text-center">
            <Target className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Prediction Markets</h3>
            <p className="text-gray-600 mb-6">
              Create and participate in community prediction markets
            </p>
            <Link to="/markets">
              <Button variant="outline" className="w-full">Explore Markets</Button>
            </Link>
          </Card>

          <Card className="text-center">
            <BarChart3 className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Portfolio</h3>
            <p className="text-gray-600 mb-6">
              Track your trading performance and PnL
            </p>
            <Link to="/portfolio">
              <Button variant="ghost" className="w-full">View Portfolio</Button>
            </Link>
          </Card>
        </div>
      )}

      {/* Recent Activity */}
      {hasAccess && (
        <Card>
          <h2 className="text-2xl font-semibold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-md">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.time}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{activity.amount}</p>
                  <p className="text-sm text-green-600">{activity.pnl}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default Dashboard;