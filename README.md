# Gaming Shop - E-Commerce Platform with Crypto Payments

A modern e-commerce platform built with Next.js, featuring a comprehensive product catalog, shopping cart, admin panel, and cryptocurrency payment integration via Cryptomus.

## Features

### Customer Features
- **Product Catalog**: Browse 50+ gaming products including consoles, games, accessories, and more
- **Shopping Cart**: Add products to cart, adjust quantities, and view total
- **Cryptocurrency Payments**: Pay with Bitcoin, Ethereum, USDT, Litecoin, and more via Cryptomus
- **Order Tracking**: Track your order status and payment confirmations
- **Order History**: View all your past orders and their current status
- **Guest Checkout**: Purchase without creating an account using just email

### Admin Features
- **Modern Admin Panel**: Beautiful dashboard with shadcn/ui components
- **Sidebar Navigation**: Easy access to all admin features
- **Product Management**: Full CRUD operations with visual stock indicators
- **User Management**: View, edit roles, and manage user accounts
- **Order Management**: Comprehensive order tracking and status updates
- **Dashboard Analytics**: Real-time stats for revenue, orders, and inventory
- **Inventory Alerts**: Visual warnings for low stock products

### Technical Features
- **User Registration**: Create accounts with secure authentication
- **Real-time Updates**: Order status updates via webhooks
- **Email Notifications**: Transactional emails via Brevo (order confirmations, payment confirmations)
- **Image Storage**: DigitalOcean Spaces with CDN for fast image delivery
- **Image Optimization**: Automatic resize and compression with Sharp
- **Responsive Design**: Works seamlessly on desktop and mobile
- **PostgreSQL Database**: Robust data persistence with Prisma ORM

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **UI Components**: shadcn/ui (Radix UI)
- **Database**: PostgreSQL with Prisma ORM
- **Payment Gateway**: Cryptomus (Cryptocurrency payments)
- **Email Service**: Brevo (Transactional emails)
- **File Storage**: DigitalOcean Spaces (S3-compatible)
- **Image Processing**: Sharp (resize, optimize)
- **State Management**: React Context API
- **Containerization**: Docker Compose
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Cryptography**: Node crypto module

## Getting Started

### Prerequisites

- Node.js 18+ installed on your system
- npm or yarn package manager
- Docker and Docker Compose installed

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Start the PostgreSQL database with Docker Compose:
```bash
docker compose up -d
```

