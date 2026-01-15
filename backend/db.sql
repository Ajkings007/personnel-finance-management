CREATE DATABASE finance_db;
USE finance_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(100),
  password_hash VARCHAR(255),
  name VARCHAR(100)
);

CREATE TABLE accounts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50),
  type VARCHAR(20),
  balance DOUBLE,
  user_id INT
);

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50),
  type VARCHAR(20),
  user_id INT
);

CREATE TABLE transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  amount DOUBLE,
  type VARCHAR(20),
  description VARCHAR(100),
  account_id INT,
  category_id INT,
  user_id INT,
  created_at DATE DEFAULT CURDATE()
);

CREATE TABLE budgets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT,
  amount DECIMAL(10,2),
  period VARCHAR(20),
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  user_id INT
);

CREATE TABLE recurring_transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  account_id INT,
  type VARCHAR(20),
  amount DECIMAL(10,2),
  description VARCHAR(255),
  frequency VARCHAR(20),     
  next_occurrence DATE,
  end_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  category_id INT,
  user_id INT
);

CREATE TABLE reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  type VARCHAR(50),          
  period_start DATE,
  period_end DATE,
  generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  data JSON
);
