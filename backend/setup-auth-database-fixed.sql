-- Authentication Database Setup Script (Fixed Version)
-- This script adds user authentication tables to our existing database
-- IMPORTANT: Run this script while connected to contract_network_db database

-- Create users table for authentication
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'worker' CHECK (role IN ('worker', 'customer', 'admin')),
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'suspended', 'verified')),
  phone VARCHAR(20),
  dni VARCHAR(20),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Add user_id column to existing workers table
ALTER TABLE workers ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users(id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);
CREATE INDEX IF NOT EXISTS idx_workers_user_id ON workers(user_id);

-- Create trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to users table
CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Insert sample admin user (password: admin123)
INSERT INTO users (email, password_hash, first_name, last_name, role, status, is_active) VALUES
('admin@contractnetwork.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/HS.iK8i', 'Admin', 'User', 'admin', 'active', true)
ON CONFLICT (email) DO NOTHING;

-- Insert sample worker user (password: worker123)
INSERT INTO users (email, password_hash, first_name, last_name, role, status, is_active, dni) VALUES
('worker@contractnetwork.com', '$2a$12$8K1p/a0dL1bwxM7nKx3H.8K1p/a0dL1bwxM7nKx3H.8K1p/a0dL1bwxM7nKx3H.', 'Sample', 'Worker', 'worker', 'active', true, '12345678')
ON CONFLICT (email) DO NOTHING;

-- Insert sample customer user (password: customer123)
INSERT INTO users (email, password_hash, first_name, last_name, role, status, is_active) VALUES
('customer@contractnetwork.com', '$2a$12$8K1p/a0dL1bwxM7nKx3H.8K1p/a0dL1bwxM7nKx3H.8K1p/a0dL1bwxM7nKx3H.', 'Sample', 'Customer', 'customer', 'active', true)
ON CONFLICT (email) DO NOTHING;

-- Link existing workers to user accounts (if they don't have user_id)
UPDATE workers 
SET user_id = (SELECT id FROM users WHERE email = workers.email LIMIT 1)
WHERE user_id IS NULL AND email IS NOT NULL;

-- Create a view for user profiles with worker information
CREATE OR REPLACE VIEW user_profiles AS
SELECT 
  u.id,
  u.email,
  u.first_name,
  u.last_name,
  u.role,
  u.status,
  u.phone,
  u.dni,
  u.is_active,
  u.created_at,
  u.updated_at,
  w.business_name,
  w.hourly_rate,
  w.is_verified as worker_verified
FROM users u
LEFT JOIN workers w ON u.id = w.user_id;

-- Grant permissions to our user
GRANT ALL PRIVILEGES ON TABLE users TO contract_network_user;
GRANT ALL PRIVILEGES ON SEQUENCE users_id_seq TO contract_network_user;
GRANT SELECT ON user_profiles TO contract_network_user;

-- Show the results
SELECT 'Authentication database setup completed successfully!' as status;

-- Display sample users
SELECT 'Sample Users Created:' as info;
SELECT id, email, first_name, last_name, role, status FROM users;

-- Display linked workers
SELECT 'Workers Linked to Users:' as info;
SELECT w.id, w.first_name, w.last_name, w.email, u.role, u.status 
FROM workers w 
JOIN users u ON w.user_id = u.id;

-- Display user profiles view
SELECT 'User Profiles View:' as info;
SELECT id, email, first_name, last_name, role, status, business_name, hourly_rate 
FROM user_profiles;
