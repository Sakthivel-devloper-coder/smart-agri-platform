# Smart Agriculture Platform - Angular 17 Enterprise Structure

## 🏗️ Project Architecture

```
src/app/
├── core/                          # Core Module (Singleton Services)
│   ├── interceptors/
│   │   ├── auth.interceptor.ts
│   │   └── error.interceptor.ts
│   ├── services/
│   │   ├── api.service.ts
│   │   ├── auth.service.ts
│   │   └── token.service.ts
│   ├── guards/
│   └── models/
│
├── shared/                        # Shared Module (Reusable Components)
│   ├── components/
│   ├── directives/
│   ├── pipes/
│   ├── models/
│   ├── material.module.ts
│   └── shared.module.ts
│
├── layout/                        # Layout Module
│   ├── header/
│   ├── sidebar/
│   ├── footer/
│   ├── layout/
│   └── layout.module.ts
│
├── features/                      # Feature Modules (Lazy Loaded)
│   ├── auth/
│   │   ├── pages/
│   │   │   └── login/
│   │   ├── components/
│   │   ├── services/
│   │   ├── models/
│   │   ├── auth-routing.module.ts
│   │   └── auth.module.ts
│   │
│   ├── dashboard/
│   │   ├── pages/
│   │   │   └── dashboard-home/
│   │   ├── components/
│   │   │   ├── weather-card/
│   │   │   ├── crop-health-card/
│   │   │   ├── irrigation-status/
│   │   │   ├── market-price-card/
│   │   │   └── alerts-panel/
│   │   ├── services/
│   │   ├── models/
│   │   ├── dashboard-routing.module.ts
│   │   └── dashboard.module.ts
│   │
│   ├── farm/
│   │   ├── pages/
│   │   │   ├── farm-list/
│   │   │   └── farm-form/
│   │   ├── components/
│   │   │   ├── farm-table/
│   │   │   └── farm-card/
│   │   ├── services/
│   │   ├── models/
│   │   │   └── farm.model.ts
│   │   ├── farm-routing.module.ts
│   │   └── farm.module.ts
│   │
│   ├── crop-planning/
│   │   ├── pages/
│   │   │   └── crop-planner/
│   │   ├── components/
│   │   ├── services/
│   │   ├── models/
│   │   ├── crop-planning-routing.module.ts
│   │   └── crop-planning.module.ts
│   │
│   ├── disease-detection/
│   │   ├── pages/
│   │   │   └── disease-upload/
│   │   ├── components/
│   │   ├── services/
│   │   ├── models/
│   │   ├── disease-detection-routing.module.ts
│   │   └── disease-detection.module.ts
│   │
│   ├── weather/
│   │   ├── pages/
│   │   │   └── weather-dashboard/
│   │   ├── components/
│   │   ├── services/
│   │   ├── models/
│   │   ├── weather-routing.module.ts
│   │   └── weather.module.ts
│   │
│   ├── irrigation/
│   │   ├── pages/
│   │   │   └── irrigation-dashboard/
│   │   ├── components/
│   │   ├── services/
│   │   ├── models/
│   │   ├── irrigation-routing.module.ts
│   │   └── irrigation.module.ts
│   │
│   ├── marketplace/
│   │   ├── pages/
│   │   │   └── product-list/
│   │   ├── components/
│   │   ├── services/
│   │   ├── models/
│   │   ├── marketplace-routing.module.ts
│   │   └── marketplace.module.ts
│   │
│   ├── orders/
│   │   ├── pages/
│   │   │   └── order-list/
│   │   ├── components/
│   │   ├── services/
│   │   ├── models/
│   │   ├── orders-routing.module.ts
│   │   └── orders.module.ts
│   │
│   └── notifications/
│       ├── pages/
│       │   └── notification-list/
│       ├── components/
│       ├── services/
│       ├── models/
│       ├── notifications-routing.module.ts
│       └── notifications.module.ts
│
├── app-routing.module.ts
├── app.component.ts
└── app.module.ts
```

## 🎨 UI Components Implemented

### Layout Components
- ✅ Header with notifications and user menu
- ✅ Sidebar with navigation menu
- ✅ Footer
- ✅ Main layout container with Material sidenav

### Feature Screens

#### 1. Login Screen (`/auth/login`)
- Email/Phone input
- Password input with visibility toggle
- Login button
- Forgot password link
- Register link

#### 2. Dashboard (`/dashboard`)
- Weather card (temperature, humidity, wind)
- Crop health card (status, percentage, issues)
- Irrigation status (soil moisture, schedule)
- Market price card (crop prices with trends)
- Alerts panel (notifications)

#### 3. Farm Management (`/farms`)
- Farm list with table view
- Add/Edit farm form
- Fields: name, location, area, soil type, water source

#### 4. Crop Planning (`/crop-planning`)
- Farm selector
- Season selector
- Soil type selector
- Generate crop plan button
- Recommended crops display

#### 5. Disease Detection (`/disease-detection`)
- Image upload component
- Disease detection results
- Treatment advice display

#### 6. Weather Monitoring (`/weather`)
- Current weather display
- 7-day forecast table
- Temperature, humidity, wind speed

#### 7. Smart Irrigation (`/irrigation`)
- Soil moisture display
- Irrigation schedule
- Watering recommendations

#### 8. Marketplace (`/marketplace`)
- Product cards grid
- Product details (price, quantity, location)
- Buy button

#### 9. Orders (`/orders`)
- Orders table
- Order status with color-coded chips
- Order details

#### 10. Notifications (`/notifications`)
- Notification list
- Icon-based categorization
- Timestamp display

## 🚀 Technologies Used

- **Angular 15** (upgradeable to 17)
- **Angular Material** - UI components
- **Tailwind CSS** - Utility-first styling
- **Chart.js** - Data visualization
- **RxJS** - Reactive programming
- **TypeScript** - Type safety

## 📦 Key Features

✅ Lazy loading for all feature modules
✅ Responsive design with Tailwind CSS
✅ Material Design components
✅ Modular architecture
✅ Scalable folder structure
✅ Reusable shared module
✅ Core services and interceptors
✅ Type-safe models
✅ Route-based navigation

## 🎯 Routing Structure

```
/auth/login                    → Login Page
/dashboard                     → Dashboard Home
/farms                         → Farm List
/farms/add                     → Add Farm
/farms/edit/:id                → Edit Farm
/crop-planning                 → Crop Planner
/disease-detection             → Disease Detection
/weather                       → Weather Dashboard
/irrigation                    → Irrigation Dashboard
/marketplace                   → Product List
/orders                        → Order List
/notifications                 → Notification List
```

## 🏃 Running the Application

```bash
# Install dependencies
npm install

# Start development server
ng serve

# Navigate to
http://localhost:4200/
```

## 📝 Next Steps

1. Add authentication guards
2. Implement API services
3. Add form validations
4. Create more reusable components
5. Add Chart.js visualizations
6. Implement state management (NgRx/Akita)
7. Add unit tests
8. Add E2E tests
