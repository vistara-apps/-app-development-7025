import React, { useState } from 'react';
import { motion } from 'framer-motion';
import OpenAI from 'openai';
import DataDisplayCard from '../components/ui/DataDisplayCard';
import ThemedButton from '../components/ui/ThemedButton';
import { TrendingUp, DollarSign, Calculator, Sparkles, Building, Coins } from 'lucide-react';

const ComparisonMicrosite = () => {
  const [amount, setAmount] = useState(10000);
  const [timeframe, setTimeframe] = useState(12);
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(false);

  // Mock bank rates - in production, these would come from an API
  const bankRates = {
    savings: 0.45, // 0.45% APY
    cd: 1.2, // 1.2% APY for 12-month CD
    moneyMarket: 0.85, // 0.85% APY
  };

  // Mock Aave rates - in production, these would come from Aave API
  const aaveRates = {
    usdc: 4.21,
    usdt: 3.89,
    dai: 4.05,
  };

  const calculateReturns = (principal, rate, months) => {
    const monthlyRate = rate / 100 / 12;
    return principal * Math.pow(1 + monthlyRate, months) - principal;
  };

  const generateAIComparison = async () => {
    if (!amount || !timeframe) return;

    setLoading(true);
    try {
      const openai = new OpenAI({
        apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
        baseURL: "https://openrouter.ai/api/v1",
        dangerouslyAllowBrowser: true,
      });

      const bankReturn = calculateReturns(amount, bankRates.savings, timeframe);
      const aaveReturn = calculateReturns(amount, aaveRates.usdc, timeframe);
      const difference = aaveReturn - bankReturn;

      const prompt = `Create a concise, compelling comparison between traditional banking and Aave DeFi for someone investing $${amount.toLocaleString()} for ${timeframe} months. 

      Key data:
      - Bank savings return: $${bankReturn.toFixed(2)} (${bankRates.savings}% APY)
      - Aave USDC return: $${aaveReturn.toFixed(2)} (${aaveRates.usdc}% APY)
      - Additional earnings with Aave: $${difference.toFixed(2)}

      Focus on the financial benefits, explain why DeFi yields are higher, and address common concerns about safety. Keep it under 150 words and make it engaging for someone new to DeFi.`;

      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 200,
      });

      setComparison({
        text: response.choices[0].message.content,
        bankReturn,
        aaveReturn,
        difference,
      });
    } catch (error) {
      console.error('AI comparison failed:', error);
      // Fallback to static comparison
      const bankReturn = calculateReturns(amount, bankRates.savings, timeframe);
      const aaveReturn = calculateReturns(amount, aaveRates.usdc, timeframe);
      const difference = aaveReturn - bankReturn;
      
      setComparison({
        text: `With Aave, your $${amount.toLocaleString()} could earn significantly more than traditional banking. While banks offer minimal returns due to overhead costs and conservative lending, Aave connects you directly to a decentralized lending market where supply and demand determine rates. The protocol's efficiency and global accessibility create higher yields. Your funds remain secure through battle-tested smart contracts and over-collateralized loans.`,
        bankReturn,
        aaveReturn,
        difference,
      });
    } finally {
      setLoading(false);
    }
  };

  const presetAmounts = [1000, 5000, 10000, 25000, 50000, 100000];
  const presetTimeframes = [3, 6, 12, 24, 36];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50">
      <div className="container py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <div className="inline-flex items-center space-x-3 bg-white rounded-full px-6 py-3 shadow-lg">
                <Building className="h-8 w-8 text-gray-600" />
                <span className="text-2xl">vs</span>
                <Coins className="h-8 w-8 text-primary-500" />
              </div>
            </motion.div>
            
            <h1 className="text-display text-text-primary mb-4">
              Aave vs Traditional Banks
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Discover how much more your money could earn with DeFi. 
              Compare real returns and see why millions are making the switch.
            </p>
          </div>

          {/* Calculator */}
          <DataDisplayCard className="mb-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-h2 text-text-primary mb-4 flex items-center">
                  <Calculator className="h-6 w-6 mr-2" />
                  Calculate Your Returns
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Investment Amount
                    </label>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-2xl">$</span>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        className="flex-1 text-2xl font-bold border-0 focus:outline-none focus:ring-0 bg-transparent"
                        placeholder="10,000"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {presetAmounts.map((preset) => (
                        <button
                          key={preset}
                          onClick={() => setAmount(preset)}
                          className={`px-3 py-1 text-sm rounded-md transition-colors ${
                            amount === preset
                              ? 'bg-primary-500 text-white'
                              : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                          }`}
                        >
                          ${preset.toLocaleString()}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Time Period (months)
                    </label>
                    <div className="flex items-center space-x-2 mb-2">
                      <input
                        type="number"
                        value={timeframe}
                        onChange={(e) => setTimeframe(Number(e.target.value))}
                        className="w-20 text-xl font-bold border-0 focus:outline-none focus:ring-0 bg-transparent"
                        min="1"
                        max="60"
                      />
                      <span className="text-text-secondary">months</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {presetTimeframes.map((preset) => (
                        <button
                          key={preset}
                          onClick={() => setTimeframe(preset)}
                          className={`px-3 py-1 text-sm rounded-md transition-colors ${
                            timeframe === preset
                              ? 'bg-primary-500 text-white'
                              : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                          }`}
                        >
                          {preset}m
                        </button>
                      ))}
                    </div>
                  </div>

                  <ThemedButton
                    onClick={generateAIComparison}
                    disabled={loading || !amount || !timeframe}
                    className="w-full"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Calculating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 mr-2" />
                        Compare Returns
                      </>
                    )}
                  </ThemedButton>
                </div>
              </div>

              {/* Quick Preview */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-text-primary mb-4">Quick Preview</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-white rounded border">
                    <div className="flex items-center space-x-2">
                      <Building className="h-5 w-5 text-gray-500" />
                      <span>Traditional Bank</span>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${calculateReturns(amount, bankRates.savings, timeframe).toFixed(2)}</p>
                      <p className="text-sm text-text-secondary">{bankRates.savings}% APY</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-primary-50 rounded border border-primary-200">
                    <div className="flex items-center space-x-2">
                      <Coins className="h-5 w-5 text-primary-500" />
                      <span className="text-primary-700">Aave Protocol</span>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-primary-700">
                        ${calculateReturns(amount, aaveRates.usdc, timeframe).toFixed(2)}
                      </p>
                      <p className="text-sm text-primary-600">{aaveRates.usdc}% APY</p>
                    </div>
                  </div>

                  <div className="text-center p-3 bg-green-50 rounded border border-green-200">
                    <p className="text-sm text-green-700">Extra earnings with Aave</p>
                    <p className="text-xl font-bold text-green-800">
                      +${(calculateReturns(amount, aaveRates.usdc, timeframe) - 
                           calculateReturns(amount, bankRates.savings, timeframe)).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </DataDisplayCard>

          {/* Results */}
          {comparison && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <DataDisplayCard className="mb-8">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Traditional Banking */}
                  <div className="text-center p-6 bg-gray-50 rounded-lg">
                    <Building className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Traditional Bank</h3>
                    <p className="text-3xl font-bold text-gray-700 mb-1">
                      ${comparison.bankReturn.toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-500">Interest earned</p>
                    <p className="text-xs text-gray-400 mt-2">{bankRates.savings}% APY</p>
                  </div>

                  {/* VS */}
                  <div className="flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-2">
                        VS
                      </div>
                      <p className="text-sm text-text-secondary">
                        {((comparison.difference / comparison.bankReturn) * 100).toFixed(0)}%
                        <br />more with Aave
                      </p>
                    </div>
                  </div>

                  {/* Aave */}
                  <div className="text-center p-6 bg-primary-50 rounded-lg border border-primary-200">
                    <Coins className="h-12 w-12 text-primary-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2 text-primary-700">Aave Protocol</h3>
                    <p className="text-3xl font-bold text-primary-700 mb-1">
                      ${comparison.aaveReturn.toFixed(2)}
                    </p>
                    <p className="text-sm text-primary-600">Interest earned</p>
                    <p className="text-xs text-primary-500 mt-2">{aaveRates.usdc}% APY</p>
                  </div>
                </div>

                {/* AI Analysis */}
                <div className="mt-8 p-6 bg-gradient-to-r from-accent-50 to-primary-50 rounded-lg border">
                  <div className="flex items-start space-x-3">
                    <Sparkles className="h-6 w-6 text-accent-500 mt-1" />
                    <div>
                      <h4 className="font-semibold text-text-primary mb-2">AI Analysis</h4>
                      <p className="text-text-secondary leading-relaxed">{comparison.text}</p>
                    </div>
                  </div>
                </div>
              </DataDisplayCard>
            </motion.div>
          )}

          {/* Features Comparison */}
          <DataDisplayCard title="Feature Comparison" className="mb-8">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-2 font-medium text-text-secondary">Feature</th>
                    <th className="text-center py-3 px-2 font-medium text-text-secondary">Traditional Bank</th>
                    <th className="text-center py-3 px-2 font-medium text-text-secondary">Aave Protocol</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b">
                    <td className="py-3 px-2 font-medium">Interest Rates</td>
                    <td className="py-3 px-2 text-center text-red-600">0.45% APY</td>
                    <td className="py-3 px-2 text-center text-green-600">4.21% APY</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-2 font-medium">Accessibility</td>
                    <td className="py-3 px-2 text-center">Business hours</td>
                    <td className="py-3 px-2 text-center text-green-600">24/7 global</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-2 font-medium">Minimum Deposit</td>
                    <td className="py-3 px-2 text-center">$100-$2,500</td>
                    <td className="py-3 px-2 text-center text-green-600">No minimum</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-2 font-medium">Liquidity</td>
                    <td className="py-3 px-2 text-center">Locked terms</td>
                    <td className="py-3 px-2 text-center text-green-600">Instant withdrawal</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-2 font-medium">Transparency</td>
                    <td className="py-3 px-2 text-center">Limited</td>
                    <td className="py-3 px-2 text-center text-green-600">Fully transparent</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </DataDisplayCard>

          {/* Call to Action */}
          <div className="text-center">
            <DataDisplayCard className="bg-gradient-to-r from-primary-500 to-accent-500 text-white border-0">
              <div className="max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold mb-4">Ready to make the switch?</h3>
                <p className="text-lg opacity-90 mb-6">
                  Join millions who have discovered the power of decentralized finance. 
                  Start earning higher yields today with Aave.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <ThemedButton variant="outline" size="lg" className="bg-white text-primary-500 hover:bg-gray-50">
                    Learn More About Aave
                  </ThemedButton>
                  <ThemedButton variant="secondary" size="lg">
                    Get Started Now
                  </ThemedButton>
                </div>
              </div>
            </DataDisplayCard>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ComparisonMicrosite;