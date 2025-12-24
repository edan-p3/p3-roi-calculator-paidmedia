import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Generate a professional PDF report for Paid Media ROI Calculator
 * @param {object} inputs - Calculator inputs
 * @param {object} results - Calculated results
 */
export const generatePDFReport = (inputs, results) => {
  console.log('=== PDF GENERATION STARTED ===');
  console.log('Inputs received:', inputs);
  console.log('Results received:', results);
  
  // Validate inputs
  if (!inputs || !results) {
    console.error('Missing inputs or results!');
    throw new Error('Cannot generate PDF: Missing inputs or results data');
  }
  
  if (!results.projections || results.projections.length === 0) {
    console.warn('No projections data available');
  }
  
  console.log('Creating jsPDF instance...');
  const doc = new jsPDF();
  console.log('jsPDF instance created successfully');
  
  // Color scheme
  const primaryColor = [102, 126, 234]; // #667eea
  const secondaryColor = [118, 75, 162]; // #764ba2
  const textColor = [51, 51, 51];
  const lightGray = [245, 245, 245];
  
  // Helper functions
  const safeNumber = (val, defaultVal = 0) => {
    const num = parseFloat(val);
    return isNaN(num) ? defaultVal : num;
  };
  
  const formatCurrency = (val) => {
    const numVal = safeNumber(val, 0);
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(numVal);
  };
  
  const formatPercent = (val, decimals = 1) => {
    const numVal = safeNumber(val, 0);
    return `${numVal.toFixed(decimals)}%`;
  };
  
  const addGradientHeader = (logoData = null) => {
    // Gradient background (simulated with rectangles)
    doc.setFillColor(...primaryColor);
    doc.rect(0, 0, 210, 40, 'F');
    
    // Add logo if available (white version for dark background)
    if (logoData) {
      try {
        // Logo dimensions: width=40mm, height auto-scaled
        doc.addImage(logoData, 'PNG', 15, 8, 40, 5.25);
      } catch (error) {
        console.warn('Could not add logo to PDF:', error);
      }
    }
    
    // Title (adjusted position if logo is present)
    const titleX = logoData ? 115 : 105;
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('PAID MEDIA', titleX, 15, { align: 'center' });
    
    doc.setFontSize(18);
    doc.setFont('helvetica', 'normal');
    doc.text('ROI Calculator Report', titleX, 25, { align: 'center' });
    
    // Date
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })}`, titleX, 33, { align: 'center' });
  };
  
  const addSection = (yPos, title, icon = '') => {
    doc.setFillColor(...lightGray);
    doc.rect(15, yPos, 180, 8, 'F');
    doc.setTextColor(...textColor);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(title, 18, yPos + 5.5);
    return yPos + 12;
  };
  
  const addKeyValue = (yPos, key, value, isBold = false) => {
    doc.setTextColor(...textColor);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(key, 20, yPos);
    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    doc.text(String(value), 195, yPos, { align: 'right' });
    return yPos + 6;
  };
  
  // Industry names mapping
  const industryNames = {
    'ecommerce_d2c': 'E-Commerce D2C',
    'ecommerce_retail': 'E-Commerce & Retail',
    'b2b': 'B2B'
  };
  
  // Try to load logo (white version for dark header background)
  let logoData = null;
  try {
    // Create an image element to load the logo
    const img = new Image();
    img.src = '/p3-logo-white.png';
    // Note: Logo will be loaded asynchronously, so it might not appear on first PDF generation
    // For production, consider pre-loading or using base64 embedded logo
    if (img.complete) {
      logoData = img.src;
    }
  } catch (error) {
    console.warn('Could not load logo for PDF:', error);
  }
  
  let yPosition = 50;
  
  // PAGE 1: Header and Business Overview
  addGradientHeader(logoData);
  
  // Executive Summary - Key Highlights
  if (results.projections && results.projections.length > 0) {
    const firstYear = results.projections[0];
    
    // Summary boxes with light background
    doc.setFillColor(240, 242, 255); // Very light purple/blue
    doc.roundedRect(15, yPosition, 180, 35, 3, 3, 'F');
    
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text('EXECUTIVE SUMMARY', 105, yPosition + 6, { align: 'center' });
    
    // Key metrics in a grid
    const metrics = [
      { label: 'Current Revenue', value: formatCurrency(results.currentAnnualRevenue) },
      { label: 'Year 1 Projected Revenue', value: formatCurrency(firstYear.annualRevenue) },
      { label: 'Current Profit', value: formatCurrency(results.currentAnnualProfit) },
      { label: 'Year 1 Projected Profit', value: formatCurrency(firstYear.annualProfit) }
    ];
    
    const startX = 20;
    const colWidth = 85;
    metrics.forEach((metric, index) => {
      const col = index % 2;
      const row = Math.floor(index / 2);
      const x = startX + (col * colWidth);
      const y = yPosition + 12 + (row * 10);
      
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...textColor);
      doc.text(metric.label, x, y);
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...primaryColor);
      doc.text(metric.value, x + 80, y, { align: 'right' });
    });
    
    yPosition += 40;
  }
  
  // Business Overview Section
  yPosition = addSection(yPosition, 'Business Overview', '🏢');
  yPosition = addKeyValue(yPosition, 'Industry', industryNames[inputs.industry] || inputs.industry);
  yPosition = addKeyValue(yPosition, 'Monthly Orders', parseInt(inputs.monthlyOrders || 0).toLocaleString());
  yPosition = addKeyValue(yPosition, 'Average Order Value', formatCurrency(inputs.aov || 0));
  yPosition = addKeyValue(yPosition, 'Monthly Revenue', formatCurrency(results.currentMonthlyRevenue), true);
  yPosition = addKeyValue(yPosition, 'Annual Revenue', formatCurrency(results.currentAnnualRevenue), true);
  yPosition += 5;
  
  // Current Marketing Spend
  yPosition = addSection(yPosition, 'Current Marketing Spend', '💰');
  yPosition = addKeyValue(yPosition, 'Google Ads', formatCurrency(inputs.googleAdsSpend || 0));
  yPosition = addKeyValue(yPosition, 'Meta Ads', formatCurrency(inputs.metaAdsSpend || 0));
  if (inputs.otherAdsSpend > 0) {
    yPosition = addKeyValue(yPosition, 'Other Ads', formatCurrency(inputs.otherAdsSpend || 0));
  }
  const totalSpend = (parseFloat(inputs.googleAdsSpend) || 0) + 
                     (parseFloat(inputs.metaAdsSpend) || 0) + 
                     (parseFloat(inputs.otherAdsSpend) || 0);
  yPosition = addKeyValue(yPosition, 'Total Monthly Spend', formatCurrency(totalSpend), true);
  yPosition += 5;
  
  // Current Performance
  yPosition = addSection(yPosition, 'Current Performance Metrics', '📈');
  yPosition = addKeyValue(yPosition, 'Customer Acquisition Cost (CAC)', formatCurrency(results.currentCAC));
  yPosition = addKeyValue(yPosition, 'Return on Ad Spend (ROAS)', `${safeNumber(results.currentROAS, 0).toFixed(2)}x`);
  yPosition = addKeyValue(yPosition, 'Annual Profit', formatCurrency(results.currentAnnualProfit), true);
  yPosition = addKeyValue(yPosition, 'Profit Margin', formatPercent(results.currentProfitMargin));
  yPosition += 5;
  
  // Cost Structure
  yPosition = addSection(yPosition, 'Cost Structure', '📊');
  yPosition = addKeyValue(yPosition, 'Cost of Goods Sold (COGS)', formatPercent(inputs.cogsPercent || 0));
  if (inputs.shippingCost > 0) {
    yPosition = addKeyValue(yPosition, 'Shipping Cost', formatCurrency(inputs.shippingCost));
  }
  if (inputs.creativeCost > 0) {
    yPosition = addKeyValue(yPosition, 'Creative Cost', formatCurrency(inputs.creativeCost));
  }
  yPosition += 5;
  
  // P3 Media Services
  if (inputs.siteDevCost > 0 || inputs.emailCost > 0 || inputs.mediaManagementEnabled) {
    yPosition = addSection(yPosition, 'P3 Media Services', '🚀');
    if (inputs.siteDevCost > 0) {
      yPosition = addKeyValue(yPosition, `Site Development (${inputs.siteDevHours} hrs)`, formatCurrency(inputs.siteDevCost));
    }
    if (inputs.emailCost > 0) {
      yPosition = addKeyValue(yPosition, `Email Marketing (${inputs.emailCount} emails)`, formatCurrency(inputs.emailCost));
    }
    if (inputs.mediaManagementEnabled) {
      yPosition = addKeyValue(yPosition, 'Media Management', formatCurrency(inputs.mediaManagementCost || 0));
    }
    yPosition = addKeyValue(yPosition, 'Total P3 Monthly Fee', formatCurrency(results.totalP3MonthlyFee), true);
  }
  
  // PAGE 2: Projections
  doc.addPage();
  yPosition = 20;
  
  // Add mini header
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 210, 15, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Paid Media ROI Projections', 105, 10, { align: 'center' });
  
  yPosition = addSection(yPosition, 'Multi-Year Growth Projections', '📊');
  
  // Projection Table
  const projectionData = (results.projections || []).map((proj, index) => [
    `Year ${proj.year || index + 1}`,
    formatCurrency(proj.annualRevenue || 0),
    formatCurrency(proj.annualProfit || 0),
    formatPercent(proj.roi || 0, 0),
    formatPercent(proj.profitMargin || 0, 1)
  ]);
  
  autoTable(doc, {
    startY: yPosition,
    head: [['Year', 'Annual Revenue', 'Annual Profit', 'ROI', 'Margin']],
    body: projectionData,
    theme: 'grid',
    headStyles: {
      fillColor: primaryColor,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'center'
    },
    styles: {
      fontSize: 10,
      cellPadding: 5,
      halign: 'right'
    },
    columnStyles: {
      0: { halign: 'left', fontStyle: 'bold' }
    },
    alternateRowStyles: {
      fillColor: lightGray
    }
  });
  
  yPosition = doc.lastAutoTable.finalY + 10;
  
  // Key Insights
  yPosition = addSection(yPosition, 'Key Insights & Highlights', '💡');
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...textColor);
  
  const firstYearProj = results.projections && results.projections[0] ? results.projections[0] : { annualRevenue: 0, annualProfit: 0 };
  const lastYearProj = results.projections && results.projections.length > 0 ? results.projections[results.projections.length - 1] : { annualRevenue: 0, annualProfit: 0 };
  
  // Insight boxes
  const insights = [];
  
  if (firstYearProj && results.currentAnnualRevenue) {
    const revenueIncrease = firstYearProj.annualRevenue - results.currentAnnualRevenue;
    const revenueIncreasePercent = results.currentAnnualRevenue > 0 ? (revenueIncrease / results.currentAnnualRevenue) * 100 : 0;
    insights.push({
      label: 'Year 1 Revenue Increase',
      value: formatCurrency(revenueIncrease),
      percent: formatPercent(revenueIncreasePercent, 1)
    });
  }
  
  if (firstYearProj && results.currentAnnualProfit) {
    const profitIncrease = firstYearProj.annualProfit - results.currentAnnualProfit;
    const profitIncreasePercent = results.currentAnnualProfit > 0 ? (profitIncrease / results.currentAnnualProfit) * 100 : 0;
    insights.push({
      label: 'Year 1 Profit Increase',
      value: formatCurrency(profitIncrease),
      percent: formatPercent(profitIncreasePercent, 1)
    });
  }
  
  if (results.projections && results.projections.length > 0) {
    const totalRevenue = results.projections.reduce((sum, p) => sum + (p.annualRevenue || 0), 0);
    insights.push({
      label: `Total Revenue (${results.projections.length} Years)`,
      value: formatCurrency(totalRevenue),
      percent: ''
    });
    
    const totalProfit = results.projections.reduce((sum, p) => sum + (p.annualProfit || 0), 0);
    insights.push({
      label: `Total Profit (${results.projections.length} Years)`,
      value: formatCurrency(totalProfit),
      percent: ''
    });
  }
  
  insights.forEach((insight, index) => {
    const boxY = yPosition + (index * 20);
    
    // Box with gradient
    doc.setFillColor(...lightGray);
    doc.roundedRect(20, boxY, 170, 15, 2, 2, 'F');
    
    // Label
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...textColor);
    doc.text(insight.label, 25, boxY + 6);
    
    // Value
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text(insight.value, 185, boxY + 6, { align: 'right' });
    
    // Percent (if available)
    if (insight.percent) {
      doc.setFontSize(9);
      doc.setTextColor(...secondaryColor);
      doc.text(insight.percent, 185, boxY + 12, { align: 'right' });
    }
  });
  
  yPosition += insights.length * 20 + 10;
  
  // Improved Metrics Section
  if (results.improvedCAC || results.improvedROAS) {
    yPosition = addSection(yPosition, 'Improved Performance with P3 Media', '✨');
    if (results.improvedCAC) {
      yPosition = addKeyValue(yPosition, 'Improved CAC', formatCurrency(results.improvedCAC));
      const cacReduction = results.currentCAC > 0 ? ((results.currentCAC - results.improvedCAC) / results.currentCAC) * 100 : 0;
      yPosition = addKeyValue(yPosition, 'CAC Reduction', formatPercent(cacReduction, 1));
    }
    if (results.improvedROAS) {
      yPosition = addKeyValue(yPosition, 'Improved ROAS', `${safeNumber(results.improvedROAS, 0).toFixed(2)}x`);
      const roasImprovement = results.currentROAS > 0 ? ((results.improvedROAS - results.currentROAS) / results.currentROAS) * 100 : 0;
      yPosition = addKeyValue(yPosition, 'ROAS Improvement', formatPercent(roasImprovement, 1));
    }
    if (results.industryMetrics && results.industryMetrics.conversionImprovement) {
      yPosition = addKeyValue(yPosition, 'Projected Conversion Improvement', formatPercent(results.industryMetrics.conversionImprovement, 1));
    }
  }
  
  // Customer Lifetime Value Section
  if (results.ltvData) {
    yPosition += 5;
    yPosition = addSection(yPosition, 'Customer Lifetime Value Analysis', '💎');
    yPosition = addKeyValue(yPosition, 'Current Customer LTV', formatCurrency(results.ltvData.currentLTV));
    yPosition = addKeyValue(yPosition, 'Improved Customer LTV', formatCurrency(results.ltvData.improvedLTV));
    yPosition = addKeyValue(yPosition, 'LTV Increase', formatPercent(results.ltvData.ltvIncrease, 1), true);
  }
  
  // PAGE 3: Methodology and Footer
  doc.addPage();
  yPosition = 20;
  
  // Add mini header
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 210, 15, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Methodology & Assumptions', 105, 10, { align: 'center' });
  
  yPosition = addSection(yPosition, 'Calculation Methodology', '📐');
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...textColor);
  
  const methodology = [
    'Revenue Projections: Based on current performance with industry-standard growth rates',
    `Growth Rate: ${inputs.growthRate}% annually, compounded year-over-year`,
    'Performance Improvements: Derived from historical P3 Media client results',
    'Industry Benchmarks: Tailored to your specific industry vertical',
    'Conservative Estimates: All projections use conservative assumptions',
    'Cost Considerations: Includes all P3 Media services and management fees'
  ];
  
  methodology.forEach((item, index) => {
    // Bullet point
    doc.setFillColor(...primaryColor);
    doc.circle(22, yPosition + 1, 1.5, 'F');
    
    // Text with wrapping
    const lines = doc.splitTextToSize(item, 165);
    doc.text(lines, 27, yPosition + 2);
    yPosition += (lines.length * 5) + 3;
  });
  
  yPosition += 5;
  
  // Benchmarks
  yPosition = addSection(yPosition, 'Industry Benchmarks Applied', '📊');
  
  const benchmarks = {
    'ecommerce_d2c': [
      'Conversion Rate Improvement: +25%',
      'CAC Reduction: -20%',
      'ROAS Improvement: +30%',
      'Average Project Timeline: 3-6 months'
    ],
    'ecommerce_retail': [
      'Conversion Rate Improvement: +28%',
      'CAC Reduction: -22%',
      'ROAS Improvement: +32%',
      'Average Project Timeline: 4-8 months'
    ],
    'b2b': [
      'Conversion Rate Improvement: +35%',
      'CAC Reduction: -25%',
      'ROAS Improvement: +40%',
      'Average Project Timeline: 6-12 months'
    ]
  };
  
  const industryBenchmarks = benchmarks[inputs.industry] || benchmarks['ecommerce_d2c'];
  
  industryBenchmarks.forEach((item) => {
    doc.setFillColor(...primaryColor);
    doc.circle(22, yPosition + 1, 1.5, 'F');
    doc.text(item, 27, yPosition + 2);
    yPosition += 7;
  });
  
  yPosition += 10;
  
  // Disclaimer Section
  yPosition = addSection(yPosition, 'Important Disclaimer', '⚠️');
  
  doc.setFontSize(9);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(100, 100, 100);
  
  const disclaimer = `This ROI calculation is provided for informational purposes only and represents potential outcomes based on historical data, industry benchmarks, and conservative assumptions. Actual results may vary based on numerous factors including market conditions, execution quality, competition, and economic variables. P3 Media makes no guarantee of specific results. This report should not be construed as a promise or guarantee of future performance. Past performance of similar projects does not guarantee future results.`;
  
  const disclaimerLines = doc.splitTextToSize(disclaimer, 170);
  doc.text(disclaimerLines, 20, yPosition);
  yPosition += (disclaimerLines.length * 4) + 10;
  
  // Next Steps Section
  yPosition = addSection(yPosition, 'Partner with P3 Media');
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...textColor);
  
  const nextSteps = [
    'Schedule a consultation with our team to discuss your specific goals',
    'Receive a customized strategy tailored to your business needs',
    'Begin implementation with our proven framework',
    'Track performance with detailed monthly reporting',
    'Scale your success with ongoing optimization'
  ];
  
  nextSteps.forEach((step, index) => {
    doc.setFillColor(...primaryColor);
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.circle(22, yPosition + 1, 2.5, 'F');
    doc.text(String(index + 1), 22, yPosition + 2.5, { align: 'center' });
    
    doc.setTextColor(...textColor);
    doc.setFont('helvetica', 'normal');
    const lines = doc.splitTextToSize(step, 160);
    doc.text(lines, 28, yPosition + 2);
    yPosition += (lines.length * 5) + 3;
  });
  
  // Footer with contact info
  const pageCount = doc.internal.getNumberOfPages();
  
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    
    // Footer background
    doc.setFillColor(...lightGray);
    doc.rect(0, 280, 210, 17, 'F');
    
    // Contact info
    doc.setFontSize(9);
    doc.setTextColor(...textColor);
    doc.setFont('helvetica', 'normal');
    doc.text('P3 Media | contact@pthreemedia.com | www.pthreemedia.com', 105, 287, { align: 'center' });
    doc.text(`Page ${i} of ${pageCount}`, 105, 292, { align: 'center' });
  }
  
  // Save the PDF
  const fileName = `P3_Media_ROI_Report_${new Date().toISOString().split('T')[0]}.pdf`;
  console.log('Saving PDF as:', fileName);
  doc.save(fileName);
  console.log('=== PDF GENERATION COMPLETED SUCCESSFULLY ===');
  return true;
};

