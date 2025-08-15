import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useBranding } from '../contexts/BrandingContext';
import ConfigurationPanel from '../components/ui/ConfigurationPanel';
import ThemedButton from '../components/ui/ThemedButton';
import DataDisplayCard from '../components/ui/DataDisplayCard';
import { Upload, Palette, Type, Code, Eye } from 'lucide-react';

const BrandingConfig = () => {
  const { brandConfig, updateBrandConfig, setIsPreviewMode } = useBranding();
  const [activeTab, setActiveTab] = useState('basic');

  const handleInputChange = (field, value) => {
    updateBrandConfig({ [field]: value });
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        updateBrandConfig({ logoUrl: e.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const tabs = [
    { id: 'basic', label: 'Basic Branding', icon: Palette },
    { id: 'typography', label: 'Typography', icon: Type },
    { id: 'advanced', label: 'Advanced CSS', icon: Code },
  ];

  const fontOptions = [
    'Inter',
    'Roboto',
    'Poppins',
    'Montserrat',
    'Open Sans',
    'Lato',
    'Source Sans Pro',
  ];

  return (
    <div className="container py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-8">
          <h1 className="text-h1 text-text-primary mb-2">Brand Configuration</h1>
          <p className="text-text-secondary">
            Customize your Aave interface to match your brand identity perfectly.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Configuration Panels */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tab Navigation */}
            <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-white text-primary-600 shadow-sm'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <tab.icon size={16} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Basic Branding Tab */}
            {activeTab === 'basic' && (
              <ConfigurationPanel variant="branding" title="Basic Branding">
                {/* Brand Name */}
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Brand Name
                  </label>
                  <input
                    type="text"
                    value={brandConfig.brandName}
                    onChange={(e) => handleInputChange('brandName', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter your brand name"
                  />
                </div>

                {/* Logo Upload */}
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Brand Logo
                  </label>
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="logo-upload"
                      />
                      <label
                        htmlFor="logo-upload"
                        className="flex items-center justify-center w-full px-4 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50"
                      >
                        <Upload size={16} className="mr-2" />
                        Upload Logo
                      </label>
                    </div>
                    {brandConfig.logoUrl && (
                      <img
                        src={brandConfig.logoUrl}
                        alt="Brand Logo"
                        className="h-12 w-12 object-contain border rounded"
                      />
                    )}
                  </div>
                </div>

                {/* Color Scheme */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Primary Color
                    </label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={brandConfig.primaryColor.includes('hsl') 
                          ? '#3b82f6' 
                          : brandConfig.primaryColor
                        }
                        onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                        className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={brandConfig.primaryColor}
                        onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="hsl(220 85% 55%)"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Secondary Color
                    </label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={brandConfig.secondaryColor.includes('hsl') 
                          ? '#ec4899' 
                          : brandConfig.secondaryColor
                        }
                        onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                        className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={brandConfig.secondaryColor}
                        onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="hsl(330 85% 55%)"
                      />
                    </div>
                  </div>
                </div>
              </ConfigurationPanel>
            )}

            {/* Typography Tab */}
            {activeTab === 'typography' && (
              <ConfigurationPanel variant="branding" title="Typography">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Font Family
                  </label>
                  <select
                    value={brandConfig.fontFamily}
                    onChange={(e) => handleInputChange('fontFamily', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    {fontOptions.map((font) => (
                      <option key={font} value={font}>
                        {font}
                      </option>
                    ))}
                  </select>
                  <p className="text-sm text-text-secondary mt-1">
                    Choose a font that matches your brand identity
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Font Preview
                  </label>
                  <DataDisplayCard>
                    <div style={{ fontFamily: brandConfig.fontFamily }}>
                      <h3 className="text-2xl font-bold mb-2">Sample Heading</h3>
                      <p className="text-base">
                        This is how your chosen font will look in the interface. 
                        Make sure it's readable and matches your brand style.
                      </p>
                    </div>
                  </DataDisplayCard>
                </div>
              </ConfigurationPanel>
            )}

            {/* Advanced CSS Tab */}
            {activeTab === 'advanced' && (
              <ConfigurationPanel variant="branding" title="Advanced CSS">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Custom CSS
                  </label>
                  <textarea
                    value={brandConfig.customCss}
                    onChange={(e) => handleInputChange('customCss', e.target.value)}
                    rows={12}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 font-mono text-sm"
                    placeholder="/* Add your custom CSS here */
.custom-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.custom-button {
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}"
                  />
                  <p className="text-sm text-text-secondary mt-1">
                    Add custom CSS to further customize your interface appearance
                  </p>
                </div>
              </ConfigurationPanel>
            )}
          </div>

          {/* Preview Panel */}
          <div>
            <h2 className="text-h2 text-text-primary mb-6">Live Preview</h2>
            <div className="sticky top-8">
              <DataDisplayCard>
                <div className="space-y-4">
                  {/* Brand Header Preview */}
                  <div 
                    className="p-4 rounded-lg"
                    style={{ 
                      backgroundColor: brandConfig.primaryColor,
                      fontFamily: brandConfig.fontFamily 
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      {brandConfig.logoUrl ? (
                        <img 
                          src={brandConfig.logoUrl} 
                          alt={brandConfig.brandName}
                          className="h-8 w-8 object-contain"
                        />
                      ) : (
                        <div className="h-8 w-8 bg-white bg-opacity-20 rounded flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            {brandConfig.brandName.charAt(0)}
                          </span>
                        </div>
                      )}
                      <span className="text-white font-semibold">
                        {brandConfig.brandName}
                      </span>
                    </div>
                  </div>

                  {/* Button Preview */}
                  <div className="space-y-2">
                    <button 
                      className="w-full py-2 px-4 rounded-md text-white font-medium"
                      style={{ 
                        backgroundColor: brandConfig.primaryColor,
                        fontFamily: brandConfig.fontFamily 
                      }}
                    >
                      Primary Button
                    </button>
                    <button 
                      className="w-full py-2 px-4 rounded-md text-white font-medium"
                      style={{ 
                        backgroundColor: brandConfig.secondaryColor,
                        fontFamily: brandConfig.fontFamily 
                      }}
                    >
                      Secondary Button
                    </button>
                  </div>

                  {/* Text Preview */}
                  <div style={{ fontFamily: brandConfig.fontFamily }}>
                    <h4 className="font-bold mb-1">Sample Content</h4>
                    <p className="text-sm text-text-secondary">
                      This shows how text will appear with your selected font family.
                    </p>
                  </div>
                </div>
              </DataDisplayCard>

              <div className="mt-6 space-y-3">
                <ThemedButton 
                  className="w-full"
                  onClick={() => setIsPreviewMode(true)}
                >
                  <Eye size={16} className="mr-2" />
                  Preview Interface
                </ThemedButton>
                
                <ThemedButton 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    const configData = JSON.stringify(brandConfig, null, 2);
                    const blob = new Blob([configData], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'brand-config.json';
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                >
                  Export Configuration
                </ThemedButton>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default BrandingConfig;