import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useBranding } from '../contexts/BrandingContext';
import DataDisplayCard from '../components/ui/DataDisplayCard';
import ThemedButton from '../components/ui/ThemedButton';
import { Trophy, Medal, Award, TrendingUp, Users, Target } from 'lucide-react';

const Leaderboard = () => {
  const { brandConfig } = useBranding();
  const [activeMetric, setActiveMetric] = useState('totalSupplied');

  const metrics = [
    { id: 'totalSupplied', label: 'Total Supplied', icon: TrendingUp },
    { id: 'interestEarned', label: 'Interest Earned', icon: Award },
    { id: 'transactions', label: 'Transactions', icon: Target },
  ];

  // Mock leaderboard data
  const leaderboardData = {
    totalSupplied: [
      { rank: 1, user: 'CryptoWhale', value: '$125,000', growth: '+12.3%', avatar: '🐋' },
      { rank: 2, user: 'DeFiMaster', value: '$98,500', growth: '+8.7%', avatar: '👑' },
      { rank: 3, user: 'YieldFarmer', value: '$87,200', growth: '+15.2%', avatar: '🌾' },
      { rank: 4, user: 'AaveAddict', value: '$76,800', growth: '+6.4%', avatar: '💎' },
      { rank: 5, user: 'LiquidityPro', value: '$65,400', growth: '+9.1%', avatar: '💰' },
      { rank: 6, user: 'SupplyKing', value: '$54,200', growth: '+11.8%', avatar: '👸' },
      { rank: 7, user: 'DegenTrader', value: '$48,900', growth: '+7.3%', avatar: '🚀' },
      { rank: 8, user: 'HodlHero', value: '$42,100', growth: '+5.9%', avatar: '🦸' },
    ],
    interestEarned: [
      { rank: 1, user: 'InterestGuru', value: '$5,240', growth: '+18.5%', avatar: '🧙' },
      { rank: 2, user: 'YieldMaster', value: '$4,890', growth: '+14.2%', avatar: '⚡' },
      { rank: 3, user: 'EarnBot', value: '$4,650', growth: '+16.7%', avatar: '🤖' },
      { rank: 4, user: 'PassiveKing', value: '$4,320', growth: '+12.1%', avatar: '👑' },
      { rank: 5, user: 'APYChaser', value: '$3,980', growth: '+13.4%', avatar: '🏃' },
      { rank: 6, user: 'CompoundFan', value: '$3,750', growth: '+10.8%', avatar: '💫' },
      { rank: 7, user: 'YieldNinja', value: '$3,420', growth: '+15.3%', avatar: '🥷' },
      { rank: 8, user: 'RewardHunter', value: '$3,180', growth: '+11.6%', avatar: '🎯' },
    ],
    transactions: [
      { rank: 1, user: 'TxMachine', value: '1,247', growth: '+23.4%', avatar: '⚙️' },
      { rank: 2, user: 'ActiveTrader', value: '1,156', growth: '+19.8%', avatar: '📈' },
      { rank: 3, user: 'FastFingers', value: '1,089', growth: '+21.2%', avatar: '💨' },
      { rank: 4, user: 'BusyBee', value: '987', growth: '+17.5%', avatar: '🐝' },
      { rank: 5, user: 'NonStopDeFi', value: '923', growth: '+20.1%', avatar: '🔄' },
      { rank: 6, user: 'ClickMaster', value: '876', growth: '+16.3%', avatar: '🖱️' },
      { rank: 7, user: 'TradingBot', value: '834', growth: '+18.7%', avatar: '🤖' },
      { rank: 8, user: 'SpeedDemon', value: '798', growth: '+22.9%', avatar: '👹' },
    ],
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-orange-500" />;
      default:
        return <span className="h-6 w-6 flex items-center justify-center text-text-secondary font-bold">#{rank}</span>;
    }
  };

  const getPositionStyle = (rank) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200';
      case 2:
        return 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200';
      case 3:
        return 'bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200';
      default:
        return 'bg-white border-gray-200 hover:bg-gray-50';
    }
  };

  return (
    <div className="container py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div 
          className="rounded-lg p-6 mb-8 text-white"
          style={{ 
            backgroundColor: brandConfig.primaryColor,
            fontFamily: brandConfig.fontFamily 
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Trophy className="h-12 w-12" />
              <div>
                <h1 className="text-2xl font-bold">{brandConfig.brandName} Leaderboard</h1>
                <p className="opacity-90">Community performance and achievements</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-75">Active Users</p>
              <p className="text-2xl font-bold">2,847</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Leaderboard */}
          <div className="lg:col-span-3">
            {/* Metric Selection */}
            <div className="flex flex-wrap gap-2 mb-6">
              {metrics.map((metric) => (
                <button
                  key={metric.id}
                  onClick={() => setActiveMetric(metric.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    activeMetric === metric.id
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                  }`}
                >
                  <metric.icon size={16} />
                  <span>{metric.label}</span>
                </button>
              ))}
            </div>

            {/* Leaderboard Table */}
            <DataDisplayCard variant="leaderboard">
              <div className="space-y-2">
                {leaderboardData[activeMetric].map((entry, index) => (
                  <motion.div
                    key={entry.user}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${getPositionStyle(entry.rank)}`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-8">
                        {getRankIcon(entry.rank)}
                      </div>
                      <div className="text-2xl">{entry.avatar}</div>
                      <div>
                        <p className="font-medium text-text-primary">{entry.user}</p>
                        <p className="text-sm text-text-secondary">
                          Rank #{entry.rank}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-bold text-text-primary">{entry.value}</p>
                      <p className="text-sm text-green-600">{entry.growth}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </DataDisplayCard>

            {/* Load More */}
            <div className="text-center mt-6">
              <ThemedButton variant="outline">
                Load More Rankings
              </ThemedButton>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* User Stats */}
            <DataDisplayCard title="Your Stats">
              <div className="space-y-4">
                <div className="text-center p-4 bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg">
                  <div className="text-3xl mb-2">🏆</div>
                  <p className="text-2xl font-bold text-primary-600">#47</p>
                  <p className="text-sm text-text-secondary">Your Current Rank</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Total Supplied</span>
                    <span className="font-medium">$8,420</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Interest Earned</span>
                    <span className="font-medium">$342</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Transactions</span>
                    <span className="font-medium">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Days Active</span>
                    <span className="font-medium">89</span>
                  </div>
                </div>
              </div>
            </DataDisplayCard>

            {/* Achievements */}
            <DataDisplayCard title="Recent Achievements">
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                  <Trophy className="h-8 w-8 text-yellow-500" />
                  <div>
                    <p className="font-medium text-sm">First Supply</p>
                    <p className="text-xs text-text-secondary">Made your first deposit</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                  <Medal className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="font-medium text-sm">Steady Earner</p>
                    <p className="text-xs text-text-secondary">30 days of earning interest</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <Award className="h-8 w-8 text-green-500" />
                  <div>
                    <p className="font-medium text-sm">High Roller</p>
                    <p className="text-xs text-text-secondary">Supplied over $5,000</p>
                  </div>
                </div>
              </div>
            </DataDisplayCard>

            {/* Community Stats */}
            <DataDisplayCard title="Community Stats">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Total Members</span>
                  <span className="font-medium">2,847</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Active This Week</span>
                  <span className="font-medium">1,234</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Total TVL</span>
                  <span className="font-medium">$8.2M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Avg. Growth</span>
                  <span className="font-medium text-green-600">+14.2%</span>
                </div>
              </div>
            </DataDisplayCard>

            {/* Share */}
            <DataDisplayCard>
              <div className="text-center space-y-3">
                <Users className="h-8 w-8 text-primary-500 mx-auto" />
                <p className="text-sm font-medium">Share Your Achievement</p>
                <ThemedButton size="sm" className="w-full">
                  Share Ranking
                </ThemedButton>
              </div>
            </DataDisplayCard>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Leaderboard;