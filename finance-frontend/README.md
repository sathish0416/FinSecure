# FinSecure: Complete Financial Management System

A comprehensive full-stack financial dashboard application with role-based access control, built with Spring Boot backend and React frontend.

## 🏗️ Architecture Overview

### Backend (Spring Boot)
- **Framework**: Spring Boot 4.0.5 with Java 17
- **Security**: JWT Authentication with Role-Based Access Control (RBAC)
- **Database**: PostgreSQL with JPA/Hibernate
- **API Documentation**: SpringDoc OpenAPI (Swagger)
- **Features**: User management, financial records, analytics, and comprehensive access control

### Frontend (React + Vite)
- **Framework**: React 19.2.4 with Vite
- **UI**: Modern glass morphism design with custom CSS
- **State Management**: React Context API
- **HTTP Client**: Axios with automatic JWT injection
- **Routing**: React Router with protected routes
- **Icons**: Lucide React

## 🎯 Features

### 🔐 Authentication & Authorization
- **JWT-based authentication** with secure token management
- **Role-based access control** with three distinct roles:
  - **VIEWER**: Read-only access to financial data
  - **ANALYST**: Advanced analytics and filtering capabilities
  - **ADMIN**: Full system control including user and transaction management

### 📊 Role-Based Dashboards

#### 📖 Viewer Dashboard
- Financial overview (balance, income, expenses)
- Category-wise spending analysis
- Monthly trends visualization
- Read-only access with clear permission indicators

#### 🔍 Analyst Dashboard
- All viewer features +
- Advanced transaction filtering and search
- Data export capabilities (CSV format)
- Enhanced analytics with percentage calculations
- Detailed category and monthly performance metrics

#### ⚙️ Admin Dashboard
- Complete system administration
- Transaction CRUD operations (Create, Read, Update, Delete)
- User management interface with role assignment
- Quick action buttons for common tasks
- Full data access and modification capabilities

### 💼 Financial Management
- **Transaction Management**: Complete CRUD operations for financial records
- **Category Analysis**: Visual breakdown of spending by category
- **Monthly Trends**: Track income and expenses over time
- **Real-time Updates**: Automatic data refresh and synchronization
- **Data Export**: CSV export for external analysis

### 🎨 User Experience
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Modern UI**: Glass morphism design with smooth animations
- **Error Handling**: Comprehensive error states and user feedback
- **Loading States**: Professional loading indicators
- **Accessibility**: Semantic HTML and ARIA labels

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ and npm
- **Java 17** and Maven 3.8+
- **PostgreSQL** 16+

### Backend Setup

1. **Clone the repository**
```bash
git clone https://github.com/sathish0416/FinSecure.git
cd FinSecure/finance-dashboard
```

2. **Database Configuration**
```bash
# Create PostgreSQL database
createdb finance_db

# Update database credentials in src/main/resources/application.properties
spring.datasource.url=jdbc:postgresql://localhost:5432/finance_db
spring.datasource.username=postgres
spring.datasource.password=your_password
```

3. **Run the Backend**
```bash
# Using Maven
mvn spring-boot:run

# Or using Maven Wrapper
./mvnw spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. **Navigate to Frontend Directory**
```bash
cd ../finance-frontend
```

2. **Install Dependencies**
```bash
npm install
```

3. **Start Development Server**
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User authentication

### Dashboard Endpoints (All Roles)
- `GET /api/dashboard/summary` - Financial metrics
- `GET /api/dashboard/category-summary` - Category-wise data
- `GET /api/dashboard/monthly-trends` - Monthly analytics

### Transaction Endpoints (Role-Restricted)
- `GET /api/transactions` - View transactions (Admin/Analyst)
- `POST /api/transactions` - Create transaction (Admin)
- `PUT /api/transactions/{id}` - Update transaction (Admin)
- `DELETE /api/transactions/{id}` - Delete transaction (Admin)
- `GET /api/transactions/filter` - Filter transactions (Admin/Analyst)

### User Management Endpoints (Admin Only)
- `GET /api/admin/users` - List all users
- `POST /api/users/register` - Create user (with role assignment)

## 🔐 Security Features

- **JWT Authentication**: Stateless token-based authentication
- **Role-Based Access Control**: Granular permissions by user role
- **Password Security**: BCrypt encryption for password storage
- **API Protection**: All sensitive endpoints protected with `@PreAuthorize`
- **Token Management**: Automatic token injection and refresh

## 🎯 Role Permissions

| Feature | VIEWER | ANALYST | ADMIN |
|---------|--------|---------|-------|
| View Dashboard | ✅ | ✅ | ✅ |
| View Analytics | ✅ | ✅ | ✅ |
| Filter Data | ❌ | ✅ | ✅ |
| Export Data | ❌ | ✅ | ✅ |
| Create Transactions | ❌ | ❌ | ✅ |
| Edit Transactions | ❌ | ❌ | ✅ |
| Delete Transactions | ❌ | ❌ | ✅ |
| Manage Users | ❌ | ❌ | ✅ |

## 🛠️ Technology Stack

### Backend
- **Spring Boot 4.0.5** - Main framework
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Database operations
- **PostgreSQL** - Primary database
- **JWT (io.jsonwebtoken)** - Token-based authentication
- **SpringDoc OpenAPI** - API documentation
- **Maven** - Build tool

### Frontend
- **React 19.2.4** - UI framework
- **Vite 8.0.4** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Icon library
- **jwt-decode** - JWT token parsing

## 📱 Responsive Design

The application is fully responsive and works seamlessly across:
- **Desktop** (1200px+): Full dashboard experience
- **Tablet** (768px-1199px): Optimized layout with collapsible sections
- **Mobile** (320px-767px): Stacked layout with touch-friendly controls

## 🧪 Testing

### Backend Testing
```bash
# Run all tests
mvn test

# Run specific test class
mvn test -Dtest=UserServiceTest

# Run with coverage
mvn test jacoco:report
```

### Frontend Testing
```bash
# Run ESLint
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Deployment

### Backend Deployment
```bash
# Build JAR file
mvn clean package

# Run JAR file
java -jar target/finance-dashboard-0.0.1-SNAPSHOT.jar
```

### Frontend Deployment
```bash
# Build for production
npm run build

# Deploy dist/ folder to your web server
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the API documentation at `http://localhost:8080/swagger-ui.html`
- Review the role permissions table above

## 🔄 Version History

- **v1.0.0** - Complete financial management system with role-based access control
  - Full authentication and authorization
  - Three role-based dashboards
  - Transaction management
  - User administration
  - Responsive design
  - Comprehensive error handling
