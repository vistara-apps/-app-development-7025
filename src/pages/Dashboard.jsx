import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useBranding } from '../contexts/BrandingContext';
import DataDisplayCard from '../components/ui/DataDisplayCard';
import ThemedButton from '../components/ui/ThemedButton';
import { Palette, Building2, TrendingUp, Globe, Users, DollarSign } from 'lucide-react';

const Dashboard = () => {
  const { brandConfig, customFeatures } = useBranding();

  const stats = [
    { label: 'Active Users', value: '2,847', icon: Users, change: '+12%' },
    { label: 'Total Volume', value: '$1.2M', icon: DollarSign, change: '+8.3%' },
    { label: 'Custom Features', value: customFeatures.length, icon: TrendingUp, change: 'N/A' },
    { label: 'Deployments', value: '3', icon: Globe, change: '+1' },
  ];

  const quickActions = [
    {
      title: 'Customize Branding',
      description: 'Update your logo, colors, and brand identity',
      icon: Palette,
      path: '/branding',
      color: 'primary',
    },
    {
      title: 'Preview Interface',
      description: 'See how your branded Aave interface looks',
      icon: Building2,
      path: '/interface',
      color: 'accent',
    },
    {
      title: 'View Leaderboard',
      description: 'Check community performance and engagement',
      icon: TrendingUp,
      path: '/leaderboard',
      color: 'primary',
    },
  ];

  return (
    <div className="container py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-8">
          <h1 className="text-h1 text-text-primary mb-2">
            Welcome back, {brandConfig.brandName}
          </h1>
          <p className="text-text-secondary">
            Manage your branded Aave interface and track your community's DeFi activity.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <DataDisplayCard>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text-secondary text-sm font-medium">{stat.label}</p>
                    <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <stat.icon className="h-8 w-8 text-primary-500" />
                    <span className="text-xs text-green-600 font-medium mt-1">
                      {stat.change}
                    </span>
                  </div>
                </div>
              </DataDisplayCard>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <h2 className="text-h2 text-text-primary mb-6">Quick Actions</h2>
            <div className="grid gap-6">
              {quickActions.map((action, index) => (
                <motion.div
                  key={action.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link to={action.path}>
                    <DataDisplayCard className="hover:shadow-lg transition-shadow cursor-pointer group">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`p-3 rounded-lg bg-${action.color}-50`}>
                            <action.icon className={`h-6 w-6 text-${action.color}-500`} />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-text-primary group-hover:text-primary-600">
                              {action.title}
                            </h3>
                            <p className="text-text-secondary">{action.description}</p>
                          </div>
                        </div>
                        <svg
                          className="h-5 w-5 text-text-secondary group-hover:text-primary-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </DataDisplayCard>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Brand Overview */}
          <div>
            <h2 className="text-h2 text-text-primary mb-6">Brand Overview</h2>
            <DataDisplayCard>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  {brandConfig.logoUrl ? (
                    <img 
                      src={brandConfig.logoUrl} 
                      alt={brandConfig.brandName}
                      className="h-12 w-12 object-contain rounded-lg"
                    />
                  ) : (
                    <div className="h-12 w-12 bg-primary-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">
                        {brandConfig.brandName.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-text-primary">{brandConfig.brandName}</h3>
                    <p className="text-text-secondary text-sm">Brand Identity</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Primary Color</span>
                    <div 
                      className="w-6 h-6 rounded border"
                      style={{ backgroundColor: brandConfig.primaryColor }}
                    />
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Secondary Color</span>
                    <div 
                      className="w-6 h-6 rounded border"
                      style={{ backgroundColor: brandConfig.secondaryColor }}
                    />
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Font Family</span>
                    <span className="text-text-primary font-medium">{brandConfig.fontFamily}</span>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Link to="/branding">
                    <ThemedButton variant="outline" size="sm" className="w-full">
                      Edit Branding
                    </ThemedButton>
                  </Link>
                </div>
              </div>
            </DataDisplayCard>

            {/* Recent Activity */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
              <DataDisplayCard>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Brand colors updated</span>
                    <span className="text-text-secondary">2h ago</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Logo uploaded</span>
                    <span className="text-text-secondary">1d ago</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Interface deployed</span>
                    <span className="text-text-secondary">3d ago</span>
                  </div>
                </div>
              </DataDisplayCard>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;