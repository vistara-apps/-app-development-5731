import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import TokenGateGuard from '../components/TokenGateGuard';
import { TrendingUp, Clock, Target, ExternalLink } from 'lucide-react';

const AnalystFeed = () => {
  const [selectedPost, setSelectedPost] = useState<number | null>(null);

  const analystPosts = [
    {
      id: 1,
      analyst: "CryptoWhale",
      avatar: "CW",
      title: "ETH Long Setup - Target $2,400",
      content: "Strong support at $2,200 with bullish divergence on 4H RSI. Entry: $2,220-2,240, Stop: $2,180, Target: $2,400. Risk/Reward: 1:3",
      timestamp: "2 hours ago",
      tags: ["ETH", "Long", "Swing Trade"],
      confidence: 85,
      likes: 234,
      trades: 45
    },
    {
      id: 2,
      analyst: "DefiGuru",
      avatar: "DG",
      title: "MATIC Breakout Incoming",
      content: "Triangle pattern completion on daily chart. Volume increasing. Expecting breakout above $1.20 with target at $1.45. Stop loss at $1.05.",
      timestamp: "4 hours ago",
      tags: ["MATIC", "Breakout", "Layer2"],
      confidence: 78,
      likes: 156,
      trades: 32
    },
    {
      id: 3,
      analyst: "TechAnalyst",
      avatar: "TA",
      title: "BTC Correction Expected",
      content: "Bearish divergence on daily RSI. Expect pullback to $40k-41k zone before next leg up. Good accumulation zone for long-term holders.",
      timestamp: "6 hours ago",
      tags: ["BTC", "Correction", "Accumulation"],
      confidence: 72,
      likes: 89,
      trades: 23
    }
  ];

  const handleTrade = (postId: number) => {
    setSelectedPost(postId);
    // In a real app, this would open a trading interface
    alert(`Opening trade interface for post ${postId}`);
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-gray-900">Exclusive Alpha Feed</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Premium trading insights from verified analysts
        </p>
      </div>

      <TokenGateGuard requiredAccess="Alpha Feed Access" paymentAmount="$10">
        <div className="space-y-6">
          {analystPosts.map((post) => (
            <Card key={post.id} variant="elevated" className="hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                {/* Analyst Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                      {post.avatar}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{post.analyst}</h3>
                      <div className="flex items-center space-x-1 text-sm text-gray-600">
                        <Clock className="w-3 h-3" />
                        <span>{post.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-sm font-medium">
                      {post.confidence}% Confidence
                    </div>
                  </div>
                </div>

                {/* Post Content */}
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">{post.title}</h2>
                  <p className="text-gray-700 leading-relaxed">{post.content}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-sm font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <span>{post.likes} likes</span>
                    <span>{post.trades} trades executed</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                    <Button
                      onClick={() => handleTrade(post.id)}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Target className="w-4 h-4 mr-1" />
                      Execute Trade
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <Button variant="outline">Load More Posts</Button>
        </div>
      </TokenGateGuard>
    </div>
  );
};

export default AnalystFeed;