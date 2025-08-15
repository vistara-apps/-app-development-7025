import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useBranding } from '../contexts/BrandingContext';
import DataDisplayCard from '../components/ui/DataDisplayCard';
import ThemedButton from '../components/ui/ThemedButton';
import { TrendingUp, TrendingDown, DollarSign, Shield, Info } from 'lucide-react';

const AaveInterface = () => {
  const { brandConfig } = useBranding();
  const [activeTab, setActiveTab] = useState('supply');

  // Mock Aave data for demonstration
  const markets = [
    {
      asset: 'USDC',
      supplyAPY: '4.21%',
      borrowAPY: '5.67%',
      totalSupplied: '$1.2B',
      totalBorrowed: '$890M',
      liquidity: '$310M',
      icon: '💰',
    },
    {
      asset: 'ETH',
      supplyAPY: '3.45%',
      borrowAPY: '4.89%',
      totalSupplied: '$2.1B',
      totalBorrowed: '$1.5B',
      liquidity: '$600M',
      icon: '⟠',
    },
    {
      asset: 'WBTC',
      supplyAPY: '2.15%',
      borrowAPY: '3.21%',
      totalSupplied: '$450M',
      totalBorrowed: '$320M',
      liquidity: '$130M',
      icon: '₿',
    },
  ];

  const userPositions = [
    {
      asset: 'USDC',
      supplied: '5,000',
      earning: '210.50',
      apy: '4.21%',
    },
    {
      asset: 'ETH',
      borrowed: '2.5',
      paying: '122.25',
      apy: '4.89%',
    },
  ];

  return (
    <div className="container py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Branded Header */}
        <div 
          className="rounded-lg p-6 mb-8 text-white"
          style={{ 
            backgroundColor: brandConfig.primaryColor,
            fontFamily: brandConfig.fontFamily 
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {brandConfig.logoUrl && (
                <img 
                  src={brandConfig.logoUrl} 
                  alt={brandConfig.brandName}
                  className="h-12 w-12 object-contain"
                />
              )}
              <div>
                <h1 className="text-2xl font-bold">{brandConfig.brandName} DeFi</h1>
                <p className="opacity-90">Powered by Aave Protocol</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-75">Total Portfolio Value</p>
              <p className="text-2xl font-bold">$12,847.32</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Interface */}
          <div className="lg:col-span-3">
            {/* Tab Navigation */}
            <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-6">
              {['supply', 'borrow', 'dashboard'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 px-4 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
                    activeTab === tab
                      ? 'bg-white text-primary-600 shadow-sm'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Supply Tab */}
            {activeTab === 'supply' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <DataDisplayCard title="Supply Markets" subtitle="Earn interest on your crypto assets">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-2 font-medium text-text-secondary">Asset</th>
                          <th className="text-left py-3 px-2 font-medium text-text-secondary">APY</th>
                          <th className="text-left py-3 px-2 font-medium text-text-secondary">Total Supplied</th>
                          <th className="text-left py-3 px-2 font-medium text-text-secondary">Liquidity</th>
                          <th className="text-left py-3 px-2 font-medium text-text-secondary">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {markets.map((market) => (
                          <tr key={market.asset} className="border-b hover:bg-gray-50">
                            <td className="py-4 px-2">
                              <div className="flex items-center space-x-3">
                                <span className="text-2xl">{market.icon}</span>
                                <span className="font-medium">{market.asset}</span>
                              </div>
                            </td>
                            <td className="py-4 px-2">
                              <div className="flex items-center space-x-1">
                                <TrendingUp size={16} className="text-green-500" />
                                <span className="text-green-600 font-medium">{market.supplyAPY}</span>
                              </div>
                            </td>
                            <td className="py-4 px-2 text-text-secondary">{market.totalSupplied}</td>
                            <td className="py-4 px-2 text-text-secondary">{market.liquidity}</td>
                            <td className="py-4 px-2">
                              <ThemedButton size="sm">Supply</ThemedButton>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </DataDisplayCard>
              </motion.div>
            )}

            {/* Borrow Tab */}
            {activeTab === 'borrow' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <DataDisplayCard title="Borrow Markets" subtitle="Borrow assets using your supplied collateral">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-2 font-medium text-text-secondary">Asset</th>
                          <th className="text-left py-3 px-2 font-medium text-text-secondary">APY</th>
                          <th className="text-left py-3 px-2 font-medium text-text-secondary">Total Borrowed</th>
                          <th className="text-left py-3 px-2 font-medium text-text-secondary">Available</th>
                          <th className="text-left py-3 px-2 font-medium text-text-secondary">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {markets.map((market) => (
                          <tr key={market.asset} className="border-b hover:bg-gray-50">
                            <td className="py-4 px-2">
                              <div className="flex items-center space-x-3">
                                <span className="text-2xl">{market.icon}</span>
                                <span className="font-medium">{market.asset}</span>
                              </div>
                            </td>
                            <td className="py-4 px-2">
                              <div className="flex items-center space-x-1">
                                <TrendingDown size={16} className="text-red-500" />
                                <span className="text-red-600 font-medium">{market.borrowAPY}</span>
                              </div>
                            </td>
                            <td className="py-4 px-2 text-text-secondary">{market.totalBorrowed}</td>
                            <td className="py-4 px-2 text-text-secondary">{market.liquidity}</td>
                            <td className="py-4 px-2">
                              <ThemedButton variant="secondary" size="sm">Borrow</ThemedButton>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </DataDisplayCard>
              </motion.div>
            )}

            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <DataDisplayCard title="Your Positions" subtitle="Overview of your supply and borrow positions">
                  <div className="space-y-4">
                    {userPositions.map((position, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="text-2xl">
                            {markets.find(m => m.asset === position.asset)?.icon}
                          </div>
                          <div>
                            <p className="font-medium">{position.asset}</p>
                            <p className="text-sm text-text-secondary">
                              {position.supplied ? 'Supplied' : 'Borrowed'}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">
                            {position.supplied || position.borrowed} {position.asset}
                          </p>
                          <p className="text-sm text-green-600">
                            {position.supplied ? 'Earning' : 'Paying'} ${position.earning || position.paying}/year
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </DataDisplayCard>

                <div className="grid md:grid-cols-2 gap-6">
                  <DataDisplayCard title="Health Factor">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-3xl font-bold text-green-600">2.4</p>
                        <p className="text-sm text-text-secondary">Good</p>
                      </div>
                      <Shield className="h-12 w-12 text-green-500" />
                    </div>
                  </DataDisplayCard>

                  <DataDisplayCard title="Net Worth">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-3xl font-bold text-text-primary">$12,847</p>
                        <p className="text-sm text-green-600">+$234 (1.8%)</p>
                      </div>
                      <DollarSign className="h-12 w-12 text-primary-500" />
                    </div>
                  </DataDisplayCard>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Market Overview */}
            <DataDisplayCard title="Market Overview">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Total Value Locked</span>
                  <span className="font-medium">$8.2B</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Total Borrowed</span>
                  <span className="font-medium">$5.7B</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Available Liquidity</span>
                  <span className="font-medium">$2.5B</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Active Users</span>
                  <span className="font-medium">487K</span>
                </div>
              </div>
            </DataDisplayCard>

            {/* Quick Actions */}
            <DataDisplayCard title="Quick Actions">
              <div className="space-y-3">
                <ThemedButton className="w-full" size="sm">
                  Supply USDC
                </ThemedButton>
                <ThemedButton variant="secondary" className="w-full" size="sm">
                  Borrow ETH
                </ThemedButton>
                <ThemedButton variant="outline" className="w-full" size="sm">
                  Claim Rewards
                </ThemedButton>
              </div>
            </DataDisplayCard>

            {/* Information */}
            <DataDisplayCard>
              <div className="flex items-start space-x-3">
                <Info className="h-5 w-5 text-primary-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    Branded Experience
                  </p>
                  <p className="text-xs text-text-secondary mt-1">
                    This interface has been customized for {brandConfig.brandName}. 
                    All DeFi operations are powered by the Aave protocol.
                  </p>
                </div>
              </div>
            </DataDisplayCard>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AaveInterface;