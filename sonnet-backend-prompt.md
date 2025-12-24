# P3 Media ROI Calculator - Backend Development Prompt

## Project Context

The **P3 Media ROI Calculator** is a sales enablement tool that helps prospects visualize the financial impact of partnering with P3 Media. The frontend has been completed using React, Tailwind CSS, and Vite. Your task is to build a comprehensive backend system to support data persistence, lead capture, email reporting, and future integrations.

## Current State

**Frontend Stack (Completed):**
- Framework: React with Vite
- Styling: Tailwind CSS
- Icons: Lucide React
- State: React useState hooks
- Export: Client-side Blob API (text reports)

**Project Structure:**
```
/Users/edandvora/Documents/p3-roi-calc/
├── src/
│   ├── components/
│   │   └── ROICalculator.jsx (Main frontend component)
│   ├── App.jsx
│   └── main.jsx
├── public/
├── package.json
└── [config files]
```

## Your Task: Build the Backend

Create a **Node.js backend** to support the following core features:

### 1. Technology Stack Requirements

**Backend Framework:**
- Node.js with Express.js
- RESTful API architecture
- Environment-based configuration (.env)

**Database:**
- PostgreSQL or MongoDB (your choice based on data structure needs)
- ORM/ODM: Prisma (PostgreSQL) or Mongoose (MongoDB)
- Proper indexing for query performance

**Authentication & Security:**
- Optional JWT-based authentication (for future admin dashboard)
- API rate limiting
- Input validation and sanitization
- CORS configuration for frontend integration
- Helmet.js for security headers

**Email Service:**
- Nodemailer with SMTP configuration
- HTML email templates for professional reports
- Queue system (optional: Bull/BullMQ) for async email delivery

**Additional Services:**
- File storage for PDF generation (future enhancement)
- Redis for caching (optional but recommended)
- Logging: Winston or Pino

### 2. Core API Endpoints

#### **A. Calculator Submissions**

**POST `/api/calculations`**
- Save calculator inputs and results
- Generate unique calculation ID
- Capture timestamp and user metadata
- Return saved calculation with ID and shareable link

Request Body Example:
```json
{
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
    "mediaManagementCost": 5000
  },
  "results": {
    "currentAnnualRevenue": 900000,
    "currentAnnualProfit": 180000,
    "projections": [...]
  },
  "prospect": {
    "name": "Optional",
    "email": "prospect@example.com",
    "company": "Optional",
    "phone": "Optional"
  }
}
```

Response:
```json
{
  "success": true,
  "calculationId": "calc_abc123xyz",
  "shareableLink": "https://yourdomain.com/view/calc_abc123xyz",
  "createdAt": "2024-12-23T10:30:00Z"
}
```

#### **B. Retrieve Calculations**

**GET `/api/calculations/:id`**
- Fetch saved calculation by ID
- Public endpoint (no auth required for MVP)
- Return full calculation data for sharing

**GET `/api/calculations`** (Admin - Future)
- List all calculations with pagination
- Filter by date, industry, prospect info
- Requires authentication

#### **C. Email Report**

**POST `/api/calculations/:id/email`**
- Send formatted calculation report via email
- Support both prospect email and sales team CC
- Professional HTML email template
- Attach downloadable summary

Request Body:
```json
{
  "recipientEmail": "prospect@example.com",
  "recipientName": "John Doe",
  "ccSalesTeam": true,
  "salesRepEmail": "rep@p3media.com",
  "customMessage": "Optional personal message"
}
```

#### **D. Lead Capture**

**POST `/api/leads`**
- Capture prospect information separately
- Link to calculation if available
- Track lead source and metadata
- Integrate with CRM webhook (future)

Request Body:
```json
{
  "name": "Jane Smith",
  "email": "jane@company.com",
  "company": "Acme Corp",
  "phone": "+1-555-0123",
  "industry": "ecommerce_d2c",
  "monthlyAdSpend": 25000,
  "calculationId": "calc_abc123xyz",
  "notes": "Interested in Q1 2025 partnership"
}
```

#### **E. Analytics**

