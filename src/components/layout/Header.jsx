import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useBranding } from '../../contexts/BrandingContext';
import { Palette, BarChart3, Building2, TrendingUp } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  const { brandConfig } = useBranding();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
    { path: '/branding', label: 'Branding', icon: Palette },
    { path: '/interface', label: 'Interface', icon: Building2 },
    { path: '/leaderboard', label: 'Leaderboard', icon: TrendingUp },
  ];

  return (
    <header className="bg-surface border-b border-gray-200 shadow-sm">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              {brandConfig.logoUrl ? (
                <img 
                  src={brandConfig.logoUrl} 
                  alt={brandConfig.brandName}
                  className="h-8 w-8 object-contain"
                />
              ) : (
                <div className="h-8 w-8 bg-primary-500 rounded-md flex items-center justify-center">
                  <span className="text-white font-bold text-sm">A</span>
                </div>
              )}
              <span className="text-h2 text-text-primary font-semibold">
                {brandConfig.brandName || 'AaveBrandingKit'}
              </span>
            </Link>

            <nav className="hidden md:flex space-x-6">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === path
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                  }`}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;