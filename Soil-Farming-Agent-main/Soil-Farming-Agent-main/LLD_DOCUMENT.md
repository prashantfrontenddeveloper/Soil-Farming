# Soil Farming Agent - Low Level Design (LLD) Document

**Version:** 1.0.0  
**Date:** January 2026  
**Author:** Development Team

---

## 1. System Architecture Overview

### 1.1 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     USER INTERFACE LAYER                     │
│  (React Components - Login, Dashboard, Soil, Distributors)  │
└────────────┬────────────────────────────────────────┬───────┘
             │                                        │
             ▼                                        ▼
┌─────────────────────────────────┐    ┌──────────────────────┐
│     ROUTER LAYER                │    │  CONTEXT API LAYER   │
│  (MainRoutes.jsx)               │    │  (Global State Mgmt) │
│  - Route definitions            │    │  - User Auth state   │
│  - Protected routes             │    │  - Role management   │
│  - Route guards                 │    │  - Data persistence  │
└────────────┬────────────────────┘    └──────────┬───────────┘
             │                                    │
             └────────────────┬───────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              SERVICES LAYER                                  │
│  ┌──────────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ authService.js   │  │ soilService  │  │ distributorS │  │
│  │ - Register       │  │ - Add soil   │  │ - Add dist   │  │
│  │ - Login          │  │ - Get soils  │  │ - Get dists  │  │
│  │ - Logout         │  │ - Update     │  │ - Update     │  │
│  │ - Get user info  │  │ - Delete     │  │ - Verify     │  │
│  │ - Role mgmt      │  │ - Search     │  │ - Search     │  │
│  └──────────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              UTILITIES LAYER                                 │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ logger.js - Logging & Tracking                       │   │
│  │ - Console logging with color coding                 │   │
│  │ - Log persistence (in-memory)                        │   │
│  │ - Action tracking                                    │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              FIREBASE LAYER                                  │
│  ┌──────────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ Authentication   │  │ Firestore    │  │ Storage      │  │
│  │ - Email/Password │  │ - users coll │  │ (future)     │  │
│  │ - Auth State     │  │ - soils coll │  │              │  │
│  │ - User Session   │  │ - dists coll │  │              │  │
│  └──────────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Component Specifications

### 2.1 Login Component (`src/Pages/Login.jsx`)

**Purpose:** User authentication interface

**Inputs:**
- Email (string, email format)
- Password (string, min 6 chars)

**Outputs:**
- Success: Redirects to Home (user) or Dashboard (admin)
- Error: Display error message

**Internal Flow:**
```
User Input → Validate → Call loginUser() → 
Update Context → Log Event → Redirect
```

**Key Functions:**
- `handleChange()` - Update form state
- `handleSubmit()` - Trigger login process
- `loginUser()` - Service call to Firebase

**State Variables:**
- `formData` - Form inputs
- `showPassword` - Toggle password visibility
- `error` - Error message display
- `loading` - Loading state

### 2.2 Admin Dashboard Component (`src/Pages/adminDashboard.jsx`)

**Purpose:** Admin interface for managing soils and distributors

**Inputs:**
- Soil data: name, type, quality, price, quantity, description
- Distributor data: name, company, location, phone, email, products

**Outputs:**
- Add/Update/Delete soil posts
- Add/Update/Delete distributor posts
- View statistics and analytics

**Features:**
- Tabbed interface (Soil vs Distributors)
- Form validation
- Success/Error notifications
- Sidebar navigation
- Mobile responsive toggle

### 2.3 Protected Route Component (`src/components/ProtectedRoute.jsx`)

**Purpose:** Route protection for admin-only pages

**Logic:**
```javascript
if (isAdmin) {
  render(children)
} else {
  redirect to /login
}
```

**Props:**
- `children` - Component to render if authorized

### 2.4 Context Provider (`src/Context/Context.jsx`)

**Purpose:** Global state management

