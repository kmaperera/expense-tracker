-- -- =====================================================
-- -- Expense Tracker Database
-- -- =====================================================
-- -- Project: Expense Tracker
-- -- Author : Malith Perera
-- -- Version: 1.0
-- -- =====================================================

-- -- -----------------------------
-- -- Create Database
-- -- -----------------------------
-- DROP DATABASE IF EXISTS expense_tracker_db;

-- CREATE DATABASE expense_tracker_db;

-- USE expense_tracker_db;

-- -- =====================================================
-- -- USERS TABLE
-- -- =====================================================

-- CREATE TABLE users (
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     name VARCHAR(100) NOT NULL,
--     email VARCHAR(255) NOT NULL UNIQUE,
--     password VARCHAR(255) NOT NULL,

--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
--         ON UPDATE CURRENT_TIMESTAMP
-- );

-- -- =====================================================
-- -- CATEGORIES TABLE
-- -- =====================================================

-- CREATE TABLE categories (
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     name VARCHAR(100) NOT NULL,

--     type ENUM('Income', 'Expense') NOT NULL,

--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

-- -- =====================================================
-- -- TRANSACTIONS TABLE
-- -- =====================================================

-- CREATE TABLE transactions (
--     id INT AUTO_INCREMENT PRIMARY KEY,

--     user_id INT NOT NULL,

--     category_id INT NOT NULL,

--     type ENUM('Income', 'Expense') NOT NULL,

--     amount DECIMAL(10,2) NOT NULL,

--     description TEXT,

--     transaction_date DATE NOT NULL,

--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

--     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
--         ON UPDATE CURRENT_TIMESTAMP,

--     CONSTRAINT fk_transaction_user
--         FOREIGN KEY (user_id)
--         REFERENCES users(id)
--         ON DELETE CASCADE,

--     CONSTRAINT fk_transaction_category
--         FOREIGN KEY (category_id)
--         REFERENCES categories(id)
-- );

-- -- =====================================================
-- -- DEFAULT CATEGORIES
-- -- =====================================================

-- INSERT INTO categories (name, type) VALUES
-- -- Income
-- ('Salary', 'Income'),
-- ('Freelancing', 'Income'),
-- ('Business', 'Income'),
-- ('Investment', 'Income'),
-- ('Bonus', 'Income'),
-- ('Other Income', 'Income'),

-- -- Expense
-- ('Food', 'Expense'),
-- ('Transport', 'Expense'),
-- ('Bills', 'Expense'),
-- ('Shopping', 'Expense'),
-- ('Entertainment', 'Expense'),
-- ('Healthcare', 'Expense'),
-- ('Education', 'Expense'),
-- ('Travel', 'Expense'),
-- ('Other Expense', 'Expense');