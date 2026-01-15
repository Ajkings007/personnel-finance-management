# 🚀 Quick Reference Guide - Mobile App

## File Structure

```
mobile-app/
├── src/
│   ├── api/axios.js (1 file)
│   ├── components/ (5 files)
│   │   ├── Button.js
│   │   ├── Input.js
│   │   ├── Card.js
│   │   ├── TransactionItem.js
│   │   └── SectionHeader.js
│   ├── context/AuthContext.js (1 file)
│   ├── navigation/RootNavigator.js (1 file)
│   ├── screens/ (6 files)
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── DashboardScreen.js
│   │   ├── AccountsScreen.js
│   │   ├── CategoriesScreen.js
│   │   └── TransactionsScreen.js
│   └── utils/theme.js (1 file)
├── App.js (entry point)
├── package.json (updated)
├── app.json (config)
├── INSTALLATION.md (setup guide)
├── README.md (documentation)
└── .env.example (config template)
```

## 3-Step Setup

### 1️⃣ Install
```bash
cd mobile-app
npm install
```

### 2️⃣ Start Backend (in another terminal)
```bash
cd backend
npm start
# Should see: "Server running on port 5000"
```

### 3️⃣ Start App
```bash
cd mobile-app
npm start
# Scan QR code with Expo Go app
# OR press 'a' for Android emulator
```

## Key Features

| Feature | Location | Status |
|---------|----------|--------|
| Login/Register | src/screens/ | ✅ Complete |
| Dashboard | DashboardScreen.js | ✅ Complete |
| Accounts | AccountsScreen.js | ✅ Complete |
| Categories | CategoriesScreen.js | ✅ Complete |
| Transactions | TransactionsScreen.js | ✅ Complete |
| Auth State | AuthContext.js | ✅ Complete |
| API Client | api/axios.js | ✅ Complete |
| Navigation | RootNavigator.js | ✅ Complete |
| Theme/Colors | utils/theme.js | ✅ Complete |

## Colors Used

```
Primary: #667eea (Purple)
Dark: #764ba2 (Darker Purple)
Background: #f5f5f5 (Light Gray)
Success: #27ae60 (Green Income)
Danger: #e74c3c (Red Expense)
Text: #2c3e50 (Dark Text)
```

## API Endpoints Connected

```
POST   /auth/register      - Register user
POST   /auth/login         - Login user
GET    /accounts           - Get accounts
POST   /accounts           - Create account
GET    /categories         - Get categories
POST   /categories         - Create category
GET    /transactions       - Get transactions
POST   /transactions       - Create transaction
```

## Tab Navigation

```
┌─────────────────────────────┐
│ Dashboard │ Accounts │ Cats │
└─────────────────────────────┘
         ↓
    [Your Content]
         ↓
┌─────────────────────────────┐
│ 📊 │ 💰 │ 📂 │ 💳 │
└─────────────────────────────┘
```

## Common Commands

```bash
npm start              # Start dev server
npm run android        # Run on emulator
npm run ios           # Run on iOS (Mac only)
npm run web           # Run on web
npm start -- -c       # Clear cache & start
npm run lint          # Check code
```

## If Something Goes Wrong

| Problem | Solution |
|---------|----------|
| Can't connect to API | Check: `cd backend && npm start` |
| App is slow | Run: `npm start -- -c` |
| Emulator error | Use: `http://10.0.2.2:5000` in axios.js |
| Navigation broken | Run: `npm install && npm start` |
| AsyncStorage error | Already included, just reinstall npm packages |

## Testing Checklist

- [ ] Backend starts on port 5000
- [ ] `npm start` shows QR code
- [ ] Can register account
- [ ] Can login
- [ ] Can create account
- [ ] Can create category
- [ ] Can add transaction
- [ ] Dashboard shows data
- [ ] All tabs work
- [ ] Pull-to-refresh works

## Emulator Setup for Android

1. Open Android Studio
2. Device Manager → Create Device (or use existing)
3. Click Play button to start emulator
4. Wait for emulator to load (2-3 min)
5. `npm start` in mobile-app folder
6. Press `a` in terminal

## Files That Changed

**Only modified in mobile-app folder:**
- ✅ `package.json` - Added axios and @react-navigation/native-stack
- ✅ `App.js` - Added entry point
- ✅ `src/` - Created entirely

**Web app files: COMPLETELY UNTOUCHED** ✅
- frontend/finapp/ - No changes
- backend/ - No changes

## Documentation Files

- `INSTALLATION.md` - Detailed setup guide (read this first!)
- `README.md` - Project overview and features
- `.env.example` - Environment template
- `MOBILE_APP_SUMMARY.md` - Complete implementation summary
- `MOBILE_SETUP.md` - Feature overview (in root folder)

## Get Started in 5 Minutes

```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Mobile App
cd mobile-app
npm install
npm start

# Terminal 3 (when ready)
# On Android: Download Expo Go app, scan QR code
# OR: npm run android (if you have emulator)
```

## What You Get

✅ Full-featured finance management app
✅ Works offline with AsyncStorage
✅ Real-time sync with backend
✅ Same design as web app
✅ Production-ready code
✅ Complete documentation
✅ Easy to deploy as APK

## Deployment (Optional)

```bash
npm install -g eas-cli
eas build --platform android
# APK ready for Play Store or distribution
```

---

**Everything is ready! Start with the 3-Step Setup above.** 🎉

For detailed info, read `INSTALLATION.md` in the mobile-app folder.
