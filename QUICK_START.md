# 🚀 Quick Start Guide - Personal Finance Management Frontend

## Installation (2 minutes)

```bash
cd frontend/finapp
npm install
cp .env.example .env
npm run dev
```

✅ App running at: `http://localhost:5173`

## What's Ready to Use

### 🔐 Authentication Pages
- **Login** (`/login`) - User login
- **Register** (`/register`) - Create new account

### 📊 Authenticated Pages (Protected)
- **Dashboard** (`/dashboard`) - Overview of all data
- **Accounts** (`/accounts`) - Manage bank accounts
- **Categories** (`/categories`) - Create expense/income categories
- **Transactions** (`/transactions`) - Record and view transactions

## File Structure at a Glance

```
frontend/finapp/src/
├── api/axios.js                    # API client
├── context/AuthContext.jsx         # Auth state
├── components/
│   ├── Navbar.jsx                  # Navigation
│   └── ProtectedRoute.jsx          # Route guards
└── pages/
    ├── Login.jsx / Register.jsx    # Auth pages
    ├── Dashboard.jsx               # Overview
    ├── Accounts.jsx                # Accounts
    ├── Categories.jsx              # Categories
    └── Transactions.jsx            # Transactions
```

## Available Commands

```bash
npm run dev       # Start development (Vite) - port 5173
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # Run linter
```

## Configuration

### Environment Variables (.env)
```
VITE_API_URL=http://localhost:3000
```

Change this if your backend is on a different port.

## API Integration

All API calls are automatic:
- JWT token stored in localStorage
- Token auto-attached to all requests
- Auto-logout on 401 errors
- Error handling built-in

## Key Features

✅ User authentication with JWT  
✅ Protected routes  
✅ Multiple account types  
✅ Income/Expense categories  
✅ Transaction tracking  
✅ Dashboard summary  
✅ Responsive design  
✅ Error handling  
✅ Form validation  

## First Test Run

1. **Register**
   - Go to http://localhost:5173/register
   - Fill in name, email, password
   - Click Register

2. **Dashboard**
   - Automatically redirected to dashboard
   - See empty cards (no data yet)

3. **Create Account**
   - Click "Accounts" in navbar
   - Click "+ Add Account"
   - Fill in account details
   - Click "Create Account"

4. **Create Categories**
   - Click "Categories" in navbar
   - Click "+ Add Category"
   - Create a few expense and income categories

5. **Add Transaction**
   - Click "Transactions" in navbar
   - Click "+ Add Transaction"
   - Select account and category
   - Add transaction amount and description
   - Click "Add Transaction"

6. **View Dashboard**
   - Click "Dashboard" to see summary

## Frontend Tech Stack

- React 19
- Vite (build tool)
- React Router v6
- Axios
- Context API
- Pure CSS

## Backend Requirements

Your backend API must be running with these endpoints:

```
POST   /auth/register
POST   /auth/login
GET    /accounts
POST   /accounts
GET    /categories
POST   /categories
GET    /transactions
POST   /transactions
```

All responses should include proper JWT token handling.

## Troubleshooting

**"Can't connect to API"**
- Check backend is running on port 3000
- Update VITE_API_URL in .env if needed

**"Login/Register not working"**
- Check backend auth endpoints
- Check browser console for errors

**"Routes not working"**
- Make sure you're navigating after login
- Check if token is in localStorage

**"Form not submitting"**
- Check form validation requirements
- Check browser console for API errors

## File Summary

| File | Purpose |
|------|---------|
| App.jsx | Main app & routing |
| AuthContext.jsx | Auth state management |
| axios.js | API client with interceptors |
| Navbar.jsx | Navigation component |
| ProtectedRoute.jsx | Route protection |
| Login.jsx | Login page |
| Register.jsx | Register page |
| Dashboard.jsx | Overview dashboard |
| Accounts.jsx | Account management |
| Categories.jsx | Category management |
| Transactions.jsx | Transaction management |

## CSS Styling

- Modern gradient backgrounds
- Responsive grid layouts
- Color scheme: Purple (#667eea) & Dark Purple (#764ba2)
- Income: Green badges
- Expense: Red badges
- Mobile-friendly

## Production Ready

✅ Build passes without errors  
✅ All pages functional  
✅ API integration complete  
✅ Error handling implemented  
✅ Form validation working  
✅ Responsive design applied  

## Next Steps

1. Start the backend API (if not running)
2. Run `npm run dev` in frontend folder
3. Test all features
4. Deploy when ready

---

**Questions? Check FRONTEND_README.md or FRONTEND_SETUP.md for detailed documentation.**

**Status: ✅ READY TO USE**
