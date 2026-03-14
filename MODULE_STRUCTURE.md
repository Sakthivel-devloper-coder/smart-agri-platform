# Smart Agri Platform - Module Structure

## Core Modules

### 1. Authentication Module (`/auth`)
**Route:** `/auth`
- Login
- Register
- Forgot Password
- Reset Password

**Features:**
- JWT token-based authentication
- Role-based access (Farmer, Admin)
- Session management

---

### 2. Farmer Dashboard Module (`/dashboard`)
**Route:** `/dashboard`

**Components:**
- Your Crops Card (with prices)
- Soil Information Card
- Weather Card
- Price Trends Card

**Features:**
- Real-time farm overview
- Quick access to all modules
- Key metrics display

---

### 3. Field Management Module (`/farms`)
**Route:** `/farms`

**Features:**
- Add/Edit/Delete farms
- Field mapping
- Soil data per field
- Crop history
- Field analytics

---

### 4. AI Crop Planning Module (`/crop-planning`)
**Route:** `/crop-planning`

**Features:**
- Crop health monitoring
- US map visualization
- Irrigation statistics
- Yield predictions
- Disease tracking
- Optimization recommendations

---

### 5. Plant Disease Detection Module (`/disease-detection`)
**Route:** `/disease-detection`

**Features:**
- Image upload for disease detection
- AI-powered disease identification
- Treatment recommendations
- Disease history
- Prevention tips

---

### 6. Weather Monitoring Module (`/weather`)
**Route:** `/weather`

**Features:**
- Current weather conditions
- 7-day forecast
- Temperature, humidity, wind speed
- Air Quality Index (AQI)
- Weather alerts
- Historical weather data

---

### 7. Smart Irrigation Module (`/irrigation`)
**Route:** `/irrigation`

**Features:**
- Irrigation scheduling
- Water usage tracking
- Soil moisture monitoring
- Automated irrigation control
- Efficiency reports

---

### 8. Marketplace Module (`/marketplace`)
**Route:** `/marketplace`

**Features:**
- Browse crops for sale
- List crops for selling
- Price comparison
- Market trends
- Buyer/Seller profiles

---

### 9. Orders Module (`/orders`)
**Route:** `/orders`

**Features:**
- Order management
- Order history
- Order tracking
- Invoice generation
- Payment status

---

### 10. Notifications Module (`/notifications`)
**Route:** `/notifications`

**Features:**
- Real-time alerts
- Weather warnings
- Disease alerts
- Order updates
- System notifications
- Notification preferences

---

### 11. Admin Dashboard Module (`/admin`)
**Route:** `/admin`

**Features:**
- User management
- System configuration
- Reports generation
- Analytics overview
- Content management

---

### 12. Analytics Module
**Integrated across modules**

**Features:**
- Crop yield analytics
- Financial reports
- Resource utilization
- Performance metrics
- Predictive analytics

---

## Module Dependencies

```
app/
├── core/
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── api.service.ts
│   │   └── storage.service.ts
│   └── interceptors/
│       └── auth.interceptor.ts
├── shared/
│   ├── components/
│   ├── directives/
│   └── pipes/
├── layout/
│   ├── header/
│   ├── sidebar/
│   └── footer/
└── features/
    ├── auth/
    ├── dashboard/
    ├── farm/
    ├── crop-planning/
    ├── disease-detection/
    ├── weather/
    ├── irrigation/
    ├── marketplace/
    ├── orders/
    ├── notifications/
    └── admin/
```

## Technology Stack

- **Framework:** Angular 15
- **UI Library:** Angular Material
- **Styling:** Tailwind CSS + SCSS
- **Charts:** Chart.js / D3.js
- **Maps:** Leaflet
- **State Management:** RxJS
- **HTTP Client:** Angular HttpClient
- **Authentication:** JWT

## Color Scheme

- **Primary Green:** #4CAF50
- **Dark Green:** #1a5f1a
- **Light Green:** #90EE90
- **Background Dark:** #0d3d0d
- **Accent:** #2196F3

## API Endpoints Structure

```
/api/auth/*          - Authentication
/api/farms/*         - Farm management
/api/crops/*         - Crop data
/api/weather/*       - Weather data
/api/diseases/*      - Disease detection
/api/irrigation/*    - Irrigation control
/api/marketplace/*   - Marketplace
/api/orders/*        - Orders
/api/notifications/* - Notifications
/api/admin/*         - Admin operations
```
