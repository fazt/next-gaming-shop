# Gaming Shop - E-Commerce Platform

A basic e-commerce platform built with Next.js, featuring a product catalog, shopping cart, and admin panel.

## Features

- **Landing Page**: Browse all available products with images, prices, and descriptions
- **Shopping Cart**: Add products to cart, adjust quantities, and view total
- **Admin Panel**: Secure admin interface for product management (CRUD operations)
- **Simple Authentication**: Login system with admin access control
- **Image URLs**: Products use external image URLs (no file uploads needed)
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS
- **Data Storage**: JSON files (file-based database)
- **State Management**: React Context API

## Getting Started

### Prerequisites

- Node.js 18+ installed on your system
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Default Credentials

- **Username**: admin
- **Password**: admin123

## Project Structure

```
next-gaming-shop/
├── app/                      # Next.js app router pages
│   ├── admin/               # Admin panel pages
│   │   └── products/        # Product management
│   ├── api/                 # API routes
│   │   ├── auth/           # Authentication endpoints
│   │   └── products/       # Product CRUD endpoints
│   ├── cart/               # Shopping cart page
│   └── login/              # Login page
├── components/              # React components
│   └── Navbar.tsx          # Navigation component
├── context/                 # React context providers
│   ├── AuthContext.tsx     # Authentication state
│   └── CartContext.tsx     # Shopping cart state
├── lib/                     # Utility functions
│   ├── db.ts               # Database operations
│   └── cart.ts             # Cart operations
├── types/                   # TypeScript type definitions
│   └── index.ts
└── data/                    # Data storage (auto-generated)
    ├── products.json       # Products database
    └── users.json          # Users database
```

## Usage

### For Customers

1. Visit the homepage to browse products
2. Click "Add to Cart" on any product
3. Navigate to the Cart page to review your selections
4. Adjust quantities or remove items as needed

### For Administrators

1. Click "Login" and use the admin credentials
2. Access the "Admin Panel" from the navigation
3. Create, edit, or delete products
4. All products require:
   - Name
   - Price
   - Image URL (external link)
   - Optional: Description, Category, Stock quantity

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create a product (admin)
- `GET /api/products/[id]` - Get single product
- `PUT /api/products/[id]` - Update product (admin)
- `DELETE /api/products/[id]` - Delete product (admin)

## Building for Production

```bash
npm run build
npm start
```

## Notes

- This is a basic implementation suitable for learning and small projects
- Product images are loaded from external URLs
- Data is stored in JSON files (not suitable for production at scale)
- No payment processing is included
- Authentication is simplified (use proper JWT/sessions for production)

## Future Enhancements

Potential improvements for a production-ready version:
- Database integration (PostgreSQL, MongoDB)
- Proper authentication with JWT
- Payment gateway integration
- Order management system
- User registration and profiles
- Product search and filtering
- Image upload capability
- Email notifications
- Inventory management

## License

MIT