**State Variables:**
```javascript
{
  soilsData: [],           // Array of soil objects
  setSoilsData: fn,        // Updater function
  DistributorsData: [],    // Array of distributor objects
  setDistributorsData: fn, // Updater function
  isAdmin: boolean,        // Admin status
  setIsAdmin: fn,          // Admin status updater
  currentUser: object,     // Current Firebase user
  setCurrentUser: fn,      // User updater
  userRole: string,        // 'admin' or 'user'
  setUserRole: fn,         // Role updater
  loading: boolean         // Auth loading state
}
```

**Lifecycle:**
- On mount: Initialize auth listener
- Auth change: Update user and role in state
- Persist: Session maintained across page refreshes

---

## 3. Service Layer Specifications

### 3.1 Authentication Service (`src/services/authService.js`)

**Functions:**

#### `registerUser(email, password, userData)`
```
Input: {email, password, fullName, phone, role}
Process:
  1. Create Firebase Auth account
  2. Add user document to Firestore
  3. Log registration event
Output: {success: true, user: {...}}
```

#### `loginUser(email, password)`
```
Input: {email, password}
Process:
  1. Authenticate with Firebase
  2. Fetch user role from Firestore
  3. Log login event
Output: {success: true, user: {...}, role: "admin|user"}
```

#### `logoutUser()`
```
Process:
  1. Sign out from Firebase
  2. Clear context state
  3. Log logout event
Output: {success: true}
```

#### `getCurrentUserDetails(uid)`
```
Input: uid (Firebase user ID)
Process:
  1. Query Firestore users collection
  2. Find document with matching uid
Output: {uid, email, fullName, role, ...}
```

#### `setupAuthListener(callback)`
```
Process:
  1. Initialize Firebase auth state listener
  2. Trigger callback on auth changes
  3. Return unsubscribe function
Usage: Continuous monitoring of user session
```

### 3.2 Soil Service (`src/services/soilService.js`)

**Functions:**

#### `addSoilPost(soilData, adminId)`
```
Input: {name, type, quality, price, quantity, description}, adminId
Firestore Document:
{
  name: string,
  type: string,
  quality: string,
  price: number,
  quantity: number,
  description: string,
  adminId: string,
  createdAt: timestamp,
  updatedAt: timestamp,
  views: 0
}
Output: {success: true, soilId: string}
```

#### `getAllSoils()`
```
Process:
  1. Query Firestore soils collection
  2. Order by createdAt (descending)
  3. Return array of soil documents
Output: Array<{id, ...soilData}>
```

#### `searchSoilsByType(soilType)`
```
Input: soilType (string)
Process:
  1. Query where type === soilType
  2. Return matching documents
Output: Array<{id, ...soilData}>
```

#### `updateSoilPost(soilId, updatedData)`
```
Input: soilId, {updates...}
Process:
  1. Update Firestore document
  2. Update updatedAt timestamp
  3. Log update event
Output: {success: true}
```

#### `deleteSoilPost(soilId)`
```
Input: soilId
Process:
  1. Delete Firestore document
  2. Log deletion event
Output: {success: true}
```

### 3.3 Distributor Service (`src/services/distributorService.js`)

**Functions:**

#### `addDistributorPost(distributorData, adminId)`
```
Input: {name, company, location, phone, email, products, description}, adminId
Firestore Document:
{
  name: string,
  company: string,
  location: string,
  phone: string,
  email: string,
  products: string,
  description: string,
  adminId: string,
  createdAt: timestamp,
  updatedAt: timestamp,
  views: 0,
  isVerified: boolean,
  verifiedAt: timestamp
}
Output: {success: true, distributorId: string}
```

#### `getAllDistributors()`
```
Process:
  1. Query Firestore distributors collection
  2. Order by createdAt (descending)
  3. Return all distributor documents
Output: Array<{id, ...distributorData}>
```

#### `verifyDistributor(distributorId)`
```
Input: distributorId
Process:
  1. Update isVerified to true
  2. Set verifiedAt timestamp
  3. Log verification event
Output: {success: true}
```

#### `searchDistributorsByLocation(location)`
```
Input: location (string)
Process:
  1. Query where location === location
  2. Return matching documents
Output: Array<{id, ...distributorData}>
```

---

## 4. Logger Specifications

### 4.1 Logger Class (`src/utils/logger.js`)

