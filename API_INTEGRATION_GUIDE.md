# API Integration Reference Guide

## Overview
All API communication is handled through the centralized Axios instance (`src/api/axios.js`).

## Authentication

### Register Endpoint
**Request:**
```javascript
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response:**
```javascript
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Login Endpoint
**Request:**
```javascript
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response:**
```javascript
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

## Token Management

### How Token is Stored
```javascript
// After successful login/register
localStorage.setItem('authToken', response.data.token);
```

### How Token is Attached
All subsequent requests automatically include:
```javascript
Authorization: Bearer <token>
```

Example:
```javascript
// Frontend code
const response = await axiosInstance.get('/accounts');

// Actual HTTP Header sent:
// Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Resource Endpoints

### Accounts

**List All Accounts**
```javascript
GET /accounts
Authorization: Bearer <token>

Response:
[
  {
    "id": 1,
    "name": "Checking Account",
    "type": "Checking",
    "balance": 5000.00,
    "user_id": 1,
    "created_at": "2024-01-29T10:00:00Z"
  },
  {
    "id": 2,
    "name": "Savings Account",
    "type": "Savings",
    "balance": 15000.00,
    "user_id": 1,
    "created_at": "2024-01-29T10:05:00Z"
  }
]
```

**Create Account**
```javascript
POST /accounts
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "name": "Emergency Fund",
  "type": "Savings",
  "balance": 3000.00
}

Response:
{
  "id": 3,
  "name": "Emergency Fund",
  "type": "Savings",
  "balance": 3000.00,
  "user_id": 1,
  "created_at": "2024-01-29T11:00:00Z"
}
```

### Categories

**List All Categories**
```javascript
GET /categories
Authorization: Bearer <token>

Response:
[
  {
    "id": 1,
    "name": "Groceries",
    "type": "Expense",
    "user_id": 1,
    "created_at": "2024-01-29T10:30:00Z"
  },
  {
    "id": 2,
    "name": "Salary",
    "type": "Income",
    "user_id": 1,
    "created_at": "2024-01-29T10:35:00Z"
  }
]
```

**Create Category**
```javascript
POST /categories
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "name": "Utilities",
  "type": "Expense"
}

Response:
{
  "id": 3,
  "name": "Utilities",
  "type": "Expense",
  "user_id": 1,
  "created_at": "2024-01-29T11:15:00Z"
}
```

### Transactions

**List All Transactions**
```javascript
GET /transactions
Authorization: Bearer <token>

Response:
[
  {
    "id": 1,
    "amount": 50.00,
    "type": "Expense",
    "description": "Weekly groceries",
    "account_id": 1,
    "category_id": 1,
    "user_id": 1,
    "created_at": "2024-01-29T11:30:00Z"
  },
  {
    "id": 2,
    "amount": 3000.00,
    "type": "Income",
    "description": "Monthly salary",
    "account_id": 2,
    "category_id": 2,
    "user_id": 1,
    "created_at": "2024-01-29T11:35:00Z"
  }
]
```

**Create Transaction**
```javascript
POST /transactions
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "amount": 120.50,
  "type": "Expense",
  "description": "Gas station",
  "account_id": 1,
  "category_id": 5
}

Response:
{
  "id": 3,
  "amount": 120.50,
  "type": "Expense",
  "description": "Gas station",
  "account_id": 1,
  "category_id": 5,
  "user_id": 1,
  "created_at": "2024-01-29T12:00:00Z"
}
```

## Error Responses

### 401 Unauthorized
```javascript
// Triggered when:
// - No token provided
// - Token expired
// - Token invalid

Response Status: 401
{
  "message": "Unauthorized",
  "error": "Invalid or expired token"
}

// Frontend automatically:
// 1. Removes token from localStorage
// 2. Redirects to /login
```

### 400 Bad Request
```javascript
Response Status: 400
{
  "message": "Validation failed",
  "errors": {
    "email": "Email is required",
    "password": "Password must be at least 6 characters"
  }
}
```

### 500 Server Error
```javascript
Response Status: 500
{
  "message": "Internal server error",
  "error": "Database connection failed"
}
```

## Frontend Implementation Examples

### Making API Calls

**Using in Components:**
```javascript
import axiosInstance from '../api/axios';

// In a component
const [accounts, setAccounts] = useState([]);

useEffect(() => {
  const fetchAccounts = async () => {
    try {
      const response = await axiosInstance.get('/accounts');
      setAccounts(response.data);
    } catch (error) {
      console.error('Failed to fetch accounts:', error);
      // Error handling
    }
  };
  fetchAccounts();
}, []);
```

### Posting Data
```javascript
const handleCreateAccount = async (formData) => {
  try {
    const response = await axiosInstance.post('/accounts', {
      name: formData.name,
      type: formData.type,
      balance: parseFloat(formData.balance)
    });
    console.log('Account created:', response.data);
  } catch (error) {
    console.error('Failed to create account:', error.response?.data);
  }
};
```

## Account Types (Enum)
- Checking
- Savings
- Credit Card
- Loan
- Investment

## Category Types (Enum)
- Income
- Expense

## Transaction Types (Enum)
- Income
- Expense

## Important Notes

1. **Token Storage**: Token is stored in localStorage and persists across page refreshes
2. **Token Expiration**: When token expires, user is automatically logged out
3. **Request Format**: All POST requests must include Content-Type: application/json
4. **Response Format**: All responses use snake_case for field names
5. **Date Format**: All dates are in ISO 8601 format (2024-01-29T12:00:00Z)
6. **Numbers**: All monetary values are numbers (not strings)

## Testing API Calls

You can test API endpoints using:
- Postman
- Thunder Client
- cURL
- Frontend application

Example using cURL:
```bash
# Register
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'

# Get Accounts (with token)
curl -X GET http://localhost:3000/accounts \
  -H "Authorization: Bearer <your_token_here>"
```

## Common Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid data |
| 401 | Unauthorized - Need authentication |
| 403 | Forbidden - Don't have permission |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Backend issue |

---

All frontend code handles these responses automatically. This guide is for reference when debugging or testing the API directly.
