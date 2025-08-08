-- Setup script for Contract Network Database
-- This script creates a new database and user for our worker platform

-- Create a new user for our application
CREATE USER contract_network_user WITH PASSWORD 'contract123';

-- Create the database
CREATE DATABASE contract_network_db;

-- Grant privileges to the user
GRANT ALL PRIVILEGES ON DATABASE contract_network_db TO contract_network_user;

-- Connect to the new database
\c contract_network_db;

-- Create the workers table
CREATE TABLE workers (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(100) UNIQUE,
  phone VARCHAR(20),
  dni VARCHAR(20) UNIQUE,
  business_name VARCHAR(100),
  description TEXT,
  address TEXT,
  city VARCHAR(50),
  province VARCHAR(50),
  postal_code VARCHAR(10),
  hourly_rate DECIMAL(10,2),
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create the services table
CREATE TABLE services (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  description TEXT,
  category VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create the worker_services table (many-to-many relationship)
CREATE TABLE worker_services (
  id SERIAL PRIMARY KEY,
  worker_id INTEGER REFERENCES workers(id),
  service_id INTEGER REFERENCES services(id),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create the reviews table
CREATE TABLE reviews (
  id SERIAL PRIMARY KEY,
  worker_id INTEGER REFERENCES workers(id),
  customer_name VARCHAR(100) NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Grant permissions on all tables to our user
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO contract_network_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO contract_network_user;

-- Insert some sample data
INSERT INTO services (name, description, category) VALUES
('Electrician', 'Electrical installations and repairs', 'Home'),
('Plumber', 'Plumbing installations and repairs', 'Home'),
('Painter', 'Interior and exterior painting', 'Home'),
('Gardener', 'Landscaping and garden maintenance', 'Outdoor');

-- Insert sample workers
INSERT INTO workers (first_name, last_name, email, phone, business_name, hourly_rate) VALUES
('Juan', 'Pérez', 'juan@email.com', '+54 11 1234-5678', 'Juan Electricidad', 1500.00),
('María', 'González', 'maria@email.com', '+54 11 8765-4321', 'María Plomería', 1800.00),
('Carlos', 'López', 'carlos@email.com', '+54 11 5555-1234', 'Carlos Albañilería', 1200.00);

-- Connect workers to services
INSERT INTO worker_services (worker_id, service_id) VALUES
(1, 1), -- Juan is an Electrician
(2, 2), -- María is a Plumber
(3, 3); -- Carlos is a Painter

-- Insert sample reviews
INSERT INTO reviews (worker_id, customer_name, rating, comment) VALUES
(1, 'Ana Martínez', 5, 'Excelente trabajo eléctrico, muy profesional'),
(2, 'Roberto Silva', 4, 'Muy buena plomería, llegó a tiempo'),
(3, 'Lucía Fernández', 5, 'Pintura perfecta, muy satisfecha');

-- Show the results
SELECT 'Database setup completed successfully!' as status;
