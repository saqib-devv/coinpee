# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

```bash
cd c:\xampp\htdocs\gabireal
npm install
```

### Step 2: Set Up Database

```bash
# Using SQLite (easiest for local development)
npm run prisma:migrate

# Seed demo data
npm run seed
```

### Step 3: Run Development Server

```bash
npm run dev
```

Visit **http://localhost:3000** in your browser.

## 📋 What's Ready

✅ **Public Website**
- Home page with hero section
- Books library and book details
- Shop and checkout
- About and contact pages
- Newsletter signup

✅ **Admin Dashboard**
- Secure login at `/admin/login`
- Demo credentials: admin@example.com / admin123
- Books management (CRUD)
- Orders tracking
- CRM Leads with staging and notes

✅ **Database**
- 6 demo books
- 10 demo leads
- Admin and staff users

## 🔧 Customization Tips

### Add Your Author Details

1. Go to `/admin/settings` (coming soon)
2. Update site title, tagline, colors
3. Add social media links

### Customize Book Details

1. Admin → Books
2. Click edit or add new book
3. Update title, description, pricing, images
4. Feature a book for homepage

### Manage CRM Leads

1. Admin → Leads
2. Filter by stage (New, Contacted, Qualified, Won, Lost)
3. Click lead to add notes
4. Update stage as you interact with leads

## 💳 Payment Setup (Optional)

To accept real payments:

1. Sign up at Stripe (https://stripe.com)
2. Get your Secret Key from dashboard
3. Update `.env.local`:
   ```
   STRIPE_SECRET_KEY="sk_test_..."
   ```
4. Enable payment processing in `/lib/payment.ts`

For now, all payments work in "test" mode - they'll be marked "Pending" in admin.

## 📊 Key Files to Know

- `app/page.tsx` - Home page
- `app/admin/dashboard/page.tsx` - Admin overview
- `lib/prisma.ts` - Database connection
- `lib/payment.ts` - Where payment logic goes
- `prisma/schema.prisma` - Your data structure
- `.env.local` - Your secrets (don't commit!)

## 🆘 Troubleshooting

**Port 3000 already in use?**
```bash
npm run dev -- -p 3001
```

**Database connection error?**
- Make sure `DATABASE_URL` in `.env.local` is correct
- For SQLite, ensure `prisma/` folder exists

**Can't login as admin?**
- Reset with: `npm run seed`
- Use: admin@example.com / admin123

## 📚 Next Steps

1. **Personalize**: Update site colors, fonts, author info
2. **Add Books**: Use admin panel to add your books
3. **Configure Payment**: Set up Stripe or PayPal
4. **Setup Email**: Connect transactional email service
5. **Deploy**: Push to Vercel or your host

## 📖 Full Documentation

See **README.md** for complete setup, deployment, and API reference.

---

**You're all set!** Start the dev server and explore. Questions? Check the code comments throughout the project.