3. Set up the database:
```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed the database with sample data
npm run db:seed
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Default Credentials

- **Username**: admin
- **Password**: admin123

## Project Structure

```
next-gaming-shop/
├── src/                      # Source code directory
│   ├── app/                 # Next.js app router pages
│   │   ├── admin/          # Admin panel pages
│   │   │   ├── products/   # Product management
│   │   │   ├── users/      # User management
│   │   │   └── orders/     # Order management
│   │   ├── api/            # API routes
│   │   │   ├── auth/       # Authentication endpoints
│   │   │   ├── products/   # Product CRUD endpoints
│   │   │   ├── orders/     # Order endpoints
│   │   │   ├── users/      # User management endpoints
│   │   │   └── webhooks/   # Payment webhooks
│   │   ├── cart/           # Shopping cart page
│   │   ├── login/          # Login page
│   │   ├── register/       # User registration page
│   │   ├── products/       # Product detail pages
│   │   └── orders/         # Order tracking pages
│   ├── components/         # React components
│   │   ├── admin/         # Admin-specific components
│   │   ├── ui/            # Reusable UI components (shadcn/ui)
│   │   └── Navbar.tsx     # Navigation component
│   ├── context/            # React context providers
│   │   ├── AuthContext.tsx # Authentication state
│   │   └── CartContext.tsx # Shopping cart state
│   ├── lib/                # Utility functions
│   │   ├── db.ts          # Database operations with Prisma
│   │   ├── prisma.ts      # Prisma client instance
│   │   ├── cryptomus.ts   # Cryptomus API integration
│   │   └── utils.ts       # Helper utilities
│   └── types/              # TypeScript type definitions
│       └── index.ts
├── prisma/                  # Prisma configuration
│   ├── schema.prisma       # Database schema
│   ├── migrations/         # Database migrations
│   └── seed.ts             # Database seeding script
├── scripts/                 # Utility scripts
│   ├── create-user.ts      # Create user script
│   ├── list-users.ts       # List users script
│   ├── delete-user.ts      # Delete user script
│   ├── seed-admin.ts       # Seed admin user
│   ├── seed-products.ts    # Seed products
│   └── reset-database.ts   # Reset database script
├── compose.yml             # Docker Compose configuration
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── .env                    # Environment variables
```

## Usage

### For Customers

1. **Browse Products**: Visit the homepage to see 50+ gaming products
2. **Add to Cart**: Click "Add to Cart" on products you want
3. **Review Cart**: Go to Cart page to adjust quantities or remove items
4. **Checkout**: 
   - Enter your email address
   - Click "Pay with Crypto"
   - Choose your preferred cryptocurrency
   - Complete payment on Cryptomus page
5. **Track Order**: After payment, you'll be redirected to your order page
6. **View History**: Access "Orders" in the navigation to see all your orders

### For Administrators

1. **Login**: Use admin credentials (username: `admin`, password: `admin123`)
2. **Access Admin Panel**: Click "Admin Panel" in navigation
3. **Manage Products**: 
   - Create new products
   - Edit existing products
   - Delete products
   - Monitor stock levels
4. **Product Requirements**:
   - Name
   - Price
   - Image URL (external link)
   - Optional: Description, Category, Stock quantity

### Payment Flow

1. Customer completes checkout → Order created with PENDING status
2. Customer redirected to Cryptomus → Pays with crypto
3. Webhook updates order → Status changes to PAID
4. Stock automatically reduced → Order fulfilled

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create a product (admin)
- `GET /api/products/[id]` - Get single product
- `PUT /api/products/[id]` - Update product (admin)
- `DELETE /api/products/[id]` - Delete product (admin)

### Orders
- `POST /api/orders` - Create new order and payment
- `GET /api/orders?userId={id}` - Get user orders
- `GET /api/orders?email={email}` - Get orders by email
- `GET /api/orders/[id]` - Get single order details

### Webhooks
- `POST /api/webhooks/cryptomus` - Cryptomus payment webhook

### File Upload
- `POST /api/upload` - Upload images to DigitalOcean Spaces

## Available Scripts

### Development
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server

### Database Management
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (database GUI)
- `npm run db:push` - Push schema changes to database
- `npm run db:seed` - Full seed (admin + products)
- `npm run db:reset` - ⚠️ Reset entire database

### Seeding
- `npm run seed:admin` - Create admin user only
- `npm run seed:products` - Seed 47+ gaming products

### User Management
- `npm run user:create` - Create user interactively
- `npm run user:list` - List all users with stats
- `npm run user:delete` - Delete user interactively

For detailed script documentation, see [SCRIPTS_GUIDE.md](SCRIPTS_GUIDE.md)

## Building for Production

```bash
npm run build
npm start
```

## Database Management

The application uses PostgreSQL with Prisma ORM. You can manage the database using:

1. **Prisma Studio** - Visual database browser:
```bash
npm run prisma:studio
```

2. **Database Migrations** - Apply schema changes:
```bash
npm run prisma:migrate
```

3. **Seed Data** - Reset and populate the database:
```bash
npm run db:seed
```

## Environment Variables

Create a `.env` file in the root directory with:

```env
# Database Configuration
DATABASE_URL="postgresql://postgres:postgres@localhost:5487/postgres"

# Cryptomus API Configuration
# Get your keys from: https://app.cryptomus.com/
CRYPTOMUS_MERCHANT_ID="your_merchant_id_here"
CRYPTOMUS_API_KEY="your_api_key_here"

# Application Configuration
NEXT_PUBLIC_BASE_URL="http://localhost:3000"

# DigitalOcean Spaces Configuration (Optional)
# Get credentials from: https://cloud.digitalocean.com/account/api/spaces
DO_SPACES_KEY="your_spaces_access_key"
DO_SPACES_SECRET="your_spaces_secret_key"
DO_SPACES_ENDPOINT="https://nyc3.digitaloceanspaces.com"
DO_SPACES_REGION="us-east-1"
DO_SPACES_BUCKET="gaming-shop"
DO_SPACES_CDN_ENDPOINT="https://your-cdn.digitaloceanspaces.com"

