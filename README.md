# Studu - Student Accommodation Platform

**One Click. One Campus.**

South Africa's trusted platform for verified student accommodation. Connect students with quality housing near universities.

## 🎓 Features

### For Students
- **Browse Verified Listings** - 1,200+ properties near major universities
- **NSFAS Approved Options** - Filter for NSFAS-compatible accommodation
- **Advanced Search** - Location, price range, amenities, distance filters
- **Save & Compare** - Bookmark properties and track applications
- **Student Premium** - R19.99/month for enhanced features

### For Landlords
- **List Properties** - Unlimited listings with premium placement
- **Reach Students** - Direct access to thousands of verified students
- **Manage Bookings** - Application tracking and tenant management
- **Analytics Dashboard** - Property performance insights
- **Landlord Premium** - R49.99/month for advanced tools

## 🚀 Tech Stack

**Frontend:**
- React 18 + TypeScript
- Wouter (routing)
- TanStack Query (data fetching)
- Tailwind CSS + Radix UI
- Framer Motion (animations)

**Backend:**
- Node.js + Express
- PostgreSQL + Drizzle ORM
- Replit Auth (authentication)
- Stripe (payments)

**Design System:**
- Inter (primary font)
- Poppins (accent font)
- Custom color palette with blue primary (#2B8FD6)
- Responsive mobile-first design

## 📦 Installation

```bash
# Install dependencies
npm install

# Push database schema
npm run db:push

# Start development server
npm run dev
```

## 🔧 Environment Variables

Required secrets (via Replit Secrets):
- `DATABASE_URL` - PostgreSQL connection string
- `SESSION_SECRET` - Session encryption key
- `STRIPE_SECRET_KEY` - Stripe secret key
- `VITE_STRIPE_PUBLIC_KEY` - Stripe publishable key

## 📁 Project Structure

```
studu-platform/
├── client/               # React frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Route pages
│   │   └── lib/         # Utilities
│   └── index.html
├── server/              # Express backend
│   ├── routes.ts        # API endpoints
│   └── storage.ts       # Data access layer
├── shared/              # Shared types & schemas
│   └── schema.ts        # Database schema
└── attached_assets/     # Images and assets
```

## 🎨 Design Guidelines

See [design_guidelines.md](./design_guidelines.md) for complete design system specifications including:
- Typography system
- Color palette
- Component library
- Layout patterns
- Responsive breakpoints

## 🧪 Development

```bash
# Type checking
npm run check

# Build for production
npm run build

# Start production server
npm start
```

## 📱 Responsive Design

- Mobile-first approach
- Optimized for phones, tablets, and desktop
- Touch-friendly interface
- Progressive enhancement

## 🔐 Security Features

- Verified landlord badges
- Student document verification
- Secure messaging system
- NSFAS accreditation filtering
- Property safety ratings

## 📊 Subscription Tiers

| Feature | Basic (Free) | Student Premium (R19.99/mo) | Landlord Premium (R49.99/mo) |
|---------|-------------|----------------------------|------------------------------|
| Browse listings | ✓ | ✓ | ✓ |
| Save properties | 5 max | Unlimited | Unlimited |
| Advanced filters | - | ✓ | ✓ |
| List properties | - | - | Unlimited |
| Featured placement | - | - | ✓ |
| Analytics | - | - | ✓ |

## 🤝 Contributing

This is a production platform. For feature requests or bug reports, please contact the development team.

## 📄 License

MIT License - See LICENSE file for details

## 📞 Support

- Email: support@studystay.co.za
- Phone: +27 12 345 6789

---

Built with ❤️ for South African students