**POST `/api/analytics/event`**
- Track calculator usage events
- Events: page_view, calculation_completed, report_downloaded, email_sent
- Aggregate metrics for dashboard

**GET `/api/analytics/summary`** (Admin - Future)
- Return usage statistics
- Conversion metrics
- Popular industries
- Average calculation values

### 3. Database Schema

#### **Calculations Table/Collection**

```javascript
{
  id: "string (UUID or ObjectId)",
  calculationId: "string (unique, human-readable)",
  industry: "enum (ecommerce_d2c, ecommerce_retail, b2b)",
  inputs: {
    monthlyOrders: "number",
    aov: "number",
    conversionRate: "number?",
    googleAdsSpend: "number",
    metaAdsSpend: "number",
    otherAdsSpend: "number",
    cogsPercent: "number",
    shippingCost: "number",
    creativeCost: "number",
    siteDevHours: "number",
    siteDevCost: "number",
    emailCount: "number",
    emailCost: "number",
    mediaManagementEnabled: "boolean",
    mediaManagementCost: "number",
    projectionYears: "number",
    growthRate: "number",
    customerLifespan: "number?",
    purchasesPerYear: "number?",
    competitorSpend: "number?"
  },
  results: {
    currentAnnualRevenue: "number",
    currentAnnualProfit: "number",
    currentROAS: "number",
    currentCAC: "number",
    improvedROAS: "number",
    improvedCAC: "number",
    projections: [
      {
        year: "number",
        annualRevenue: "number",
        annualProfit: "number",
        roi: "number"
      }
    ],
    ltvData: "object?",
    totalP3MonthlyFee: "number"
  },
  prospect: {
    name: "string?",
    email: "string?",
    company: "string?",
    phone: "string?"
  },
  metadata: {
    ipAddress: "string",
    userAgent: "string",
    referrer: "string?",
    sessionId: "string?"
  },
  createdAt: "timestamp",
  updatedAt: "timestamp",
  viewCount: "number (default 0)",
  emailSentAt: "timestamp?"
}
```

#### **Leads Table/Collection**

```javascript
{
  id: "string (UUID or ObjectId)",
  name: "string",
  email: "string (unique, indexed)",
  company: "string?",
  phone: "string?",
  industry: "string",
  monthlyAdSpend: "number?",
  calculationId: "string? (foreign key/reference)",
  status: "enum (new, contacted, qualified, closed_won, closed_lost)",
  source: "string (default: 'roi_calculator')",
  notes: "text?",
  salesRepAssigned: "string?",
  createdAt: "timestamp",
  updatedAt: "timestamp",
  lastContactedAt: "timestamp?"
}
```

#### **Analytics Events Table/Collection**

```javascript
{
  id: "string",
  eventType: "enum (page_view, calculation_completed, report_downloaded, email_sent, shared_link_viewed)",
  calculationId: "string?",
  sessionId: "string",
  ipAddress: "string",
  userAgent: "string",
  metadata: "json",
  timestamp: "timestamp"
}
```

### 4. Email Templates

Create **HTML email templates** for the following scenarios:

#### **A. Calculation Report Email**
- Professional P3 Media branding
- Executive summary of inputs
- Key results highlighted (Year 1 ROI, revenue, profit)
- Multi-year projection summary
- Clear call-to-action: "Schedule a Consultation"
- Footer with contact info and legal disclaimers
- Mobile-responsive design

#### **B. Lead Notification Email (Internal)**
- Alert sales team of new lead capture
- Include all prospect information
- Link to full calculation details
- Timestamp and source tracking

#### **C. Share Link Email (Future)**
- When user shares calculation with colleague
- Personalized message option
- Easy access to calculation results

