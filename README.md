# Worker Registration Platform - Argentina

A modern full-stack platform for registering and managing service workers (electricians, plumbers, house workers, etc.) in Argentina.

## 🎯 Project Goals

- **Learning**: Master modern full-stack development
- **Technology**: Stay updated with latest web technologies
- **Backend**: Learn Node.js and Express.js
- **Infrastructure**: Understand deployment and DevOps
- **Business**: Create a real-world application for the Argentine market

## 🏗️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Modern form handling
- **Zustand** - Lightweight state management
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **Prisma** - Modern ORM
- **PostgreSQL** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing

### Infrastructure
- **Docker** - Containerization
- **Vercel** - Frontend deployment
- **Railway/Render** - Backend deployment
- **GitHub Actions** - CI/CD

## 📁 Project Structure (Monorepo)

```
contract-network/
├── package.json              # Root workspace configuration
├── .gitignore               # Git ignore rules
├── README.md                # Project overview
├── docs/                    # Documentation
│   ├── README.md
│   ├── backend/
│   ├── frontend/
│   └── learning/
├── backend/                 # Backend application
│   ├── package.json         # Backend dependencies
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Custom middleware
│   │   ├── services/        # Business logic
│   │   ├── routes/          # API routes
│   │   ├── types/           # TypeScript types
│   │   └── config/          # Configuration files
│   ├── env.example          # Environment variables template
│   └── tsconfig.json        # TypeScript configuration
├── frontend/                # Frontend application
│   ├── package.json         # Frontend dependencies
│   ├── src/
│   │   ├── app/             # Next.js App Router pages
│   │   ├── components/      # Reusable components
│   │   ├── services/        # API services
│   │   ├── stores/          # State management
│   │   └── types/           # TypeScript types
│   ├── env.example          # Environment variables template
│   └── tsconfig.json        # TypeScript configuration
└── scripts/                 # Build and deployment scripts
```

### **Why Monorepo?**
- **Clean separation** of frontend and backend dependencies
- **Independent deployment** (backend to Railway, frontend to Vercel)
- **Team autonomy** - different teams can work independently
- **Better performance** - smaller node_modules and faster builds
- **Scalable architecture** - easy to add more services later

## 🚀 Getting Started

### Prerequisites

#### **Install Node.js**
```bash
# Download from https://nodejs.org/
# Or use nvm (Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18

# Verify installation
node --version  # Should be v18.x.x or higher
npm --version   # Should be 9.x.x or higher
```

#### **Install Git**
```bash
# macOS (using Homebrew)
brew install git

# Ubuntu/Debian
sudo apt update
sudo apt install git

# Windows
# Download from https://git-scm.com/download/win

# Verify installation
git --version
```

#### **Install PostgreSQL**
```bash
# macOS (using Homebrew)
brew install postgresql
brew services start postgresql

# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Windows
# Download from https://www.postgresql.org/download/windows/

# Docker
docker run --name postgres -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres
```

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd contract-network
   ```

2. **Install all dependencies (Monorepo)**
   ```bash
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   
   # Or use the convenience script (if available)
   npm run install:all
   ```

3. **Set up environment variables**
   ```bash
   # Backend environment
   cd backend
   cp env.example .env
   # Configure your database and JWT settings
   
   # Frontend environment
   cd ../frontend
   cp env.example .env.local
   # Configure your API URL
   ```

4. **Set up the database**
   ```bash
   cd backend
   # Run the database setup script
   npm run setup:db
   # Or manually run the SQL scripts
   ```

5. **Start development servers**
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or start individually
   npm run dev:backend    # Backend on http://localhost:3001
   npm run dev:frontend   # Frontend on http://localhost:3000
   ```

## 📚 Learning Path

### Phase 1: Project Setup & Basic Structure
- [x] Initialize project structure
- [ ] Set up Next.js frontend
- [ ] Set up Express.js backend
- [ ] Configure TypeScript
- [ ] Set up database with Prisma

### Phase 2: Core Features
- [ ] User authentication (workers and clients)
- [ ] Worker registration and profiles
- [ ] Service categories and skills
- [ ] Location-based search
- [ ] Rating and review system

### Phase 3: Advanced Features
- [ ] Real-time messaging
- [ ] Payment integration (MercadoPago)
- [ ] Booking system
- [ ] Admin dashboard
- [ ] Mobile responsiveness

### Phase 4: Deployment & Infrastructure
- [ ] Docker containerization
- [ ] CI/CD pipeline
- [ ] Production deployment
- [ ] Monitoring and logging

## 🎨 Features for Argentina Market

### Localization
- Spanish language support
- Argentine phone number formats
- Local address formats
- Currency: Argentine Peso (ARS)

### Payment Integration
- MercadoPago (most popular in Argentina)
- Cash payments
- Bank transfers

### Categories
- Electricians (Electricistas)
- Plumbers (Plomeros)
- House Workers (Albañiles)
- Painters (Pintores)
- Gardeners (Jardineros)
- Cleaning Services (Servicios de Limpieza)
- And more...

## 📖 Documentation

Each major component and file has its own documentation:
- [Frontend Documentation](./docs/frontend.md)
- [Backend Documentation](./docs/backend.md)
- [Database Schema](./docs/database.md)
- [API Documentation](./docs/api.md)
- [Deployment Guide](./docs/deployment.md)

## 🤝 Contributing

This is a learning project. Feel free to:
- Ask questions
- Suggest improvements
- Report issues
- Share your learning journey

## 📄 License

This project is for educational purposes.

---

**Happy Coding! 🚀** 