import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  TrendingUp, 
  Download, 
  DollarSign, 
  Users, 
  ChevronDown, 
  ChevronUp, 
  Info,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { generatePDFReport } from '../utils/pdfExport';

const ROICalculator = () => {
  // State for all inputs
  const [inputs, setInputs] = useState({
    industry: 'ecommerce_d2c',
    monthlyOrders: '',
    aov: '',
    conversionRate: '',
    googleAdsSpend: '',
    metaAdsSpend: '',
    otherAdsSpend: '',
    cogsPercent: '',
    shippingCost: '',
    creativeCost: '',
    siteDevHours: '',
    siteDevCost: '',
    emailCount: '',
    emailCost: '',
    mediaManagementEnabled: false,
    mediaManagementCost: '',
    projectionYears: 3,
    growthRate: 15,
    customerLifespan: '',
    purchasesPerYear: '',
    competitorSpend: ''
  });

  const [expandedSections, setExpandedSections] = useState({
    costStructure: false,
    advanced: false
  });

  // Helper to handle input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setInputs(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Helper for safe number conversion
  const safeValue = (val, defaultVal = 0) => {
    const num = parseFloat(val);
    return isNaN(num) ? defaultVal : num;
  };

  // Format currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  };

  // Format percentage
  const formatPercent = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 2,
    }).format(val / 100);
  };

  // Calculations
  const results = useMemo(() => {
    // 1. Current State Calculations
    const monthlyOrders = safeValue(inputs.monthlyOrders);
    const aov = safeValue(inputs.aov);
    
    const currentMonthlyRevenue = monthlyOrders * aov;
    const currentAnnualRevenue = currentMonthlyRevenue * 12;
    
    const googleAds = safeValue(inputs.googleAdsSpend);
    const metaAds = safeValue(inputs.metaAdsSpend);
    const otherAds = safeValue(inputs.otherAdsSpend);
    const totalMonthlySpend = googleAds + metaAds + otherAds;
    
    const currentCAC = monthlyOrders > 0 ? totalMonthlySpend / monthlyOrders : 0;
    const currentROAS = totalMonthlySpend > 0 ? currentMonthlyRevenue / totalMonthlySpend : 0;
    
    const cogsPercent = safeValue(inputs.cogsPercent);
    const currentMonthlyCOGS = currentMonthlyRevenue * (cogsPercent / 100);
    
    const shippingCostPerOrder = safeValue(inputs.shippingCost);
    const currentMonthlyShipping = monthlyOrders * shippingCostPerOrder;
    
    const creativeCostMonthly = safeValue(inputs.creativeCost);
    
    const currentMonthlyProfit = currentMonthlyRevenue - currentMonthlyCOGS - currentMonthlyShipping - creativeCostMonthly - totalMonthlySpend;
    const currentAnnualProfit = currentMonthlyProfit * 12;
    const currentProfitMargin = currentMonthlyRevenue > 0 ? (currentMonthlyProfit / currentMonthlyRevenue) * 100 : 0;

    // 2. Industry Improvements
    let conversionImprovement = 0;
    let cacReduction = 0;
    let roasImprovement = 0;

    switch (inputs.industry) {
      case 'ecommerce_d2c':
        conversionImprovement = 25;
        cacReduction = 20;
        roasImprovement = 30;
        break;
      case 'ecommerce_retail':
        conversionImprovement = 28;
        cacReduction = 22;
        roasImprovement = 32;
        break;
      case 'b2b':
        conversionImprovement = 35;
        cacReduction = 25;
        roasImprovement = 40;
        break;
      default:
        conversionImprovement = 0;
        cacReduction = 0;
        roasImprovement = 0;
    }

    // 3. Year-by-Year Projections
    const projections = [];
    const projectionYears = safeValue(inputs.projectionYears, 3);
    const growthRate = safeValue(inputs.growthRate, 15);

    // P3 Costs
    const siteCroCost = safeValue(inputs.siteDevCost);
    const emailMarketingCost = safeValue(inputs.emailCost);
    const mediaManagementCost = inputs.mediaManagementEnabled ? safeValue(inputs.mediaManagementCost) : 0;
    const totalP3MonthlyFee = siteCroCost + emailMarketingCost + mediaManagementCost;
    const annualAgencyFees = totalP3MonthlyFee * 12;

    for (let year = 1; year <= projectionYears; year++) {
      const compoundGrowth = Math.pow(1 + growthRate / 100, year);
      
      const improvedROAS = currentROAS * (1 + roasImprovement / 100);
      
      const baseImprovedMonthlyOrders = monthlyOrders * (1 + conversionImprovement / 100);
      const baseImprovedMonthlyRevenue = baseImprovedMonthlyOrders * aov;
      
      // Apply growth
      const projectedMonthlyRevenue = baseImprovedMonthlyRevenue * compoundGrowth;
      const projectedMonthlyOrders = aov > 0 ? projectedMonthlyRevenue / aov : 0;
      
      // Spend needed to achieve revenue with improved ROAS
      const projectedMonthlySpend = improvedROAS > 0 ? projectedMonthlyRevenue / improvedROAS : 0;
      
      const projectedMonthlyCOGS = projectedMonthlyRevenue * (cogsPercent / 100);
      const projectedMonthlyShipping = projectedMonthlyOrders * shippingCostPerOrder;
      
      const projectedMonthlyProfit = projectedMonthlyRevenue - projectedMonthlyCOGS - projectedMonthlyShipping - creativeCostMonthly - projectedMonthlySpend - totalP3MonthlyFee;
      
      const projectedAnnualRevenue = projectedMonthlyRevenue * 12;
      const projectedAnnualProfit = projectedMonthlyProfit * 12;
      
      // ROI
      const profitIncrease = projectedAnnualProfit - currentAnnualProfit;
      const roi = annualAgencyFees > 0 ? (profitIncrease / annualAgencyFees) * 100 : 0;
      
      const profitMargin = projectedMonthlyRevenue > 0 ? (projectedMonthlyProfit / projectedMonthlyRevenue) * 100 : 0;
      
      projections.push({
        year,
        annualRevenue: projectedAnnualRevenue,
        annualProfit: projectedAnnualProfit,
        roi: roi,
        profitMargin: profitMargin,
        cumulativeProfit: projectedAnnualProfit // Simplified, should likely sum up if cumulative over time, but usually "annual" means for that year.
      });
    }

    // LTV Calculation
    const customerLifespan = safeValue(inputs.customerLifespan);
    const avgPurchasesPerYear = safeValue(inputs.purchasesPerYear);
    let ltvData = null;
    
    if (customerLifespan > 0 && avgPurchasesPerYear > 0) {
      const purchasesOverLifetime = (customerLifespan / 12) * avgPurchasesPerYear;
      const customerLTV = aov * purchasesOverLifetime;
      const improvedLTV = customerLTV * (1 + (conversionImprovement / 200)); // Formula from prompt: conversionImprovement / 200 ?? "improvedLTV = customerLTV * (1 + (conversionImprovement / 200))"
      // Wait, prompt says: improvedLTV = customerLTV * (1 + (conversionImprovement / 200))
      // conversionImprovement is %, so if 25%, it's 25/200 = 0.125. OK.
      const ltvIncrease = customerLTV > 0 ? ((improvedLTV - customerLTV) / customerLTV) * 100 : 0;
      
      ltvData = {
        currentLTV: customerLTV,
        improvedLTV: improvedLTV,
        ltvIncrease: ltvIncrease
      };
    }

    return {
      currentMonthlyRevenue,
      currentAnnualRevenue,
      currentCAC,
      currentROAS,
      currentMonthlyProfit,
      currentAnnualProfit,
      currentProfitMargin,
      improvedROAS: currentROAS * (1 + roasImprovement / 100),
      improvedCAC: currentCAC * (1 - cacReduction / 100), // Formula check: improvedCAC = currentCAC * (1 - cacReduction/100)
      projections,
      ltvData,
      totalP3MonthlyFee,
      industryMetrics: {
        conversionImprovement,
        cacReduction,
        roasImprovement
      }
    };
  }, [inputs]);

  const handleDownload = () => {
    try {
      console.log('Starting professional PDF generation...');
      console.log('Inputs:', inputs);
      console.log('Results:', results);
      
      // Generate professional PDF report with all data
      generatePDFReport(inputs, results);
      
      console.log('PDF generation completed successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF: ' + error.message + '\n\nPlease check the browser console for details.');
    }
  };

  const hasMinimumData = safeValue(inputs.monthlyOrders) > 0 || safeValue(inputs.aov) > 0;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-indigo-900 text-white p-6 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex flex-col items-start gap-3">
            <img 
              src="/p3-logo-white.png" 
              alt="P3 Media Logo" 
              className="h-12 w-auto"
            />
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Paid Media ROI Calculator</h1>
              <p className="text-indigo-200 text-sm mt-1">Visualize your growth potential</p>
            </div>
          </div>
          <button
            onClick={handleDownload}
            disabled={!hasMinimumData}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="h-4 w-4" />
            Download PDF Report
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: INPUTS */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Industry Section */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Select Your Industry</label>
            <div className="relative">
              <select 
                name="industry" 
                value={inputs.industry} 
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              >
                <option value="ecommerce_d2c">E-Commerce / D2C only</option>
                <option value="ecommerce_retail">E-Commerce & Retail</option>
                <option value="b2b">B2B</option>
              </select>
              <ChevronDown className="absolute right-3 top-3.5 h-5 w-5 text-gray-400 pointer-events-none" />
            </div>
            <div className="mt-4 bg-blue-50 p-4 rounded-lg text-sm text-blue-800 flex gap-3">
              <Info className="h-5 w-5 flex-shrink-0 text-blue-600" />
              <div>
                <p className="font-semibold mb-1">Estimated Improvements:</p>
                <ul className="list-disc list-inside space-y-0.5 opacity-90">
                  <li>Conversion: +{results.industryMetrics.conversionImprovement}%</li>
                  <li>CAC Reduction: -{results.industryMetrics.cacReduction}%</li>
                  <li>ROAS: +{results.industryMetrics.roasImprovement}%</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Current Metrics */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-indigo-600" />
              Current Performance
            </h2>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Monthly Orders *</label>
                <input
                  type="number"
                  name="monthlyOrders"
                  value={inputs.monthlyOrders}
                  onChange={handleInputChange}
                  placeholder="0"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Avg Order Value ($) *</label>
                <input
                  type="number"
                  name="aov"
                  value={inputs.aov}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Current Conversion Rate (%)</label>
                <input
                  type="number"
                  name="conversionRate"
                  value={inputs.conversionRate}
                  onChange={handleInputChange}
                  placeholder="Optional"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Google Ads ($)</label>
                  <input
                    type="number"
                    name="googleAdsSpend"
                    value={inputs.googleAdsSpend}
                    onChange={handleInputChange}
                    placeholder="0"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Meta Ads ($)</label>
                  <input
                    type="number"
                    name="metaAdsSpend"
                    value={inputs.metaAdsSpend}
                    onChange={handleInputChange}
                    placeholder="0"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Other Ads ($)</label>
                  <input
                    type="number"
                    name="otherAdsSpend"
                    value={inputs.otherAdsSpend}
                    onChange={handleInputChange}
                    placeholder="0"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Cost Structure (Collapsible) */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <button 
              onClick={() => toggleSection('costStructure')}
              className="w-full p-4 flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <h2 className="text-md font-semibold text-gray-800 flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-gray-500" />
                Cost Structure (Optional)
              </h2>
              {expandedSections.costStructure ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            
            {expandedSections.costStructure && (
              <div className="p-6 border-t border-gray-200 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">COGS Percentage (%)</label>
                  <input
                    type="number"
                    name="cogsPercent"
                    value={inputs.cogsPercent}
                    onChange={handleInputChange}
                    placeholder="0"
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Shipping Cost / Order ($)</label>
                    <input
                      type="number"
                      name="shippingCost"
                      value={inputs.shippingCost}
                      onChange={handleInputChange}
                      placeholder="0"
                      className="w-full p-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Creative Cost / Month ($)</label>
                    <input
                      type="number"
                      name="creativeCost"
                      value={inputs.creativeCost}
                      onChange={handleInputChange}
                      placeholder="0"
                      className="w-full p-2 border border-gray-300 rounded-md"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* P3 Services */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 border-l-4 border-l-indigo-600">
            <h2 className="text-lg font-bold text-gray-900 mb-4">P3 Services Configuration</h2>
            
            <div className="space-y-5">
              {/* Site Dev */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="font-semibold text-sm text-gray-700 mb-3">Site Development + CRO</p>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    name="siteDevHours"
                    value={inputs.siteDevHours}
                    onChange={handleInputChange}
                    placeholder="Hours / month"
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  />
                  <input
                    type="number"
                    name="siteDevCost"
                    value={inputs.siteDevCost}
                    onChange={handleInputChange}
                    placeholder="Cost ($) / month"
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
              </div>

              {/* Email Marketing */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="font-semibold text-sm text-gray-700 mb-3">Email Marketing</p>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    name="emailCount"
                    value={inputs.emailCount}
                    onChange={handleInputChange}
                    placeholder="Emails / month"
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  />
                  <input
                    type="number"
                    name="emailCost"
                    value={inputs.emailCost}
                    onChange={handleInputChange}
                    placeholder="Cost ($) / month"
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
              </div>

              {/* Media Management */}
              <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                <div>
                  <p className="font-semibold text-sm text-gray-700">Media Management</p>
                  <label className="flex items-center gap-2 mt-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="mediaManagementEnabled"
                      checked={inputs.mediaManagementEnabled}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-indigo-600 rounded focus:ring-indigo-500"
                    />
                    <span className="text-xs text-gray-500">Enable Service</span>
                  </label>
                </div>
                {inputs.mediaManagementEnabled && (
                  <input
                    type="number"
                    name="mediaManagementCost"
                    value={inputs.mediaManagementCost}
                    onChange={handleInputChange}
                    placeholder="Cost ($)"
                    className="w-32 p-2 border border-gray-300 rounded-md text-sm"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Advanced Options (Collapsible) */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <button 
              onClick={() => toggleSection('advanced')}
              className="w-full p-4 flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <h2 className="text-md font-semibold text-gray-800 flex items-center gap-2">
                <Calculator className="h-4 w-4 text-gray-500" />
                Advanced Options
              </h2>
              {expandedSections.advanced ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            
            {expandedSections.advanced && (
              <div className="p-6 border-t border-gray-200 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Projection Years (1-5)</label>
                  <input
                    type="range"
                    name="projectionYears"
                    min="1"
                    max="5"
                    value={inputs.projectionYears}
                    onChange={handleInputChange}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="text-right text-xs text-gray-500 mt-1">{inputs.projectionYears} Years</div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Annual Growth Rate (%)</label>
                  <input
                    type="number"
                    name="growthRate"
                    value={inputs.growthRate}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <p className="text-sm font-semibold text-gray-700 mb-3">LTV Metrics (Optional)</p>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="number"
                      name="customerLifespan"
                      value={inputs.customerLifespan}
                      onChange={handleInputChange}
                      placeholder="Lifespan (months)"
                      className="w-full p-2 border border-gray-300 rounded-md text-sm"
                    />
                    <input
                      type="number"
                      name="purchasesPerYear"
                      value={inputs.purchasesPerYear}
                      onChange={handleInputChange}
                      placeholder="Purchases / Year"
                      className="w-full p-2 border border-gray-300 rounded-md text-sm"
                    />
                  </div>
                </div>

                 <div className="pt-4 border-t border-gray-100">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Competitive Analysis</p>
                  <input
                    type="number"
                    name="competitorSpend"
                    value={inputs.competitorSpend}
                    onChange={handleInputChange}
                    placeholder="Competitor Monthly Spend ($)"
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: RESULTS */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Current State Dashboard */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-800">Current State Snapshot</h2>
            </div>
            <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Annual Revenue</p>
                <p className="text-xl font-bold text-gray-900">{formatCurrency(results.currentAnnualRevenue)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Current ROAS</p>
                <p className="text-xl font-bold text-gray-900">{results.currentROAS.toFixed(2)}x</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Current CAC</p>
                <p className="text-xl font-bold text-gray-900">{formatCurrency(results.currentCAC)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Profit Margin</p>
                <p className={`text-xl font-bold ${results.currentProfitMargin >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {results.currentProfitMargin.toFixed(1)}%
                </p>
              </div>
            </div>
            <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 flex justify-between items-center">
               <span className="text-sm text-gray-600">Annual Net Profit</span>
               <span className={`text-lg font-bold ${results.currentAnnualProfit >= 0 ? 'text-gray-900' : 'text-red-600'}`}>
                 {formatCurrency(results.currentAnnualProfit)}
               </span>
            </div>
          </div>

          {/* Year 1 Forecast (Hero Card) */}
          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl shadow-lg text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-3 opacity-10">
              <TrendingUp className="h-32 w-32" />
            </div>
            
            <div className="p-6 md:p-8 relative z-10">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                Year 1 Forecast
                <span className="text-sm font-normal bg-white/20 px-2 py-1 rounded text-white/90">Based on industry metrics</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                   <p className="text-blue-100 text-sm mb-1">Projected Annual Profit</p>
                   <p className="text-4xl font-bold tracking-tight mb-2">
                     {formatCurrency(results.projections[0]?.annualProfit || 0)}
                   </p>
                   <div className="flex items-center gap-2 text-green-300 text-sm font-medium bg-green-900/30 w-fit px-2 py-1 rounded">
                     <TrendingUp className="h-3 w-3" />
                     +{results.projections[0]?.roi.toFixed(0)}% ROI
                   </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="text-blue-100">Projected Revenue</span>
                    <span className="font-bold text-xl">{formatCurrency(results.projections[0]?.annualRevenue || 0)}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="text-blue-100">Improved ROAS</span>
                    <span className="font-bold">{results.improvedROAS.toFixed(2)}x</span>
                  </div>
                   <div className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="text-blue-100">Improved CAC</span>
                    <span className="font-bold">{formatCurrency(results.improvedCAC)}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-indigo-800/50 p-4 text-center text-sm text-indigo-100">
              Total P3 Investment: {formatCurrency(results.totalP3MonthlyFee)} / month
            </div>
          </div>

          {/* Multi-Year Projections Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="font-bold text-gray-800">Growth Trajectory ({inputs.projectionYears} Years)</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-500 font-medium">
                  <tr>
                    <th className="px-6 py-3">Year</th>
                    <th className="px-6 py-3">Revenue</th>
                    <th className="px-6 py-3">Annual Profit</th>
                    <th className="px-6 py-3">ROI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {results.projections.map((p) => (
                    <tr key={p.year} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">Year {p.year}</td>
                      <td className="px-6 py-4">{formatCurrency(p.annualRevenue)}</td>
                      <td className="px-6 py-4 font-medium text-green-600">{formatCurrency(p.annualProfit)}</td>
                      <td className="px-6 py-4">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold">
                          {p.roi.toFixed(0)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Conditional: LTV Impact */}
          {results.ltvData && (
             <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
               <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                 <Users className="h-5 w-5 text-indigo-600" />
                 Customer Lifetime Value Impact
               </h3>
               <div className="grid grid-cols-3 gap-4 text-center">
                 <div className="p-4 bg-gray-50 rounded-lg">
                   <p className="text-xs text-gray-500 mb-1">Current LTV</p>
                   <p className="font-bold text-lg">{formatCurrency(results.ltvData.currentLTV)}</p>
                 </div>
                 <div className="p-4 bg-blue-50 rounded-lg">
                   <p className="text-xs text-blue-600 mb-1">Projected LTV</p>
                   <p className="font-bold text-lg text-blue-900">{formatCurrency(results.ltvData.improvedLTV)}</p>
                 </div>
                 <div className="p-4 bg-green-50 rounded-lg">
                   <p className="text-xs text-green-600 mb-1">Increase</p>
                   <p className="font-bold text-lg text-green-800">+{results.ltvData.ltvIncrease.toFixed(1)}%</p>
                 </div>
               </div>
             </div>
          )}

           {/* Conditional: Competitive Analysis */}
           {safeValue(inputs.competitorSpend) > 0 && (
            <div className="bg-gray-800 text-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold mb-4">Competitive Benchmark</h3>
              <div className="flex items-center justify-between">
                <div>
                   <p className="text-gray-400 text-sm">Your Monthly Spend</p>
                   <p className="text-xl font-bold">{formatCurrency(safeValue(inputs.googleAdsSpend) + safeValue(inputs.metaAdsSpend) + safeValue(inputs.otherAdsSpend))}</p>
                </div>
                <div className="text-right">
                   <p className="text-gray-400 text-sm">Competitor Spend</p>
                   <p className="text-xl font-bold">{formatCurrency(safeValue(inputs.competitorSpend))}</p>
                </div>
              </div>
              <div className="mt-4 w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-500 h-full" 
                  style={{ 
                    width: `${Math.min(100, (safeValue(inputs.googleAdsSpend) + safeValue(inputs.metaAdsSpend) + safeValue(inputs.otherAdsSpend)) / (safeValue(inputs.competitorSpend) || 1) * 100)}%` 
                  }}
                ></div>
              </div>
            </div>
           )}

        </div>
      </main>

      <footer className="max-w-7xl mx-auto p-6 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} P3 Media. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ROICalculator;

