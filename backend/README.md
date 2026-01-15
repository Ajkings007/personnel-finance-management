# Backend - Personal Finance Management System

Node.js + Express backend API for the Personal Finance Management System.

## Directory Structure

```
backend/
├── config/
│   └── dbUtil.js          # MySQL database connection
├── controllers/
│   ├── authController.js       # Authentication logic
│   ├── accountController.js    # Account management
│   ├── categoryController.js   # Category management
│   ├── transactionController.js # Transaction management
│   ├── budgetController.js     # Budget management
│   └── recurringController.js  # Recurring transactions
├── middleware/
│   └── authMiddleware.js   # JWT verification
├── routes/
│   ├── authRoutes.js           # Auth endpoints
│   ├── accountRoutes.js        # Account endpoints
│   ├── categoryRoutes.js       # Category endpoints
│   ├── transactionRoutes.js    # Transaction endpoints
│   ├── budgetRoutes.js         # Budget endpoints
│   └── recurringRoutes.js      # Recurring transaction endpoints
├── db.sql                  # Database schema
├── server.js               # Main server file
└── package.json            # Dependencies
```

## Prerequisites

- Node.js 14+
- MySQL 8.0+

## Installation

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up database:
```bash
mysql -u root -p < db.sql
```

4. Configure database connection in `config/dbUtil.js` if needed

## Running the Server

Start the development server:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Accounts
- `GET /accounts` - Get all accounts
- `POST /accounts` - Create account
- `PUT /accounts/:id` - Update account
- `DELETE /accounts/:id` - Delete account

### Categories
- `GET /categories` - Get all categories
- `POST /categories` - Create category
- `PUT /categories/:id` - Update category
- `DELETE /categories/:id` - Delete category

### Transactions
- `GET /transactions` - Get all transactions
- `POST /transactions` - Create transaction
- `PUT /transactions/:id` - Update transaction
- `DELETE /transactions/:id` - Delete transaction

### Budgets
- `GET /budgets` - Get all budgets
- `POST /budgets` - Create budget
- `PUT /budgets/:id` - Update budget
- `DELETE /budgets/:id` - Delete budget

### Recurring Transactions
- `GET /recurring` - Get all recurring transactions
- `POST /recurring` - Create recurring transaction
- `PUT /recurring/:id` - Update recurring transaction
- `DELETE /recurring/:id` - Delete recurring transaction

## Database Configuration

Edit `config/dbUtil.js` to configure your MySQL connection:

```javascript
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'finance_db'
});
```

## Environment Variables

Create a `.env` file in the backend folder:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=adi098
DB_NAME=finance_db
PORT=5000
JWT_SECRET=your_secret_key
```

## Security

- All routes (except auth) are protected with JWT authentication
- Passwords are hashed using bcrypt
- CORS is configured to allow only frontend requests

## Error Handling

- All endpoints include proper error handling
- Returns appropriate HTTP status codes
- Error messages are descriptive for debugging

## Testing

To test the API, use:
- Postman
- Insomnia
- cURL
- Frontend application

## Deployment

For production:
1. Set environment variables
2. Use a process manager like PM2
3. Configure reverse proxy (nginx)
4. Enable HTTPS
5. Use environment-specific database

## Troubleshooting

**Database connection error:**
- Verify MySQL is running
- Check credentials in `config/dbUtil.js`
- Ensure database exists

**Token expired:**
- Frontend will automatically redirect to login
- User needs to login again

**CORS errors:**
- Check frontend URL in server.js CORS configuration
- Ensure frontend is making requests to correct API URL

## License

MIT

## Support

For issues or questions, refer to the main README or check the Frontend README for integration details.
