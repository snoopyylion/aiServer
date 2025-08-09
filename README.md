# Marketplace Backend API

A Node.js backend for a marketplace where vendors can upload products close to expiry and buyers can purchase them at discounted prices.

## Features

### 🔐 Authentication
- User registration with role selection (vendor/buyer)
- JWT-based authentication
- Role-based access control
- Password hashing with bcrypt

### 👥 User Roles
- **Vendor**: Upload and manage products (requires admin approval)
- **Buyer**: Browse and purchase products
- **Admin**: Approve vendors, manage products, system administration

### 📦 Product Management
- Vendors can upload products with expiry dates
- Admin approval system for products
- Automatic expiry detection
- Image support (placeholder URLs for now)

### 🛒 Order System
- Buyers can place orders
- Vendors can manage order status
- Order tracking and history

### 🔧 Admin Panel
- Vendor approval/rejection
- Product approval/rejection
- Dashboard with statistics
- Flag fake/expired listings

## Tech Stack

- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **CORS** enabled for frontend integration

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd abdul-server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   - Copy `config.env` and update the values:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/marketplace
   JWT_SECRET=your_jwt_secret_key_here
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication
```
POST /api/auth/register     - Register new user
POST /api/auth/login        - Login user
GET  /api/auth/profile      - Get user profile
PUT  /api/auth/profile      - Update profile
PUT  /api/auth/change-password - Change password
```

### Products
```
GET    /api/products              - Get all approved products (public)
GET    /api/products/categories   - Get product categories
GET    /api/products/:id          - Get single product
POST   /api/products              - Create product (vendor)
GET    /api/products/vendor/my-products - Get vendor's products
PUT    /api/products/:id          - Update product (vendor)
DELETE /api/products/:id          - Delete product (vendor)
```

### Orders
```
POST /api/orders                    - Create order (buyer)
GET  /api/orders/buyer/my-orders    - Get buyer's orders
GET  /api/orders/vendor/my-orders   - Get vendor's orders
PUT  /api/orders/:id/status         - Update order status (vendor)
```

### Admin
```
GET    /api/admin/vendors                    - Get all vendors
PUT    /api/admin/vendors/:vendorId/status   - Approve/reject vendor
GET    /api/admin/products                   - Get all products
PUT    /api/admin/products/:productId/status - Approve/reject product
DELETE /api/admin/products/:productId/flag   - Flag/remove product
GET    /api/admin/dashboard                  - Get dashboard stats
GET    /api/admin/orders                     - Get all orders
```

## Request Examples

### Register a Vendor
```json
POST /api/auth/register
{
  "email": "vendor@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "vendor",
  "phone": "+1234567890",
  "address": "123 Main St, City"
}
```

### Create a Product
```json
POST /api/products
{
  "name": "Fresh Bread",
  "description": "Freshly baked bread, expires soon",
  "price": 2.99,
  "originalPrice": 5.99,
  "quantity": 10,
  "expiryDate": "2024-01-15T23:59:59.000Z",
  "category": "Bakery",
  "images": [
    "https://example.com/bread1.jpg",
    "https://example.com/bread2.jpg"
  ]
}
```

### Place an Order
```json
POST /api/orders
{
  "productId": "product_id_here",
  "quantity": 2,
  "shippingAddress": "456 Buyer St, City",
  "contactPhone": "+1987654321",
  "notes": "Please deliver in the morning"
}
```

## Authentication

Include the JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Error Handling

All endpoints return consistent error responses:
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (development only)"
}
```

## Success Responses

All successful responses follow this format:
```json
{
  "success": true,
  "message": "Success message",
  "data": {
    // Response data
  }
}
```

## Database Models

### User
- email, password, name, role, phone, address
- isApproved (for vendors), isActive

### Product
- name, description, price, originalPrice, quantity
- expiryDate, images, category, vendor
- status (pending/approved/rejected/expired/sold)
- isExpired, isActive

### Order
- buyer, product, vendor, quantity, totalPrice
- status (pending/confirmed/shipped/delivered/cancelled)
- shippingAddress, contactPhone, notes

## Development

### Project Structure
```
abdul-server/
├── controllers/     # Business logic
├── middleware/      # Auth and validation
├── models/         # Database models
├── routes/         # API routes
├── config.env      # Environment variables
├── package.json    # Dependencies
├── server.js       # Main server file
└── README.md       # Documentation
```

### Adding New Features
1. Create/update models in `models/`
2. Add controllers in `controllers/`
3. Create routes in `routes/`
4. Update middleware if needed
5. Test endpoints

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control
- Input validation with express-validator
- CORS configuration
- Error handling middleware

## Future Enhancements

- Image upload with Cloudinary
- Email notifications
- Payment integration
- Real-time notifications
- Advanced search and filtering
- Analytics and reporting 