# Personal Finance Management App - Frontend

A modern React frontend for managing personal finances with accounts, categories, and transactions.

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **CSS** - Styling

## Prerequisites

- Node.js 16+ and npm
- Backend API running on `http://localhost:3000`

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend/finapp
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your backend API URL (if different):
```
VITE_API_URL=http://localhost:3000
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── api/
│   └── axios.js              # Axios instance with interceptors
├── context/
│   └── AuthContext.jsx        # Authentication context
├── pages/
│   ├── Login.jsx              # Login page
│   ├── Register.jsx           # Registration page
│   ├── Dashboard.jsx          # Dashboard page
│   ├── Accounts.jsx           # Accounts management
│   ├── Categories.jsx         # Categories management
│   └── Transactions.jsx       # Transactions management
├── components/
│   ├── Navbar.jsx             # Navigation bar
│   ├── ProtectedRoute.jsx     # Route protection
│   └── styles/                # Component styles
├── App.jsx                    # Main app component
├── main.jsx                   # Entry point
└── index.css                  # Global styles
```

## Features

### Authentication
- User registration
- User login
- JWT token management
- Protected routes

### Dashboard
- Total accounts overview
- Total balance summary
- Recent transactions
- Account list

### Accounts
- Create new accounts
- View all accounts
- Account types: Checking, Savings, Credit Card, Loan, Investment
- Display account balance

### Categories
- Create expense and income categories
- View categories by type
- Categorize transactions

### Transactions
- Add income and expense transactions
- Link transactions to accounts and categories
- View transaction history
- Filter by type

## API Integration

All API calls are made through a centralized Axios instance that:
- Automatically attaches JWT token from localStorage
- Handles authentication errors
- Redirects to login on token expiration

### Authentication Endpoints
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Resource Endpoints
- `GET /accounts` - List all accounts
- `POST /accounts` - Create account
- `GET /categories` - List all categories
- `POST /categories` - Create category
- `GET /transactions` - List all transactions
- `POST /transactions` - Create transaction

## Error Handling

- Authentication errors redirect to login
- API errors are displayed to the user
- Network errors are caught and logged
- Form validation on client-side

## Environment Variables

Create a `.env` file with:

```
VITE_API_URL=http://localhost:3000
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Budget tracking
- Recurring transactions
- Reports and charts
- Transaction search and filtering
- Dark mode
- Export to CSV/PDF
- Mobile responsive improvements

## License

MIT

## Support

For issues or questions, please open an issue in the repository.
