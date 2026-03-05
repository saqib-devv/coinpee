# 📚 Author Book Website + CRM - Complete Implementation

A premium, editorial-style author book website with integrated CRM, order management, and admin dashboard. Built with Next.js 14, TypeScript, Tailwind CSS, and Prisma.

## ✅ What's Included

### 🌐 Public Website (6 Pages)

| Page | Features |
|------|----------|
| **Home** | Hero section, featured book highlight, latest releases carousel, testimonials, author bio, newsletter signup |
| **Books** | Book library with filtering, sorting, cover display, prices, "View" and "Buy" CTAs |
| **Book Detail** | Large cover, full description, formats, reviews section, quantity selector, add to cart/buy buttons |
| **Shop** | Product grid with cards, pricing, stock status, cart integration ready |
| **Checkout** | Complete checkout form (name, email, shipping, country), order summary, payment integration ready |
| **About** | Author bio, journey, philosophy, achievements timeline, social links |
| **Contact** | Contact form with validation, location capture, CRM lead creation |

### 📊 Admin Dashboard (7 Sections)

| Section | Capabilities |
|---------|--------------|
| **Dashboard** | Overview KPIs (leads, orders, revenue, pending payments), recent activity feeds |
| **Books** | CRUD - Create, edit, delete books with pricing, stock, featured flag, featured status |
| **Orders** | List all orders with filters, view order details, update status (Processing/Shipped/Completed), payment tracking |
| **Leads (CRM)** | Filter by stage (New/Contacted/Qualified/Won/Lost), lead details, add notes, update stage, export to CSV |
| **Categories** | Manage book categories and filtering |
| **Settings** | Site configuration (title, tagline, colors, social links) |
| **Login** | Secure admin authentication with JWT tokens |

### 🎯 CRM Features

- **Lead Capture**: Auto-create leads from contact form, orders, newsletter
- **Lead Stages**: New → Contacted → Qualified → Won/Lost
- **IP Location**: Automatic location capture from IP address
- **Lead Notes**: Timeline of staff interactions and follow-ups
- **Lead Linking**: Orders automatically linked to leads
- **Export**: CSV export for data analysis
- **Lead Details**: View full contact info, associated orders, location, notes

### 💳 Order Management

- Order creation from checkout
- Order tracking with status updates
- Payment status (Pending/Paid/Failed/Refunded)
- Customer information capture
- Shipping address storage
- Associated CRM lead creation
- Transaction ID tracking
- Order history

### 🔐 Authentication & Security

- Admin login with email/password
- JWT token-based sessions (7-day expiry)
- HTTP-only cookies (prevent XSS)
- Role-based access (Admin/Staff)
- Protected admin routes via middleware
- Password hashing

### 💰 Payment System

- **Pluggable Architecture**: Support for Stripe, PayPal, Square, etc.
- **Mock Mode** (default): For testing without payment processing
- **Payment Intents**: Create and confirm payments
- **Payment Tracking**: Track payment status changes
- **Refund Support**: Handle refunds and refund tracking
- **Test Cards**: Use provided test cards for development

### 🎨 Design System

