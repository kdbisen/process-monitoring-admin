#!/bin/bash

# Process Monitoring Admin - Modern Setup Script (React 19 + Vite)

echo "🚀 Setting up Process Monitoring Admin Dashboard (React 19 + Vite)..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js (v18 or higher) first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Check Node.js version
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18 or higher is required. Current version: $(node --version)"
    exit 1
fi

echo "✅ Node.js version is compatible"

# Setup Backend
echo "📦 Setting up backend..."
cd backend
if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install backend dependencies"
        exit 1
    fi
else
    echo "✅ Backend dependencies already installed"
fi
cd ..

# Setup Frontend
echo "📦 Setting up frontend (React 19 + Vite)..."
cd frontend
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install frontend dependencies"
        exit 1
    fi
else
    echo "✅ Frontend dependencies already installed"
fi

# Create environment file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "Creating environment file..."
    cat > .env << EOF
# API Configuration
VITE_API_URL=http://localhost:3001/api

# Development Configuration
VITE_APP_TITLE=Process Monitoring Admin
VITE_APP_VERSION=1.0.0
EOF
    echo "✅ Environment file created"
fi

cd ..

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "✨ Modern Features:"
echo "   • React 19 with latest features"
echo "   • Vite for fast development and building"
echo "   • Framework-agnostic UI components"
echo "   • Modern CSS with CSS variables"
echo "   • Optimized bundle splitting"
echo ""
echo "🚀 To start the application:"
echo "1. Start backend:  cd backend && npm start"
echo "2. Start frontend: cd frontend && npm run dev"
echo ""
echo "🌐 URLs:"
echo "   Backend API: http://localhost:3001"
echo "   Frontend:    http://localhost:3000"
echo ""
echo "📚 Framework Replacement Guide:"
echo "   • UI Components: Replace components in src/ui/BaseComponents.jsx"
echo "   • Styling: Update src/index.css or replace with your CSS framework"
echo "   • State Management: Add Redux/Zustand in src/hooks/"
echo "   • Routing: Replace react-router-dom with your preferred router"
echo ""
echo "🔧 Development Commands:"
echo "   npm run dev     - Start development server"
echo "   npm run build   - Build for production"
echo "   npm run preview - Preview production build"
echo "   npm run lint    - Run ESLint"