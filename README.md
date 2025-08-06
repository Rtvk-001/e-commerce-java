# VEXO - Futuristic E-commerce Platform

A premium, modern e-commerce application built with Spring Boot, Thymeleaf, MongoDB, and React. Inspired by futuristic design principles and featuring a sleek, high-end user experience.

![VEXO E-commerce](https://img.shields.io/badge/VEXO-Futuristic%20E--commerce-blue?style=for-the-badge&logo=react)

## 🚀 Features

### Frontend (React)
- **Modern UI/UX**: Premium, futuristic design with smooth animations
- **Responsive Design**: Fully responsive across all devices
- **Real-time Cart**: Live cart updates with localStorage persistence
- **Product Search**: Advanced search with filters and categories
- **User Authentication**: Secure login/register with JWT
- **Product Catalog**: Beautiful product cards with hover effects
- **Shopping Cart**: Interactive cart with quantity management
- **Wishlist**: Save favorite products
- **Smooth Animations**: Framer Motion powered transitions

### Backend (Spring Boot)
- **RESTful API**: Complete REST API with proper HTTP methods
- **JWT Authentication**: Secure token-based authentication
- **MongoDB Integration**: NoSQL database for scalability
- **Product Management**: Full CRUD operations for products
- **User Management**: User registration, authentication, and profiles
- **Order Management**: Complete order processing system
- **Search & Filtering**: Advanced product search capabilities
- **Data Seeding**: Sample products for immediate testing

### Security
- **JWT Tokens**: Secure authentication
- **Password Encryption**: BCrypt password hashing
- **CORS Configuration**: Proper cross-origin resource sharing
- **Input Validation**: Comprehensive form validation
- **Role-based Access**: Admin and user roles

## 🛠️ Tech Stack

### Frontend
- **React 18**: Modern React with hooks
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Smooth animations and transitions
- **React Router**: Client-side routing
- **React Query**: Server state management
- **Axios**: HTTP client
- **Lucide React**: Beautiful icons
- **React Hook Form**: Form handling
- **React Hot Toast**: Toast notifications

### Backend
- **Spring Boot 3.2**: Latest Spring Boot version
- **Spring Security**: Authentication and authorization
- **Spring Data MongoDB**: MongoDB integration
- **Thymeleaf**: Server-side templating
- **JWT**: JSON Web Tokens
- **Maven**: Dependency management
- **Java 17**: Modern Java features

### Database
- **MongoDB**: NoSQL database
- **MongoDB Compass**: Database management tool

## 📦 Installation & Setup

### Prerequisites
- Java 17 or higher
- Node.js 16 or higher
- MongoDB 5.0 or higher
- Maven 3.6 or higher

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd e-commerce
   ```

2. **Start MongoDB**
   ```bash
   # Start MongoDB service
   sudo systemctl start mongod
   
   # Or using Docker
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

3. **Configure Backend**
   ```bash
   cd backend
   
   # Update application.properties if needed
   # Default MongoDB connection: mongodb://localhost:27017/vexo_ecommerce
   ```

4. **Run Backend**
   ```bash
   # Using Maven
   mvn spring-boot:run
   
   # Or build and run
   mvn clean install
   java -jar target/ecommerce-0.0.1-SNAPSHOT.jar
   ```

   The backend will start on `http://localhost:8080`

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

   The frontend will start on `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

## 🗄️ Database Schema

### Collections

#### Users
```json
{
  "_id": "ObjectId",
  "email": "String (unique)",
  "username": "String (unique)",
  "password": "String (encrypted)",
  "firstName": "String",
  "lastName": "String",
  "role": "String (USER/ADMIN)",
  "enabled": "Boolean",
  "createdAt": "DateTime",
  "updatedAt": "DateTime"
}
```

#### Products
```json
{
  "_id": "ObjectId",
  "name": "String",
  "description": "String",
  "category": "String",
  "brand": "String",
  "price": "BigDecimal",
  "originalPrice": "BigDecimal",
  "stockQuantity": "Integer",
  "images": ["String"],
  "mainImage": "String",
  "tags": ["String"],
  "featured": "Boolean",
  "active": "Boolean",
  "rating": "Double",
  "reviewCount": "Integer",
  "createdAt": "DateTime",
  "updatedAt": "DateTime"
}
```

#### Orders
```json
{
  "_id": "ObjectId",
  "userId": "String",
  "orderNumber": "String",
  "items": [OrderItem],
  "subtotal": "BigDecimal",
  "tax": "BigDecimal",
  "shipping": "BigDecimal",
  "total": "BigDecimal",
  "status": "String",
  "paymentStatus": "String",
  "orderDate": "DateTime",
  "updatedAt": "DateTime"
}
```

## 🚀 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Products
- `GET /api/products` - Get all products (with pagination)
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/featured` - Get featured products
- `GET /api/products/search?q={query}` - Search products
- `GET /api/products/category/{category}` - Get products by category
- `GET /api/products/categories` - Get all categories
- `GET /api/products/brands` - Get all brands

### Users (Protected)
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Orders (Protected)
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/{id}` - Get order by ID

## 🎨 Design Features

### Color Palette
- **Primary**: Blue gradient (#0ea5e9 to #0284c7)
- **Secondary**: Purple gradient (#d946ef to #c026d3)
- **Accent**: Orange (#f97316)
- **Dark**: Slate grays (#0f172a to #64748b)

### Typography
- **Primary Font**: Inter (Clean, modern)
- **Display Font**: Poppins (Headings, emphasis)

### Animations
- **Page Transitions**: Smooth fade and slide effects
- **Hover Effects**: Scale and glow animations
- **Loading States**: Custom spinners and skeletons
- **Micro-interactions**: Button clicks, form submissions

## 🔧 Configuration

### Environment Variables

#### Backend (.env or application.properties)
```properties
# Server
server.port=8080
server.servlet.context-path=/api

# MongoDB
spring.data.mongodb.uri=mongodb://localhost:27017/vexo_ecommerce

# JWT
jwt.secret=your-secret-key
jwt.expiration=86400000

# CORS
spring.web.cors.allowed-origins=http://localhost:3000
```

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:8080
```

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🧪 Testing

### Backend Testing
```bash
cd backend
mvn test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment
1. Build the JAR file:
   ```bash
   mvn clean package
   ```

2. Deploy to your preferred platform (Heroku, AWS, etc.)

### Frontend Deployment
1. Build the production bundle:
   ```bash
   npm run build
   ```

2. Deploy the `build` folder to your hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from [VEXO Dribbble](https://dribbble.com/shots/25471876-VEXO-Futuristic-E-commerce-Website)
- Icons from [Lucide React](https://lucide.dev/)
- Images from [Unsplash](https://unsplash.com/)

## 📞 Support

For support, email support@vexo.com or create an issue in the repository.

---

**VEXO** - Experience the future of e-commerce 🚀 