### 5. Backend Folder Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.js
│   │   ├── email.js
│   │   └── redis.js (optional)
│   ├── controllers/
│   │   ├── calculationController.js
│   │   ├── leadController.js
│   │   ├── emailController.js
│   │   └── analyticsController.js
│   ├── models/
│   │   ├── Calculation.js
│   │   ├── Lead.js
│   │   └── AnalyticsEvent.js
│   ├── routes/
│   │   ├── calculationRoutes.js
│   │   ├── leadRoutes.js
│   │   ├── emailRoutes.js
│   │   └── analyticsRoutes.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── validation.js
│   │   ├── rateLimit.js
│   │   └── auth.js (future)
│   ├── services/
│   │   ├── emailService.js
│   │   ├── calculationService.js
│   │   └── analyticsService.js
│   ├── templates/
│   │   ├── emails/
│   │   │   ├── calculationReport.html
│   │   │   ├── leadNotification.html
│   │   │   └── shareCalculation.html
│   │   └── text/
│   │       └── calculationReport.txt
│   ├── utils/
│   │   ├── logger.js
│   │   ├── validators.js
│   │   └── helpers.js
│   ├── app.js
│   └── server.js
├── tests/
│   ├── unit/
│   └── integration/
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── docker-compose.yml (optional)
```

### 6. Environment Variables (.env.example)

```bash
# Server
NODE_ENV=development
PORT=5000
API_URL=http://localhost:5000
FRONTEND_URL=http://localhost:5173

# Database (PostgreSQL example)
DATABASE_URL=postgresql://user:password@localhost:5432/p3_roi_calculator

# OR MongoDB
# MONGODB_URI=mongodb://localhost:27017/p3_roi_calculator

# JWT (Optional for future admin)
JWT_SECRET=your-super-secret-key-change-this
JWT_EXPIRY=7d

# Email (SMTP)
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
EMAIL_FROM=noreply@p3media.com
EMAIL_FROM_NAME=P3 Media
SALES_TEAM_EMAIL=sales@p3media.com

# Redis (Optional)
REDIS_URL=redis://localhost:6379

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Analytics
ENABLE_ANALYTICS=true

