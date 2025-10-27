# MERN Stack E-commerce Setup Guide

## Backend Setup

1. Navigate to the backend folder:
   \`\`\`bash
   cd backend
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Create a `.env` file and add your MongoDB URI:
   \`\`\`
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_secret_key_here
   PORT=5000
   \`\`\`

4. Start the backend server:
   \`\`\`bash
   npm run dev
   \`\`\`

The backend will run on `http://localhost:5000`

## Frontend Setup

1. Navigate to the frontend folder:
   \`\`\`bash
   cd frontend
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

The frontend will run on `http://localhost:3000`

## Database Setup

1. Make sure MongoDB is running locally or use MongoDB Atlas
2. The database will be created automatically when you first run the backend

## admin login 
First use this cmd 
1.npx ts-node scripts/create-admin.ts

## Features


- Product browsing with category filtering
- User authentication (signup/login)
- Shopping cart with local storage
- Checkout and order creation
- User account and order history
- Responsive design with Tailwind CSS

## API Endpoints

### Products
- GET `/api/products` - Get all products
- GET `/api/products?category=Electronics` - Get products by category
- GET `/api/products/:id` - Get single product
- POST `/api/products` - Create product (admin)
- PUT `/api/products/:id` - Update product (admin)
- DELETE `/api/products/:id` - Delete product (admin)

### Auth
- POST `/api/auth/signup` - User signup
- POST `/api/auth/login` - User login

### Orders
- POST `/api/orders` - Create order (requires auth)
- GET `/api/orders` - Get user orders (requires auth)
- GET `/api/orders/:id` - Get order details (requires auth)

### Users
- GET `/api/users/profile` - Get user profile (requires auth)
- PUT `/api/users/profile` - Update user profile (requires auth)
