import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePaymentContext } from '../hooks/usePaymentContext';
import ThemedButton from '../components/ui/ThemedButton';
import DataDisplayCard from '../components/ui/DataDisplayCard';
import { Palette, Building2, TrendingUp, Zap, Shield, Globe } from 'lucide-react';

const Landing = () => {
  const [subscribing, setSubscribing] = useState(false);
  const { createSession } = usePaymentContext();

  const handleSubscribe = async (plan) => {
    setSubscribing(true);
    try {
      const amount = plan === 'basic' ? '$49' : '$199';
      await createSession(amount);
      // Redirect to dashboard after successful payment
      window.location.href = '/dashboard';
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setSubscribing(false);
    }
  };

  const features = [
    {
      icon: Palette,
      title: 'White-Label Branding',
      description: 'Customize colors, logos, fonts, and styling to match your brand perfectly.',
    },
    {
      icon: Building2,
      title: 'Aave Integration',
      description: 'Full Aave v3 protocol integration for deposits, borrows, and yield farming.',
    },
    {
      icon: TrendingUp,
      title: 'Custom Features',
      description: 'Add leaderboards, rewards, and gamification to engage your community.',
    },
    {
      icon: Zap,
      title: 'Fast Deployment',
      description: 'Deploy your branded interface in minutes, not weeks.',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Built on battle-tested infrastructure with enterprise-grade security.',
    },
    {
      icon: Globe,
      title: 'Multi-Chain Support',
      description: 'Support for Ethereum, Polygon, Arbitrum, and more networks.',
    },
  ];

  const plans = [
    {
      name: 'Basic',
      price: '$49',
      period: '/month',
      features: [
        'White-label branding',
        'Logo & color customization',
        'Basic Aave interface',
        'Community support',
        'SSL certificate',
      ],
      popular: false,
    },
    {
      name: 'Pro',
      price: '$199',
      period: '/month',
      features: [
        'Everything in Basic',
        'Custom feature integration',
        'Leaderboards & gamification',
        'Advanced analytics',
        'Priority support',
        'Custom domain',
      ],
      popular: true,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-display text-text-primary mb-6">
              Your Brand, Your Aave Interface
            </h1>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
              Enable your brand and community to access DeFi with a fully customizable, 
              white-label Aave interface. Deploy in minutes, customize everything.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <ThemedButton size="lg" className="w-full sm:w-auto">
                  Get Started Free
                </ThemedButton>
              </Link>
              <Link to="/comparison">
                <ThemedButton variant="outline" size="lg" className="w-full sm:w-auto">
                  View Demo
                </ThemedButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-h1 text-text-primary mb-4">
              Everything you need to launch your DeFi brand
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              From branding to deployment, we provide all the tools you need to create 
              a premium DeFi experience for your community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <DataDisplayCard className="h-full">
                  <feature.icon className="h-12 w-12 text-primary-500 mb-4" />
                  <h3 className="text-h2 text-text-primary mb-2">{feature.title}</h3>
                  <p className="text-text-secondary">{feature.description}</p>
                </DataDisplayCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-h1 text-text-primary mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Choose the plan that fits your needs. Start with our basic plan and 
              upgrade as your community grows.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <DataDisplayCard 
                  className={`relative h-full ${
                    plan.popular ? 'ring-2 ring-primary-500' : ''
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className="text-center mb-6">
                    <h3 className="text-h2 text-text-primary mb-2">{plan.name}</h3>
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-bold text-text-primary">{plan.price}</span>
                      <span className="text-text-secondary ml-1">{plan.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <svg
                          className="h-5 w-5 text-primary-500 mr-3"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <ThemedButton
                    variant={plan.popular ? 'primary' : 'outline'}
                    className="w-full"
                    onClick={() => handleSubscribe(plan.name.toLowerCase())}
                    disabled={subscribing}
                  >
                    {subscribing ? 'Processing...' : `Get ${plan.name}`}
                  </ThemedButton>
                </DataDisplayCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg p-12 text-white"
          >
            <h2 className="text-h1 mb-4">Ready to launch your branded DeFi experience?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join hundreds of brands already using AaveBrandingKit to provide 
              DeFi services to their communities.
            </p>
            <Link to="/dashboard">
              <ThemedButton variant="outline" size="lg" className="bg-white text-primary-500 hover:bg-gray-50">
                Start Building Today
              </ThemedButton>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Landing;