**Purpose:** Comprehensive action logging and tracking

**Log Levels:**
- INFO - General information
- SUCCESS - Successful operations
- WARNING - Warning messages
- ERROR - Error conditions
- DEBUG - Debug information

**Logged Events:**

#### Authentication Events
```
User Action → Logger.logAuth(action, userId, details)
Example: Logger.logAuth('LOGIN_SUCCESS', 'uid123', {email, role})
```

#### Soil Management Events
```
Admin Action → Logger.logSoilAction(action, soilData)
Example: Logger.logSoilAction('POST_CREATED', {soilId, name, adminId})
```

#### Distributor Management Events
```
Admin Action → Logger.logDistributorAction(action, distributorData)
Example: Logger.logDistributorAction('POST_CREATED', {distributorId, name})
```

**Log Entry Structure:**
```json
{
  "timestamp": "ISO 8601 datetime",
  "level": "INFO|SUCCESS|WARNING|ERROR|DEBUG",
  "message": "Human readable message",
  "data": {object of relevant data},
  "userAgent": "Browser/Device info"
}
```

**Log Persistence:**
- In-memory storage (in `logs` array)
- Console output with color coding
- Export capability to JSON

---

## 5. Firestore Schema

### 5.1 Collections and Indexes

#### `users` Collection
```
Document ID: Auto-generated
Fields:
  - uid: string (Firebase Auth UID)
  - email: string (unique, indexed)
  - fullName: string
  - phone: string
  - role: string (enum: 'admin', 'user')
  - createdAt: timestamp (indexed)
  - updatedAt: timestamp
```

**Indexes:**
- `email` (ascending)
- `role` (ascending)
- `createdAt` (descending)

#### `soils` Collection
```
Document ID: Auto-generated
Fields:
  - name: string
  - type: string (indexed, enum: Sandy, Clay, Loamy, etc)
  - quality: string (enum: High, Medium, Low)
  - price: number
  - quantity: number
  - description: string
  - adminId: string (indexed)
  - createdAt: timestamp (indexed)
  - updatedAt: timestamp
  - views: number
```

**Indexes:**
- `type` + `createdAt` (for filtering and sorting)
- `adminId` + `createdAt`

#### `distributors` Collection
```
Document ID: Auto-generated
Fields:
  - name: string
  - company: string
  - location: string (indexed)
  - phone: string
  - email: string
  - products: string
  - description: string
  - adminId: string (indexed)
  - createdAt: timestamp (indexed)
  - updatedAt: timestamp
  - views: number
  - isVerified: boolean (indexed)
  - verifiedAt: timestamp
```

**Indexes:**
- `location` + `createdAt`
- `isVerified` + `createdAt`
- `adminId` + `createdAt`

### 5.2 Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read for authenticated users
    match /soils/{document=**} {
      allow read: if request.auth != null;
      allow create, update, delete: if isAdmin();
    }
    
    match /distributors/{document=**} {
      allow read: if request.auth != null;
      allow create, update, delete: if isAdmin();
    }
    
    match /users/{document=**} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if isOwner() || isAdmin();
    }
    
    function isAdmin() {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    function isOwner() {
      return request.auth.uid == resource.data.uid;
    }
  }
}
```

---

## 6. Data Flow Diagrams

### 6.1 User Registration Flow

```
┌─────────┐
│  Start  │
└────┬────┘
     │
     ▼
┌─────────────────────────┐
│ User fills registration │
│ form (email, password)  │
└────┬────────────────────┘
     │
     ▼
┌─────────────────────────┐
│ validateForm() checks   │
│ email format, password  │
│ length requirements     │
└────┬────────────────────┘
     │
     ├─ Invalid ──→ Show error message
     │
     ├─ Valid
     │
     ▼
┌──────────────────────────────┐
│ registerUser() called         │
│ - Create Firebase Auth        │
│ - Create Firestore user doc   │
└────┬─────────────────────────┘
     │
     ├─ Error ──→ Log error → Show error message
     │
     ├─ Success
     │
     ▼
