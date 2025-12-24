# 📊 P3 Media ROI Calculator

A professional, interactive ROI calculator for paid media campaigns with comprehensive projection analysis and PDF reporting.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-19.2.0-61dafb.svg)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646cff.svg)

## 🌟 Features

- **Interactive ROI Calculator** - Calculate potential returns on paid media investments
- **Industry-Specific Projections** - Tailored calculations for E-Commerce D2C, Retail, and B2B
- **Multi-Year Forecasting** - Project growth over 1-5 years with customizable growth rates
- **Professional PDF Reports** - Download detailed 3-page PDF reports with your branding
- **Customer Lifetime Value Analysis** - Calculate and project customer LTV improvements
- **Performance Metrics** - Track CAC, ROAS, profit margins, and more
- **P3 Media Branding** - Professional design with P3 Media logo and styling

## 🚀 Live Demo

[View Live Site](https://p3-roi-calculator.vercel.app)

## 📸 Screenshots

### Calculator Interface
![Calculator](./docs/screenshot-calculator.png)

### PDF Report
![PDF Report](./docs/screenshot-pdf.png)

## 🛠️ Built With

- **Frontend Framework:** React 19.2.0
- **Build Tool:** Vite 7.2.4
- **Styling:** Tailwind CSS 3.4
- **PDF Generation:** jsPDF 3.0.4 + jspdf-autotable 5.0.2
- **Icons:** Lucide React 0.562.0

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn

## ⚡ Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR-USERNAME/p3-roi-calculator.git

# Navigate to project directory
cd p3-roi-calculator

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
p3-roi-calculator/
├── public/              # Static assets
│   ├── p3-logo-white.png
│   └── p3-logo-black.png
├── src/
│   ├── components/      # React components
│   │   └── ROICalculator.jsx
│   ├── utils/          # Utility functions
│   │   └── pdfExport.js
│   ├── services/       # API services
│   │   └── api.js
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── backend/            # Node.js backend (optional)
└── package.json
```

## 🎯 Usage

### Basic Calculator

1. **Select Industry** - Choose between E-Commerce D2C, Retail, or B2B
2. **Enter Current Metrics**:
   - Monthly orders
   - Average order value
   - Current ad spend (Google, Meta, Other)
   - Cost structure (COGS, shipping, etc.)
3. **Set Projection Parameters**:
   - Number of years (1-5)
   - Annual growth rate
4. **Review Results** - See projected revenue, profit, ROI, and more
5. **Download PDF** - Get a professional 3-page report

### PDF Report Includes

- **Page 1:** Current business overview and performance metrics
- **Page 2:** Multi-year projections, key insights, and improvements
- **Page 3:** Methodology, benchmarks, and disclaimers

## 🔧 Configuration

### Update Contact Information

Edit `src/utils/pdfExport.js`:

```javascript
doc.text('P3 Media | contact@pthreemedia.com | www.pthreemedia.com', ...)
```

### Customize Industry Benchmarks

Edit `src/components/ROICalculator.jsx`:

```javascript
case 'ecommerce_d2c':
  conversionImprovement = 25;
  cacReduction = 20;
  roasImprovement = 30;
  break;
```

### Update Branding

Replace logo files in `/public/`:
- `p3-logo-white.png` - For website header and PDF
- `p3-logo-black.png` - Alternative logo

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.

### Deploy to Other Platforms

**Netlify:**
```bash
npm run build
# Upload 'dist' folder to Netlify
```

**GitHub Pages:**
```bash
npm run build
# Deploy 'dist' folder
```

## 📊 Backend (Optional)

The project includes an optional Node.js backend for:
- Saving calculations to database
- Email notifications
- Lead capture
- Analytics tracking

See [backend/README.md](./backend/README.md) for setup instructions.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is proprietary software owned by P3 Media.

## 👤 Author

**P3 Media**
- Website: [www.pthreemedia.com](https://www.pthreemedia.com)
- Email: contact@pthreemedia.com

## 🙏 Acknowledgments

- React team for the amazing framework
- Vite for the blazing fast build tool
- jsPDF for PDF generation capabilities

## 📖 Documentation

- [Deployment Guide](./DEPLOYMENT_GUIDE.md) - Step-by-step deployment to GitHub & Vercel
- [Setup Guide](./SETUP.md) - Local development setup
- [Backend Documentation](./backend/README.md) - Backend API documentation

## 🐛 Bug Reports

Found a bug? Please open an issue with:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Screenshots (if applicable)

## 💡 Feature Requests

Have an idea? We'd love to hear it! Open an issue with:
- Feature description
- Use case
- Why it would be valuable

## 📞 Support

For support, email contact@pthreemedia.com

---

Made with ❤️ by P3 Media
