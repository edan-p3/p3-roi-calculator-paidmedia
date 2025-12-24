# P3 Media ROI Calculator - Complete Setup Guide

This guide will walk you through setting up both the frontend and backend of the P3 Media ROI Calculator.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** v18 or higher ([Download](https://nodejs.org/))
- **MongoDB** v5.0 or higher ([Download](https://www.mongodb.com/try/download/community))
- **Git** ([Download](https://git-scm.com/downloads))
- **SMTP Email Service** (Optional: SendGrid, AWS SES, or similar)

## 🚀 Quick Start (Development)

### 1. Clone and Install

```bash
# Navigate to project directory
cd p3-roi-calc

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. Configure Environment Variables

#### Frontend Configuration

Create `.env` in the project root:

```bash
# .env (frontend)
VITE_API_URL=http://localhost:5000
```

#### Backend Configuration

Create `backend/.env`:

```bash
# backend/.env
NODE_ENV=development
PORT=5000
API_URL=http://localhost:5000
FRONTEND_URL=http://localhost:5173

# Database
MONGODB_URI=mongodb://localhost:27017/p3_roi_calculator

# Email Service (Optional for MVP)
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
EMAIL_FROM=noreply@p3media.com
EMAIL_FROM_NAME=P3 Media
SALES_TEAM_EMAIL=sales@p3media.com

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Analytics
ENABLE_ANALYTICS=true
```

### 3. Start MongoDB

#### Option A: Local MongoDB

```bash
# Start MongoDB service
mongod

# Or on macOS with Homebrew
brew services start mongodb-community
```

#### Option B: Docker

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 4. Seed Database (Optional)

```bash
cd backend
npm run seed
```

This will populate the database with sample data for testing.

### 5. Start Development Servers

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

### 6. Verify Setup

Open your browser and navigate to:
- Frontend: http://localhost:5173
- Backend Health Check: http://localhost:5000/health

---

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)

```bash
cd backend
docker-compose up -d
```

This will start both MongoDB and the backend API in containers.

To stop:
```bash
docker-compose down
```

To view logs:
```bash
docker-compose logs -f backend
```

### Manual Docker Build

```bash
cd backend

# Build image
docker build -t p3-roi-calculator-backend .

# Run container
docker run -d \
  -p 5000:5000 \
  --env-file .env \
  --name p3-backend \
  p3-roi-calculator-backend
```

---

## 📧 Email Configuration

### Option 1: SendGrid (Recommended)

1. Create a free SendGrid account: https://signup.sendgrid.com/
2. Generate an API key in Settings > API Keys
3. Update `backend/.env`:

```bash
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=SG.your-api-key-here
EMAIL_FROM=noreply@p3media.com
SALES_TEAM_EMAIL=sales@p3media.com
```

### Option 2: Gmail (Development Only)

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

**Note:** You need to enable "App Passwords" in Gmail settings.

### Option 3: Skip Email Setup

If you don't configure SMTP credentials, the backend will simulate email sending and log the content to console. This is fine for development.

---

## 🧪 Testing the API

### Using cURL

**Create a Calculation:**
```bash
curl -X POST http://localhost:5000/api/calculations \
  -H "Content-Type: application/json" \
  -d '{
    "industry": "ecommerce_d2c",
    "inputs": {
      "monthlyOrders": 500,
      "aov": 150,
      "googleAdsSpend": 10000,
      "metaAdsSpend": 8000,
      "cogsPercent": 40,
      "siteDevCost": 2500,
      "emailCost": 1500,
      "mediaManagementEnabled": true,
      "mediaManagementCost": 5000,
      "projectionYears": 5,
      "growthRate": 15
    },
    "results": {
      "currentAnnualRevenue": 900000,
      "currentAnnualProfit": 180000,
      "currentROAS": 5.0,
      "currentCAC": 36,
      "projections": [
        {
          "year": 1,
          "annualRevenue": 1035000,
          "annualProfit": 310500,
          "roi": 72.5
        }
      ]
    },
    "prospect": {
      "name": "John Doe",
      "email": "john@example.com",
      "company": "Example Corp"
    }
  }'
```

**Health Check:**
```bash
curl http://localhost:5000/health
```

### Using Frontend

1. Navigate to http://localhost:5173
2. Fill out the calculator form
3. Submit calculation
4. Results should be saved to the database
5. Try sending an email report

---

## 📂 Project Structure

```
p3-roi-calc/
├── frontend (root directory)
│   ├── src/
│   │   ├── components/
│   │   │   └── ROICalculator.jsx
│   │   ├── services/
│   │   │   └── api.js              # NEW: API integration
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── .env                         # Frontend env vars
│   └── package.json
│
└── backend/
    ├── src/
    │   ├── config/                  # Database and email config
    │   ├── controllers/             # Route handlers
    │   ├── models/                  # Mongoose schemas
    │   ├── routes/                  # API routes
    │   ├── middleware/              # Custom middleware
    │   ├── services/                # Business logic
    │   ├── templates/               # Email templates
    │   ├── utils/                   # Helper functions
    │   ├── app.js                   # Express app
    │   └── server.js                # Server entry
    ├── logs/                        # Application logs
    ├── .env                         # Backend env vars
    ├── Dockerfile
    ├── docker-compose.yml
    ├── package.json
    └── README.md
```

---

## 🔧 Common Issues & Solutions

### Issue: MongoDB Connection Failed

**Solution:**
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Start MongoDB
mongod --dbpath /path/to/data

# Or with brew (macOS)
brew services start mongodb-community
```

### Issue: Port Already in Use

**Solution:**
```bash
# Find process on port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or change port in backend/.env
PORT=5001
```

### Issue: CORS Errors

**Solution:**
Make sure `FRONTEND_URL` in `backend/.env` matches your frontend URL:
```bash
FRONTEND_URL=http://localhost:5173
```

### Issue: Email Not Sending

**Solution:**
1. Check SMTP credentials in `backend/.env`
2. Check `backend/logs/error.log` for detailed errors
3. For development, emails will be simulated if SMTP is not configured

### Issue: Dependencies Installation Failed

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

---

## 🚀 Production Deployment

### Environment Configuration

Update `backend/.env` for production:

```bash
NODE_ENV=production
PORT=5000
API_URL=https://api.yourdomain.com
FRONTEND_URL=https://yourdomain.com

# Use production MongoDB (MongoDB Atlas recommended)
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/p3_roi_calculator

# Use production SMTP
SMTP_HOST=smtp.sendgrid.net
SMTP_PASS=your-production-api-key

# Strong JWT secret
JWT_SECRET=use-a-very-strong-random-secret-here
```

### Deployment Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Use strong, random `JWT_SECRET`
- [ ] Configure production MongoDB (MongoDB Atlas recommended)
- [ ] Set up production SMTP credentials
- [ ] Configure proper `FRONTEND_URL` and `API_URL`
- [ ] Set up SSL/TLS certificates (use Let's Encrypt)
- [ ] Configure reverse proxy (Nginx or similar)
- [ ] Set up firewall rules
- [ ] Configure log rotation
- [ ] Set up automated backups for MongoDB
- [ ] Set up monitoring (PM2, DataDog, New Relic, etc.)
- [ ] Configure CI/CD pipeline

### Deployment Platforms

#### Vercel (Frontend)
```bash
npm run build
vercel deploy
```

#### Heroku (Backend)
```bash
heroku create p3-roi-calculator-api
heroku addons:create mongolab
git push heroku main
```

#### Railway (Full Stack)
```bash
railway up
```

#### DigitalOcean / AWS / GCP
Use Docker Compose or Kubernetes for deployment.

---

## 📊 Monitoring & Logs

### View Logs

```bash
# Backend logs
tail -f backend/logs/combined.log
tail -f backend/logs/error.log

# Docker logs
docker logs -f p3-backend
```

### Health Check

```bash
curl http://localhost:5000/health
```

Returns server status, uptime, and environment.

---

## 🧪 Running Tests

```bash
cd backend
npm test

# With coverage
npm test -- --coverage
```

---

## 📚 Additional Resources

- [Backend API Documentation](backend/README.md)
- [Frontend Documentation](roicalcdocumentation.md)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Documentation](https://expressjs.com/)
- [Vite Documentation](https://vitejs.dev/)

---

## 🤝 Support

For issues or questions:
- Check the troubleshooting section above
- Review logs in `backend/logs/`
- Contact: dev@p3media.com

---

## 📄 License

MIT License - see LICENSE file for details

---

**Built with ❤️ for P3 Media**