# Brevo Email Configuration (Optional)
# Get API key from: https://app.brevo.com/settings/keys/api
BREVO_API_KEY="your_brevo_api_key"
EMAIL_FROM_NAME="Gaming Shop"
EMAIL_FROM_ADDRESS="noreply@yourdomain.com"
```

### Getting Cryptomus API Keys

1. Sign up at [Cryptomus](https://app.cryptomus.com/)
2. Create a merchant account
3. Go to Settings → API
4. Copy your **Merchant ID** and **API Key**
5. Add them to your `.env` file

**Note for Development**: 
- The application will work without Cryptomus keys, but checkout will fail. For testing purposes, you can use Cryptomus test mode.
- Email features require Brevo API key. Without it, the app works but emails won't be sent.
- File upload requires DigitalOcean Spaces credentials. You can use external URLs for images in development.

### Additional Setup Guides

- **Cryptomus**: See [CRYPTOMUS_SETUP.md](CRYPTOMUS_SETUP.md) for detailed payment setup
- **DigitalOcean Spaces**: See [DIGITALOCEAN_SPACES_SETUP.md](DIGITALOCEAN_SPACES_SETUP.md) for file storage setup
- **Brevo Email**: See [BREVO_EMAIL_SETUP.md](BREVO_EMAIL_SETUP.md) for email service setup
- **Admin Panel**: See [ADMIN_GUIDE.md](ADMIN_GUIDE.md) for admin features
- **Scripts**: See [SCRIPTS_GUIDE.md](SCRIPTS_GUIDE.md) for database management scripts

## Product Categories

The seed includes 50+ products across categories:
- **Consoles**: PS5, Xbox Series X/S, Nintendo Switch, Steam Deck
- **PlayStation Games**: God of War, Spider-Man, Horizon, Gran Turismo
- **Xbox Games**: Starfield, Forza Horizon, Halo Infinite
- **Nintendo Games**: Zelda, Mario, Pokémon, Animal Crossing
- **PC Games**: Baldur's Gate 3, Cyberpunk 2077, Elden Ring
- **Controllers**: DualSense, Xbox Elite, Pro Controller
- **Headsets**: PlayStation Pulse 3D, SteelSeries, HyperX
- **VR**: PlayStation VR2, Meta Quest 3
- **Subscriptions**: Game Pass, PlayStation Plus, Nintendo Online
- **Storage & Streaming**: SSDs, Capture Cards, Webcams

## Cryptocurrency Support

Cryptomus supports 15+ cryptocurrencies including:
- **Bitcoin (BTC)** - The original cryptocurrency
- **Ethereum (ETH)** - Smart contract platform
- **USDT (TRC20/ERC20)** - Stable coin
- **Litecoin (LTC)** - Fast transactions
- **Bitcoin Cash (BCH)** - BTC fork
- **Dogecoin (DOGE)** - Popular meme coin
- **Tron (TRX)** - High throughput blockchain
- And more...

## Webhook Configuration

For production, configure your Cryptomus webhook URL:
1. Go to Cryptomus Dashboard → Settings → Webhooks
2. Set webhook URL: `https://yourdomain.com/api/webhooks/cryptomus`
3. Webhooks automatically update order status in real-time

## Notes

- **Database**: Uses PostgreSQL for robust data persistence
- **Payments**: Real cryptocurrency payment processing via Cryptomus
- **Stock Management**: Automatic inventory updates after successful payments
- **Order Tracking**: Real-time order status updates via webhooks
- **Guest Checkout**: No account required to purchase
- **Security**: Webhook signature verification for secure payment updates
- **Authentication**: Simplified for demo (use JWT/sessions for production)
- **Passwords**: Plain text storage (use bcrypt for production)

## Future Enhancements

Potential improvements for a production-ready version:
- Password hashing with bcrypt
- JWT-based authentication
- Email notifications for order confirmations
- Product search and filtering
- Image upload capability
- Customer reviews and ratings
- Wishlist functionality
- Multi-currency fiat support
- Discount codes and promotions
- Admin analytics dashboard
- Shipping integration
- Refund management

## License

MIT
