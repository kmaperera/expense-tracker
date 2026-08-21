-- =============================================
-- USERS TABLE
-- =============================================

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(100) NOT NULL UNIQUE,

    password VARCHAR(255) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

-- =============================================
-- CATEGORIES TABLE
-- =============================================

CREATE TABLE categories (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    name VARCHAR(100) NOT NULL,

    type ENUM('Income', 'Expense') NOT NULL,

    is_system BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_category_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT uq_user_category
        UNIQUE (user_id, name, type)
);

-- =============================================
-- TRANSACTIONS TABLE
-- =============================================

CREATE TABLE transactions (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    category_id INT NOT NULL,

    title VARCHAR(100) NOT NULL,

    amount DECIMAL(10,2) NOT NULL,

    description TEXT,

    transaction_date DATE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_transaction_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_transaction_category
        FOREIGN KEY (category_id)
        REFERENCES categories(id)
        ON DELETE RESTRICT
);

-- =============================================
-- BUDGETS TABLE
-- =============================================

CREATE TABLE budgets (
    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    category_id INT NOT NULL,

    amount DECIMAL(12,2) NOT NULL,

    start_date DATE NOT NULL,

    end_date DATE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_budgets_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_budgets_category
        FOREIGN KEY (category_id)
        REFERENCES categories(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_budget_amount
        CHECK (amount > 0),

    CONSTRAINT chk_budget_dates
        CHECK (end_date >= start_date)
);

-- =============================================
-- BUDGET INDEXES
-- =============================================

CREATE INDEX idx_budgets_user_dates
ON budgets (
    user_id,
    start_date,
    end_date
);

CREATE INDEX idx_budgets_category
ON budgets (
    category_id
);

-- =============================================
-- FINANCIAL GOALS TABLE
-- =============================================

CREATE TABLE financial_goals (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    title VARCHAR(100) NOT NULL,

    target_amount DECIMAL(12, 2) NOT NULL,

    saved_amount DECIMAL(12, 2) NOT NULL DEFAULT 0.00,

    target_date DATE NOT NULL,

    description VARCHAR(255) NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_financial_goals_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_goal_target_amount
        CHECK (target_amount > 0),

    CONSTRAINT chk_goal_saved_amount
        CHECK (saved_amount >= 0)

);

-- =============================================
-- FINANCIAL GOALS INDEXES
-- =============================================

CREATE INDEX idx_financial_goals_user
ON financial_goals(user_id);

CREATE INDEX idx_financial_goals_target_date
ON financial_goals(target_date);

CREATE INDEX idx_financial_goals_user_target_date
ON financial_goals(user_id, target_date);

-- =============================================
-- RECURRING TRANSACTIONS TABLE
-- =============================================

CREATE TABLE recurring_transactions (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    category_id INT NOT NULL,

    title VARCHAR(100) NOT NULL,

    amount DECIMAL(12,2) NOT NULL,

    description VARCHAR(255) NULL,

    frequency ENUM(
        'Daily',
        'Weekly',
        'Monthly',
        'Yearly'
    ) NOT NULL,

    start_date DATE NOT NULL,

    next_run_date DATE NOT NULL,

    end_date DATE NULL,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_recurring_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_recurring_category
        FOREIGN KEY (category_id)
        REFERENCES categories(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_recurring_amount
        CHECK (amount > 0),

    CONSTRAINT chk_recurring_dates
        CHECK (
            end_date IS NULL
            OR end_date >= start_date
        )
);

-- =============================================
-- FINANCIAL GOALS INDEXES
-- =============================================

CREATE INDEX idx_recurring_user
ON recurring_transactions(user_id);

CREATE INDEX idx_recurring_next_run
ON recurring_transactions(next_run_date);

CREATE INDEX idx_recurring_user_next_run
ON recurring_transactions(
    user_id,
    next_run_date
);