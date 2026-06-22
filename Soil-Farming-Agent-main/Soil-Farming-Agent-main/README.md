# Soil Farming Agent

A comprehensive web application for managing soil and crop distributor information in agriculture. Admins can post and manage soil details and distributor information, while users can view and search through the available resources.

## 🌱 Project Overview

**Domain:** Agriculture  
**Technologies:** React, Vite, Tailwind CSS, Firebase, JavaScript  
**Difficulty Level:** Medium

### Key Features

- **Admin Dashboard:** Post and manage soil and distributor details
- **User Dashboard:** View soil and distributor information
- **Authentication:** Secure Firebase authentication system
- **Search & Filter:** Find soils and distributors by type and location
- **Logging System:** Track all user actions and admin activities
- **Responsive Design:** Mobile-friendly interface using Tailwind CSS

## 📋 System Modules

### Admin Features
- ✅ Login/Register
- ✅ Post Soil Details (name, type, quality, price, quantity, description)
- ✅ Post Distributor Details (name, company, location, phone, email, products)
- ✅ View/Edit/Delete Posts
- ✅ Verify Distributor Information

### User Features
- ✅ Login/Register
- ✅ View All Soil Details
- ✅ View All Distributor Details
- ✅ Search Soils by Type
- ✅ Search Distributors by Location

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase Account (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/soilfarming.git
   cd soilfarming
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup Firebase Configuration**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication (Email/Password)
   - Create a Firestore Database
   - Get your Firebase config credentials

4. **Create Environment File**
   - Copy `.env.example` to `.env.local`
   ```bash
   cp .env.example .env.local
   ```
   - Add your Firebase credentials:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
   VITE_FIREBASE_PROJECT_ID=your_project_id_here
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
   VITE_FIREBASE_APP_ID=your_app_id_here
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
soilfarming/
├── src/
│   ├── components/          # Reusable components
│   │   ├── nav.jsx
│   │   ├── Footer.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── ...
│   ├── Pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Soil.jsx
│   │   ├── Distributors.jsx
│   │   └── adminDashboard.jsx
│   ├── services/           # Firebase services
│   │   ├── authService.js
│   │   ├── soilService.js
│   │   └── distributorService.js
│   ├── config/            # Configuration files
│   │   └── firebase.js
│   ├── Context/           # React Context
│   │   └── Context.jsx
│   ├── utils/             # Utility functions
│   │   └── logger.js
│   ├── router/            # Routing
│   │   └── MainRoutes.jsx
│   ├── App.jsx
│   └── main.jsx
├── public/                # Static files
├── .env.example          # Environment variables template
├── package.json
├── vite.config.js
└── README.md
```

## 🗄️ Firebase Database Schema

### Collections Structure

#### `users` Collection
```json
{
  "uid": "user_uid",
  "email": "user@example.com",
  "fullName": "User Name",
  "phone": "+91xxxxxxxxxx",
  "role": "admin|user",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

#### `soils` Collection
```json
{
  "name": "Soil Type",
  "type": "Sandy/Clay/Loamy/etc",
  "quality": "High/Medium/Low",
  "price": 5000,
  "quantity": 100,
  "description": "Detailed description",
  "adminId": "admin_uid",
  "createdAt": "timestamp",
  "updatedAt": "timestamp",
  "views": 0
}
```

#### `distributors` Collection
```json
{
  "name": "Distributor Name",
  "company": "Company Name",
  "location": "City/State",
  "phone": "+91xxxxxxxxxx",
  "email": "distributor@example.com",
  "products": "List of products",
  "description": "Detailed description",
  "adminId": "admin_uid",
  "createdAt": "timestamp",
  "updatedAt": "timestamp",
  "views": 0,
  "isVerified": false,
  "verifiedAt": "timestamp"
}
```

## 🔐 Authentication Flow

1. **User Registration**
   - User enters email, password, and personal details
   - System creates Firebase Auth account
   - User record created in Firestore with role = "user"
   - Logging: Registration event logged with user ID

2. **User Login**
   - User enters email and password
   - Firebase authenticates credentials
   - User role fetched from Firestore
   - Admin users redirected to Dashboard
   - Regular users redirected to Home
   - Logging: Login event logged with role information

3. **Protected Routes**
   - Admin Dashboard requires `isAdmin = true`
   - Unauthorized users redirected to Login page
   - Session persists across page refreshes via Context

## 📝 Logging System

All user actions are logged using the custom logger in `src/utils/logger.js`.

### Logged Events

- User registration and login
- Soil post creation, updates, deletions
- Distributor post creation, updates, deletions
- Search queries and filters
- View counts for soils and distributors

### Accessing Logs

Logs are available in browser console with color-coded output:
- 🔵 INFO - General information
- 🟢 SUCCESS - Successful operations
- 🟡 WARNING - Warning messages
- 🔴 ERROR - Error messages
- 🟣 DEBUG - Debug information

## 🎨 UI/UX Features

- **Responsive Design:** Mobile-first approach with Tailwind CSS
- **Modern UI:** Clean and intuitive interface
- **Color Scheme:** Green-based theme (#1a4d2e) for agricultural feel
- **Loading States:** Visual feedback during async operations
- **Error Handling:** User-friendly error messages
- **Form Validation:** Client-side validation with helpful messages

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🔄 Workflow & Execution

### For Admin Users

1. Register as admin (requires admin setup via Firestore)
2. Login with admin credentials
3. Access Admin Dashboard
4. Add soil details and distributor information
5. Manage posts (view, edit, delete)
6. Verify distributor listings

### For Regular Users

1. Register with email
2. Login with credentials
3. View home page with soil and distributor cards
4. Browse soil details page
5. Browse distributors page
6. Search and filter information

## 📊 Code Quality Standards

- **Modularity:** Code organized into components, services, and utilities
- **Testability:** Services separated from UI components
- **Maintainability:** Clear naming conventions and documentation
- **Portability:** No OS-specific code; works on Windows, macOS, Linux
- **Safety:** Input validation and error handling throughout

## 🌐 Deployment

### Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase
firebase init hosting

# Build and deploy
npm run build
firebase deploy
```

### Alternative Hosting Options

- **Vercel:** Direct GitHub integration, automatic deployments
- **Netlify:** Drag-and-drop deployment, CI/CD
- **AWS Amplify:** Serverless hosting with CDN

## 📚 API References

### Authentication Service
- `registerUser(email, password, userData)` - Register new user
- `loginUser(email, password)` - Login user
- `logoutUser()` - Logout current user
- `getCurrentUserDetails(uid)` - Fetch user details from Firestore
- `setupAuthListener(callback)` - Monitor auth state changes

### Soil Service
- `addSoilPost(soilData, adminId)` - Add new soil post
- `getAllSoils()` - Fetch all soils
- `getSoilById(soilId)` - Fetch specific soil
- `updateSoilPost(soilId, updatedData)` - Update soil details
- `deleteSoilPost(soilId)` - Delete soil post
- `searchSoilsByType(soilType)` - Search soils by type

### Distributor Service
- `addDistributorPost(distributorData, adminId)` - Add distributor
- `getAllDistributors()` - Fetch all distributors
- `getDistributorById(distributorId)` - Fetch specific distributor
- `updateDistributorPost(distributorId, updatedData)` - Update distributor
- `deleteDistributorPost(distributorId)` - Delete distributor
- `verifyDistributor(distributorId)` - Verify distributor listing
- `searchDistributorsByLocation(location)` - Search by location

## 🐛 Troubleshooting

### Firebase Config Issues
- Verify all environment variables are correctly set
- Check Firebase project settings in console
- Ensure Firestore and Authentication are enabled

### Authentication Problems
- Clear browser cache and cookies
- Verify email is not already registered
- Check Firebase Security Rules for database access

### Build Issues
- Delete `node_modules` and run `npm install` again
- Clear Vite cache: `rm -rf .vite`
- Ensure Node.js version is 16+

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For issues and questions:
- Create an issue on GitHub
- Email: support@soilfarming.com
- Documentation: See project wiki

## 🎯 Future Enhancements

- [ ] Advanced search filters
- [ ] User reviews and ratings
- [ ] Image upload for soils and distributors
- [ ] Real-time notifications
- [ ] Payment integration
- [ ] Mobile app (React Native)
- [ ] Machine learning for crop recommendations
- [ ] Weather integration
- [ ] Inventory management system

## ✨ Credits

Developed as an agricultural technology solution to connect soil specialists, crop distributors, and farmers.

---

**Last Updated:** January 2026  
**Version:** 1.0.0