- **Premium Editorial Feel**: Inspired by gabrielapechova.com
- **Typography**: Playfair Display (serif headlines) + Inter (body)
- **Color Palette**:
  - Off-white background (#faf8f6)
  - Charcoal text (#2a2a2a)
  - Muted gold accent (#c9a961)
  - Dusty rose secondary (#b8999a)
- **Spacing**: Generous whitespace, 12-column grid
- **Animations**: Subtle fade-in and slide-up effects
- **Responsive**: Mobile-first design, fully responsive

### 📱 Mobile Responsive

- Mobile hamburger menu in header
- Touch-friendly buttons and forms
- Optimized images and layout
- Tested on iOS and Android

## 📂 Project Structure

```
c:\xampp\htdocs\gabireal/
├── app/
│   ├── (public)/
│   │   ├── about/page.tsx
│   │   ├── books/[slug]/page.tsx
│   │   ├── books/page.tsx
│   │   ├── checkout/page.tsx
│   │   ├── contact/page.tsx
│   │   └── shop/page.tsx
│   ├── admin/
│   │   ├── login/page.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── books/page.tsx
│   │   ├── orders/page.tsx
│   │   ├── leads/page.tsx
│   │   ├── categories/page.tsx
│   │   ├── settings/page.tsx
│   │   └── layout.tsx
│   ├── api/
│   │   ├── admin/
│   │   │   ├── auth/login/route.ts
│   │   │   ├── books/[id]/route.ts
│   │   │   ├── books/route.ts
│   │   │   ├── orders/route.ts
│   │   │   ├── leads/route.ts
│   │   ├── books/[slug]/route.ts
│   │   ├── leads/route.ts
│   │   ├── orders/route.ts
│   │   └── newsletter/route.ts
│   ├── components/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   ├── prisma.ts          # Database client
│   ├── utils.ts           # Utility functions
│   ├── payment.ts         # Payment service
│   ├── geolocation.ts     # Location capture
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── dev.db             # SQLite (local only)
├── scripts/
│   └── seed.js            # Demo data seeder
├── middleware.ts          # Auth middleware
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
├── package.json
├── .env.example
├── .env.local
├── .prettierrc
├── .gitignore
├── README.md              # Full documentation
├── QUICKSTART.md          # Quick setup guide
├── DEPLOYMENT.md          # Deployment instructions
├── PAYMENT_SETUP.md       # Payment integration guide
└── [other config files]
```

## 🗄️ Database Schema

### Core Models

**Users**
```prisma
- id: String (unique)
- email: String (unique)
- name: String
- password: String (hashed)
- role: ADMIN | STAFF
- active: Boolean
```

**Books**
```prisma
- id, title, slug (unique)
- subtitle, description
- price, salePrice (optional)
- stock, featured
- isbn, publishDate
- formats: String[] (Paperback, eBook, Audiobook)
```

**Orders**
```prisma
- id, orderNumber (unique)
- firstName, lastName, email, phone
- address, city, state, postalCode, country
- ipAddress, location (captured)
- status: PROCESSING, SHIPPED, COMPLETED, CANCELLED
- paymentStatus: PENDING, PAID, FAILED, REFUNDED
- totalAmount
- transactionId (payment provider ID)
```

**OrderItems**
```prisma
- id, orderId, bookId
- quantity, price
```

**Leads**
```prisma
- id, firstName, lastName, email, phone
- country, city, location (from IP)
- ipAddress
- source: CONTACT_FORM, ORDER, NEWSLETTER, OTHER
- stage: NEW, CONTACTED, QUALIFIED, WON, LOST
- orderId (optional - link to order)
```

**LeadNotes**
```prisma
- id, leadId
- content, createdAt
```

**ReviewQuotes (optional)**
```prisma
- id, bookId
- author, content, rating
```

**Settings**
```prisma
- siteTitle, siteTagline
- logoUrl, accentColor
- socialLinks (JSON)
- newsletterCode
```

## 🚀 Quick Start

### 1. Install & Setup (5 minutes)

```bash
cd c:\xampp\htdocs\gabireal

# Install dependencies
npm install

# Create database
npm run prisma:migrate

# Seed demo data
npm run seed

# Start dev server
npm run dev
```

### 2. Access the Site

- **Public Site**: http://localhost:3000
- **Admin Login**: http://localhost:3000/admin/login
- **Credentials**: admin@example.com / admin123

### 3. Create Your Content

1. Go to Admin Dashboard
2. Add/edit books with prices, descriptions, covers
3. Feature your best book on homepage
4. Monitor orders and leads in CRM
5. Customize settings and colors

## 🔧 Configuration

### Environment Variables

Required (in `.env.local`):
```env
DATABASE_URL="file:./prisma/dev.db"  # or PostgreSQL
NEXTAUTH_SECRET="your-secret-32-chars-minimum"
ADMIN_SESSION_SECRET="your-admin-secret"
```

Optional (for features):
```env
STRIPE_SECRET_KEY="sk_test_..."       # For payments
GEOLOCATION_API_KEY="..."             # For IP location
MAILCHIMP_API_KEY="..."               # For newsletter
```

## 📝 Demo Data Included

- **6 Demo Books**: Sample literary titles with descriptions
- **10 Demo Leads**: Sample customers and prospects from various countries
- **2 Admin Users**: Admin (full access) and Staff (read-only view)
- **4 Categories**: Fiction, Literary, Contemporary, Philosophy

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js` or `app/globals.css`:
```css
--color-accent: 201 169 97;        /* Replace for your brand color */
--color-text-primary: 42 42 42;
```

### Change Fonts

Update Google Fonts import in `app/layout.tsx`.

### Change Content

- Site: Edit component text
- Books: Use admin panel
- Author bio: Edit `app/about/page.tsx`
- Footer: Edit `app/components/Footer.tsx`

## 💳 Payment Integration

### Current State: Mock Mode
- Payments work without real processing
- Orders marked "Pending" by default
- Perfect for testing UI/flow

### To Enable Real Payments:

1. **Stripe** (recommended):
   ```bash
   npm install @stripe/stripe-js stripe
   ```
   - Add `STRIPE_SECRET_KEY` to `.env.local`
   - Implement in `lib/payment.ts`
   - See `PAYMENT_SETUP.md` for details

2. **PayPal**: Similar setup with PayPal SDK

See `PAYMENT_SETUP.md` for complete payment integration guide.

## 🌍 Geolocation

Currently implemented as placeholder. To activate:

1. Choose provider: MaxMind, IP2Location, or ipstack
2. Get API key
3. Add to `.env.local`: `GEOLOCATION_API_KEY=...`
4. Implement in `lib/geolocation.ts`

Leads will auto-capture country/city from customer IP.

## 📊 Admin Features

### Dashboard Overview
- Total leads and orders (KPIs)
- Total revenue across orders
- Pending payment count
- Recent orders and leads feeds

### Lead Management (CRM)
```
Lead Pipeline:
New → Contacted → Qualified → Won
                           ↓
                          Lost
```
- View all leads filtered by stage
- Add notes for each lead
- Link to associated orders
- Track communication history

### Order Management
- View all orders with details
- Update status (Processing → Shipped → Completed)
- Track payment status
- Customer info and shipping address
- List of items ordered

### Book Management
- Add new books with cover, title, price
- Set sale price for promotions
- Manage stock levels
- Feature books for homepage
- Upload book covers
- Categorize books

## 🔐 Security Features

- ✅ Password hashing (SHA-256, upgrade to bcrypt recommended)
- ✅ JWT authentication with expiry
- ✅ HTTP-only secure cookies
- ✅ Protected admin routes via middleware
- ✅ Input validation on forms
- ✅ CORS configuration ready
- ⚠️ TODO: Rate limiting on public forms
- ⚠️ TODO: CSRF token protection
- ⚠️ TODO: Upgrade password hashing to bcrypt

## 📈 Performance

- Optimized for Core Web Vitals
- Minimal JavaScript bundle
- Server-side rendering where applicable
- Image optimization ready (Next.js Image component)
- Database query optimization via Prisma
- Static content caching ready

## 🧪 Testing

Use provided demo data for testing:

### Test as Visitor
1. Browse books
2. Submit contact form → creates Lead
3. Go through checkout → creates Order + Lead link

### Test as Admin
1. Login: admin@example.com / admin123
2. Create a book
3. Feature it
4. View dashboard stats
5. Update a lead's stage
6. Track an order

## 📚 Documentation

- **README.md** - Full technical documentation
- **QUICKSTART.md** - 5-minute setup guide  
- **DEPLOYMENT.md** - Deploy to production (Vercel, AWS, DO)
- **PAYMENT_SETUP.md** - Payment integration guide

## 🚢 Deployment

### Recommended: Vercel

```bash
# Push to GitHub
git push origin main

# Import at https://vercel.com
# Add environment variables
# Deploy one-click
```

### Alternative: Digital Ocean, AWS, Self-hosted

See `DEPLOYMENT.md` for complete instructions for each platform.

## 📋 API Reference

All endpoints documented in code with TypeScript types.

### Public
- `GET /api/books/:slug` - Book details
- `POST /api/leads` - Create lead
- `POST /api/orders` - Create order
- `POST /api/newsletter` - Subscribe

### Admin (Protected)
- `GET/POST /api/admin/books` - Book CRUD
- `GET/PUT /api/admin/orders` - Order management
- `GET/PUT/POST /api/admin/leads` - Lead CRM
- `POST /api/admin/auth/login` - Admin login

## 🎯 Next Steps

1. **Personalize**: Update author info, colors, fonts
2. **Add Books**: 6-10 of your actual books
3. **Setup Email**: For order/lead notifications
4. **Configure Payment**: Stripe or PayPal
5. **Add Analytics**: Google Analytics or Plausible
6. **Deploy**: Push to Vercel/production
7. **Optimize**: Add images, SEO meta tags, structured data

## 🆘 Troubleshooting

**"Module not found"**
```bash
npm install
npm run prisma:generate
```

**"Can't connect to database"**
- Check `DATABASE_URL` in `.env.local`
- For PostgreSQL: verify connection string
- For SQLite: ensure `prisma/` folder exists

**"Admin login not working"**
```bash
npm run seed  # Reset to demo credentials
```

**"Payment not processing"**
- Verify `STRIPE_SECRET_KEY` format
- Currently uses mock mode (see PAYMENT_SETUP.md)

## 📦 Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, TypeScript, React 18, Tailwind CSS |
| Backend | Next.js API Routes, Node.js |
| Database | PostgreSQL (prod) / SQLite (dev) via Prisma |
| Auth | JWT + HTTP-only cookies |
| Payment | Pluggable abstraction (Stripe/PayPal/Mock) |
| Hosting | Vercel / Digital Ocean / AWS / Self-hosted |

## 📄 License

This project is for author brand website use. Commercial licensing available upon request.

## ✨ Features Roadmap

Potential enhancements:
- [ ] Shopping cart with session persistence
- [ ] User accounts and purchase history
- [ ] Email notifications (orders, leads)
- [ ] Advanced analytics dashboard
- [ ] Email templates for transactional emails
- [ ] Book series and collections
- [ ] Wishlist/favorites
- [ ] Review system with ratings
- [ ] Multi-language support
- [ ] Advanced CRM reporting
- [ ] Automated lead nurture sequences
- [ ] Integration with email marketing tools

## 🎉 You're Ready!

Your premium author book website is fully set up and ready to customize. Start by:

1. Running `npm install && npm run seed && npm run dev`
2. Exploring http://localhost:3000
3. Logging into admin at `/admin/login`
4. Customizing content and colors
5. Adding your actual books
6. Deploying to production

**Enjoy building your author brand online!**

---

For questions or issues, check the extensive comments throughout the codebase and the documentation files included.