┌──────────────────────────────┐
│ Log registration event       │
│ Logger.success()             │
└────┬─────────────────────────┘
     │
     ▼
┌──────────────────────────────┐
│ Redirect to Login page       │
└────┬─────────────────────────┘
     │
     ▼
┌─────────┐
│   End   │
└─────────┘
```

### 6.2 Soil Post Creation Flow

```
┌──────────────────┐
│ Admin enters     │
│ soil details     │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│ Validate input   │
│ (required fields)│
└────┬─────────────┘
     │
     ├─ Invalid ──→ Show validation error
     │
     ├─ Valid
     │
     ▼
┌────────────────────────────────┐
│ addSoilPost() called           │
│ - Prepare data                 │
│ - Add to Firestore             │
│ - Get document reference       │
└────┬───────────────────────────┘
     │
     ├─ Error ──→ Log error → Show error message
     │
     ├─ Success
     │
     ▼
┌────────────────────────────────┐
│ logSoilAction() - POST_CREATED │
│ Include: soilId, name, adminId │
└────┬───────────────────────────┘
     │
     ▼
┌────────────────────────────────┐
│ Update UI                      │
│ - Show success message         │
│ - Add to soil list             │
│ - Clear form                   │
└────┬───────────────────────────┘
     │
     ▼
┌──────────┐
│ Complete │
└──────────┘
```

---

## 7. Error Handling

### 7.1 Error Types

**Authentication Errors:**
- Invalid email format
- Weak password
- Email already in use
- User not found
- Wrong password

**Database Errors:**
- Network timeout
- Permission denied
- Document not found
- Invalid data format

**Validation Errors:**
- Missing required fields
- Invalid data types
- Value out of range

### 7.2 Error Handling Strategy

```javascript
try {
  await service.operation()
} catch (error) {
  // Categorize error
  if (error.code === 'auth/email-already-in-use') {
    // Specific handling
  }
  
  // Log error
  logger.error('Operation failed', {
    errorCode: error.code,
    errorMessage: error.message
  })
  
  // Display user-friendly message
  setError('User-friendly error message')
}
```

---

## 8. Performance Optimization

### 8.1 Code Splitting
- Lazy load route components
- Separate service files for different domains

### 8.2 Data Caching
- Store fetched soils/distributors in Context
- Implement pagination for large datasets

### 8.3 Firebase Optimization
- Use appropriate indexes for queries
- Limit document reads with pagination
- Batch write operations where possible

---

## 9. Testing Strategy

### 9.1 Unit Tests
- Logger functions
- Service functions
- Utility functions

### 9.2 Integration Tests
- Auth flow (register → login)
- CRUD operations on soils
- CRUD operations on distributors

### 9.3 E2E Tests
- Complete user journey
- Admin dashboard workflow
- Search and filter functionality

---

## 10. Deployment Architecture

### 10.1 Development Environment
- Local: `npm run dev`
- Vite dev server with HMR
- Firebase emulator for testing

### 10.2 Production Environment
- Build: `npm run build`
- Output: `dist/` folder
- Host on: Firebase Hosting / Vercel / Netlify

### 10.3 CI/CD Pipeline
```
Code Push → GitHub → Run Tests → Build → Deploy
```

---

## 11. Security Considerations

### 11.1 Authentication Security
- Password validation (min 6 chars)
- Firebase Auth handles hashing
- Session management via Auth state

### 11.2 Database Security
- Firestore rules restrict access
- Admin-only operations protected
- User data isolation

### 11.3 Client-Side Security
- Input validation before sending
- XSS protection (React auto-escapes)
- CSRF protection via Firebase

---

## 12. API Documentation

All API functions are documented with JSDoc comments in service files.

**Example:**
```javascript
/**
 * Add a new soil post (Admin only)
 * @param {Object} soilData - Soil details
 * @param {string} adminId - Admin user ID
 * @returns {Promise<{success: boolean, soilId: string}>}
 */
export const addSoilPost = async (soilData, adminId) => {
  // Implementation
}
```

---

**Document Version History:**

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Jan 2026 | Initial LLD document |

---

**Status:** Approved  
**Last Updated:** January 2026
