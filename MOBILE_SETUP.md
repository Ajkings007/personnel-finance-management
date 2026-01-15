# Mobile App Setup Guide

## Complete React Native Expo Mobile App for Personal Finance Management

This is a fully functional React Native mobile app for Android and iOS using Expo, matching the web app's design and functionality.

## ✅ What's Been Created

### 1. **Core Setup**
- ✅ Expo project with all necessary dependencies
- ✅ React Navigation with bottom tab navigator
- ✅ Axios integration with interceptors
- ✅ AsyncStorage for token persistence
- ✅ Context API for authentication

### 2. **Authentication System**
- ✅ Login screen with email/password
- ✅ Register screen with validation
- ✅ JWT token management
- ✅ Persistent login with AsyncStorage
- ✅ Auto-logout on token expiration

### 3. **Screens & Features**
- ✅ **Dashboard**: Summary cards, recent transactions, quick actions
- ✅ **Accounts**: Create accounts, view balances
- ✅ **Categories**: Create income/expense categories
- ✅ **Transactions**: Add, view transactions with full details

### 4. **Design & Styling**
- ✅ Same color scheme as web app (#667eea, #764ba2, etc.)
- ✅ Responsive mobile UI
- ✅ Bottom tab navigation
- ✅ Reusable components (Button, Input, Card, etc.)
- ✅ Pull-to-refresh on dashboard

## 📂 File Structure Created

```
mobile-app/
├── src/
│   ├── api/
│   │   └── axios.js                 # API client with interceptors
│   ├── context/
│   │   └── AuthContext.js           # Auth state management
│   ├── screens/
│   │   ├── LoginScreen.js           # Login page
│   │   ├── RegisterScreen.js        # Registration page
│   │   ├── DashboardScreen.js       # Dashboard
│   │   ├── AccountsScreen.js        # Accounts management
│   │   ├── CategoriesScreen.js      # Categories management
│   │   └── TransactionsScreen.js    # Transactions management
│   ├── components/
│   │   ├── Button.js                # Customizable button
│   │   ├── Input.js                 # Text input with label
│   │   ├── Card.js                  # Info card with gradient
│   │   ├── TransactionItem.js       # Transaction list item
│   │   └── SectionHeader.js         # Section header
│   ├── navigation/
│   │   └── RootNavigator.js         # Navigation structure
│   └── utils/
│       └── theme.js                 # Colors, spacing, shadows
├── App.js                           # Main entry point
├── app.json                         # Expo configuration
├── package.json                     # Dependencies
└── README.md                        # Documentation
```

## 🚀 Getting Started

### Step 1: Install Dependencies
```bash
cd mobile-app
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

You'll see a QR code in the terminal.

### Step 3: Run on Android

**Option A: Using Physical Device**
1. Install Expo Go app from Play Store on your Android phone
2. Scan the QR code with your camera or Expo app
3. App will open in Expo Go

**Option B: Using Android Emulator**
```bash
npm run android
```

**Option C: Manual Android Setup**
```bash
# Start Metro bundler
npm start

# In another terminal, run:
npm run android
```

### Step 4: Start Using the App
1. Register a new account
2. Create accounts, categories, and transactions
3. View dashboard with summaries
4. Manage all finances from your phone

## 🎨 Design Features

### Same Colors as Web App
- Purple gradient (#667eea → #764ba2)
- Light gray background (#f5f5f5)
- Green for income (#27ae60)
- Red for expense (#e74c3c)

### Mobile-Optimized UI
- Bottom tab navigation for easy thumb access
- Large touch targets (48dp minimum)
- Clear section headers and labels
- Pull-to-refresh on dashboard
- Loading states on all buttons
- Empty state messages

## 🔐 Security

- **JWT Token**: Stored securely in AsyncStorage
- **Interceptors**: Automatic token attachment to requests
- **401 Handling**: Auto-logout on token expiration
- **Input Validation**: All forms validated before submission
- **HTTPS Ready**: Configured for production

## 🔧 Configuration

### API Endpoint
Edit `src/api/axios.js` to change API URL:
```javascript
const API_URL = 'http://localhost:5000';
```

### For Android Emulator
If using emulator, change to:
```javascript
const API_URL = 'http://10.0.2.2:5000';
```

### Theme Customization
Edit `src/utils/theme.js` to change:
- Colors
- Spacing (padding, margins)
- Border radius
- Shadows

## 📊 API Integration

The app uses the same backend API as the web app:

```
POST   /auth/register              - Register user
POST   /auth/login                 - Login user
GET    /accounts                   - Get all accounts
POST   /accounts                   - Create account
GET    /categories                 - Get all categories
POST   /categories                 - Create category
GET    /transactions               - Get all transactions
POST   /transactions               - Create transaction
```

## 🐛 Troubleshooting

### App won't start
```bash
# Clear cache and restart
npm start -- -c
```

### Can't connect to API
1. Ensure backend is running: `cd backend && npm start`
2. Backend should be on `http://localhost:5000`
3. For emulator, use `http://10.0.2.2:5000` instead

### Emulator is slow
- Increase allocated RAM in Android Studio
- Close other apps
- Use hardware acceleration if available

### Navigation not working
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
npm start
```

### Build issues
```bash
# Clean build
expo start -c
```

## 📱 Features Available

### Dashboard
- View total balance
- View total accounts count
- See recent transactions
- Quick add income button
- Quick add expense button
- Pull-to-refresh

### Accounts
- Add new account
- Set initial balance
- View all accounts
- See account types

### Categories
- Create income categories
- Create expense categories
- View organized by type
- Easy category management

### Transactions
- Add income transactions
- Add expense transactions
- Select account
- Select category
- Set transaction date
- View transaction history

## 🚀 Building for Production

### Create Android APK/Bundle
```bash
# First, install EAS CLI
npm install -g eas-cli

# Build APK
eas build --platform android
```

### Build for iOS
```bash
eas build --platform ios
```

## 📝 Environment Variables

Create `.env` file (optional):
```
API_URL=http://localhost:5000
```

## 🔄 Syncing with Backend

The mobile app uses the exact same backend as the web app:
- Same database
- Same API endpoints
- Same authentication
- Same data validation

Both web and mobile apps will share user data in real-time.

## 📚 Component Documentation

### Button Component
```jsx
<Button
  title="Click me"
  onPress={handlePress}
  loading={isLoading}
  disabled={isDisabled}
  variant="primary"   // or "secondary"
  size="lg"           // or "md"
/>
```

### Input Component
```jsx
<Input
  label="Email"
  placeholder="Enter email"
  value={value}
  onChangeText={setText}
  secureTextEntry={false}
  keyboardType="email-address"
/>
```

### Card Component
```jsx
<Card
  title="Total Balance"
  value="₹10,000"
  type="gradient"  // or "default"
/>
```

## 🎯 Next Steps

1. **Test the app**: Register, create accounts, add transactions
2. **Deploy backend**: Ensure `npm start` in /backend works
3. **Build for distribution**: Use EAS for production APK
4. **Share with others**: Use Expo for easy sharing during development

## ✨ Key Features

✅ Full authentication system
✅ Account management
✅ Category organization
✅ Transaction tracking
✅ Real-time sync with backend
✅ Offline-ready with AsyncStorage
✅ Beautiful UI matching web app
✅ Responsive mobile design
✅ Pull-to-refresh
✅ Form validation
✅ Error handling

## 🤝 Same Backend

The mobile app connects to the exact same backend as the web app:
- Backend URL: `http://localhost:5000`
- Database: `finance_db` (MySQL)
- All API endpoints identical
- User data shared between web and mobile

## 📞 Support

For issues:
1. Check if backend is running
2. Check API URL configuration
3. Review console logs for errors
4. Ensure all npm packages installed

---

**The app is fully functional and ready to use!** Start with `npm start` and scan the QR code with your Android device using Expo Go.
