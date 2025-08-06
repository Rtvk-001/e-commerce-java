#!/bin/bash

echo "🚀 VEXO E-commerce Setup Script"
echo "================================"

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "❌ Java is not installed. Please install Java 17 or higher."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16 or higher."
    exit 1
fi

# Check if Maven is installed
if ! command -v mvn &> /dev/null; then
    echo "❌ Maven is not installed. Please install Maven 3.6 or higher."
    exit 1
fi

echo "✅ Prerequisites check completed!"

# Setup Backend
echo ""
echo "🔧 Setting up Backend..."
cd backend

# Check if Maven dependencies need to be downloaded
if [ ! -d "target" ]; then
    echo "📦 Downloading Maven dependencies..."
    mvn clean install -DskipTests
fi

echo "✅ Backend setup completed!"

# Setup Frontend
echo ""
echo "🔧 Setting up Frontend..."
cd ../frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing Node.js dependencies..."
    npm install
fi

echo "✅ Frontend setup completed!"

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "To start the application:"
echo ""
echo "1. Start the backend:"
echo "   cd backend"
echo "   mvn spring-boot:run"
echo ""
echo "2. In a new terminal, start the frontend:"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "3. Open your browser and navigate to:"
echo "   http://localhost:3000"
echo ""
echo "Backend API will be available at:"
echo "   http://localhost:8080/api"
echo ""
echo "Happy coding! 🚀" 