# CRM Integration (Future)
# HUBSPOT_API_KEY=
# SALESFORCE_API_KEY=
```

### 7. Best Practices & Requirements

#### **Code Quality:**
- Use ESLint with Airbnb or Standard style guide
- Implement comprehensive error handling (try-catch, error middleware)
- Input validation using Joi or express-validator
- Async/await for all async operations
- Proper HTTP status codes (200, 201, 400, 404, 500, etc.)

#### **Security:**
- Sanitize all user inputs to prevent SQL/NoSQL injection
- Rate limiting on all endpoints
- CORS configuration (whitelist frontend domain)
- Helmet.js for security headers
- No sensitive data in logs
- Environment variables for all secrets

#### **Performance:**
- Database indexing on frequently queried fields
- Connection pooling
- Caching with Redis (optional but recommended)
- Compression middleware (gzip)
- Pagination for list endpoints

#### **API Documentation:**
- Create a comprehensive API documentation (README or Swagger/OpenAPI)
- Include example requests and responses
- Document all error codes
- Provide Postman collection (optional)

#### **Testing:**
- Unit tests for services and utilities
- Integration tests for API endpoints
- Test coverage > 70%
- Use Jest or Mocha

#### **Logging & Monitoring:**
- Structured logging with Winston or Pino
- Log levels: error, warn, info, debug
- Log all API requests (method, path, status, duration)
- Error stack traces in development only

#### **Deployment Considerations:**
- Dockerize the application
- Health check endpoint: `GET /health`
- Graceful shutdown handling
- Database migration scripts
- Seed data for testing

### 8. Integration with Frontend

**Frontend Changes Required:**
- Replace client-side Blob download with API call to save calculation
- Add email form component for sending reports
- Add lead capture form (optional modal after calculation)
- Implement shareable link functionality
- Add loading states for API calls
- Error handling for failed requests

**API Client:**
- Create `src/services/api.js` in frontend
- Use `fetch` or `axios` for HTTP requests
- Handle authentication tokens (future)
- Centralized error handling

Example:
```javascript
// frontend/src/services/api.js
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const saveCalculation = async (calculationData) => {
  const response = await fetch(`${API_BASE_URL}/api/calculations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(calculationData)
  });
  if (!response.ok) throw new Error('Failed to save calculation');
  return response.json();
};

export const sendEmail = async (calculationId, emailData) => {
  const response = await fetch(`${API_BASE_URL}/api/calculations/${calculationId}/email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(emailData)
  });
  if (!response.ok) throw new Error('Failed to send email');
  return response.json();
};
```

### 9. Future Enhancements (Phase 2)

These are **NOT required for MVP** but should be architecturally supported:

- **Admin Dashboard**: View all calculations, leads, and analytics
- **Authentication**: JWT-based auth for admin users
- **PDF Generation**: Convert reports to PDF using Puppeteer or PDFKit
- **CRM Integration**: Webhooks to HubSpot/Salesforce
- **API Integrations**: Google Analytics, Shopify, Meta Ads, Google Ads
- **Comparison Mode**: Save and compare multiple calculations
- **Notification System**: Real-time alerts for sales team
- **Advanced Analytics**: Conversion tracking, A/B testing

### 10. Success Criteria

Your backend implementation is complete when:

1. ✅ All core API endpoints are implemented and tested
2. ✅ Database is properly structured with migrations
3. ✅ Email service is functional with professional templates
4. ✅ API documentation is complete
5. ✅ Error handling and validation work correctly
6. ✅ Code is clean, well-commented, and follows best practices
7. ✅ Environment variables are properly configured
8. ✅ Health check endpoint returns server status
9. ✅ Frontend can successfully integrate with backend
10. ✅ README includes setup instructions and API usage

### 11. Deliverables

1. **Complete backend codebase** in `/backend` directory
2. **Database schema** and migration files
3. **API Documentation** (README or Swagger)
4. **Email templates** (HTML + plain text fallback)
5. **Environment configuration** (.env.example)
6. **Package.json** with all dependencies
7. **Setup instructions** in README
8. **Postman collection** or API examples (optional)
9. **Docker configuration** (optional but recommended)

### 12. Getting Started

1. Create a new `/backend` directory in the project root
2. Initialize Node.js project: `npm init -y`
3. Install core dependencies:
   ```bash
   npm install express cors helmet dotenv
   npm install prisma @prisma/client  # or mongoose for MongoDB
   npm install nodemailer
   npm install express-rate-limit express-validator
   npm install winston
   ```
4. Set up database (PostgreSQL or MongoDB)
5. Create folder structure as outlined above
6. Implement endpoints incrementally
7. Test each endpoint with Postman/Thunder Client
8. Create email templates
9. Write documentation
10. Test integration with frontend

### 13. Key Considerations from Documentation

**From Original Specs:**
- **Conservative Projections**: Ensure calculations match frontend exactly
- **Sales Enablement Focus**: This is a lead generation tool
- **Data Capture**: Every interaction is valuable for sales team
- **Professional Presentation**: Emails represent P3 Media brand
- **Performance**: Fast response times (< 500ms for most endpoints)
- **Reliability**: This is a critical sales tool, uptime is crucial

**Industry Benchmarks to Reference:**
- E-Commerce D2C: +25% conversion, -20% CAC, +30% ROAS
- E-Commerce & Retail: +28% conversion, -22% CAC, +32% ROAS
- B2B: +35% conversion, -25% CAC, +40% ROAS

### 14. Questions to Consider

Before starting, decide:
- PostgreSQL or MongoDB? (Recommendation: PostgreSQL for structured data)
- Do you want authentication in MVP? (Recommendation: No, add later)
- Email provider? (Recommendation: SendGrid or AWS SES)
- Redis caching? (Recommendation: Optional, add if time permits)
- Docker deployment? (Recommendation: Yes for production)

---

## Summary

Build a **production-ready Node.js backend** that:
1. Saves calculator submissions to database
2. Provides API for retrieving calculations
3. Sends professional email reports
4. Captures leads for sales team
5. Tracks analytics events
6. Is secure, performant, and well-documented

**Focus on MVP features first**, with architecture that supports future enhancements. Follow industry best practices for Node.js APIs, and ensure seamless integration with the existing React frontend.

Good luck! 🚀

---

*Document Version: 1.0*  
*Created: December 2024*  
*For: P3 Media ROI Calculator Backend Development*

