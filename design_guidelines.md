# Student Accommodation Platform - Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from Airbnb (marketplace trust & visual hierarchy), Booking.com (filtering UX), and Property24 (South African property listings). This platform requires strong visual presentation to showcase properties while maintaining clear functionality for dual user types (students and landlords).

---

## Typography System

**Font Families**:
- Primary: Inter (via Google Fonts) - Clean, modern sans-serif for UI elements, body text
- Accent: Poppins (via Google Fonts) - Bold, friendly for headlines and CTAs

**Hierarchy**:
- Hero Headlines: Poppins Bold, 3.5rem (desktop) / 2rem (mobile)
- Section Headers: Poppins SemiBold, 2.5rem (desktop) / 1.75rem (mobile)
- Subsection Titles: Inter SemiBold, 1.5rem
- Body Text: Inter Regular, 1rem, line-height 1.6
- Card Titles: Inter SemiBold, 1.125rem
- Labels & Metadata: Inter Medium, 0.875rem
- Button Text: Inter SemiBold, 1rem
- Fine Print: Inter Regular, 0.75rem

---

## Layout System

**Spacing Primitives**: Use Tailwind units: 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing (buttons, form fields): 2, 4
- Component spacing: 6, 8, 12
- Section spacing: 16, 20, 24

**Grid System**:
- Max container width: max-w-7xl (1280px)
- Property listing grids: 4 columns (desktop) → 2 (tablet) → 1 (mobile)
- Dashboard layouts: 12-column responsive grid

**Responsive Breakpoints**:
- Mobile: Default (< 768px)
- Tablet: md (768px+)
- Desktop: lg (1024px+)
- Wide: xl (1280px+)

---

## Core Components Library

### Navigation
**Top Navigation Bar** (sticky, backdrop-blur):
- Logo (left), centered navigation links, Sign Up/Login buttons (right)
- Mobile: Hamburger menu with full-screen overlay
- Landlord nav: Additional "List Property" prominent CTA button

### Hero Section (Homepage)
**Layout**: Full-width with large hero image showing vibrant student accommodation
- Image: Modern student residence exterior/interior, young students socializing
- Overlaid centered content with blurred-background search card
- Headline + Subheadline stack
- Search bar with 3 fields (Location dropdown, University dropdown, Property Type) + prominent Search button
- Trust indicators below: "1,200+ Verified Listings" | "NSFAS Approved Options" | "From R19.99/month"

### Property Cards
**Structure**: Vertical card with hover elevation
- Image carousel (3-5 images, dots indicator, arrows on hover)
- Top-right badge: "NSFAS Approved" / "Premium" / "New"
- Card body (p-4):
  - Price (large, bold, top-right)
  - Title (property name/address)
  - Distance indicator with pin icon + university name
  - Amenities row: 5-6 icon + label pairs (WiFi, Furnished, Security, etc.)
  - Heart icon (bookmark) top-right corner
  - "View Details" button (full-width, bottom)

### Search & Filter Panel
**Desktop**: Fixed left sidebar (300px width)
**Mobile**: Collapsible filter drawer from bottom

Filter Groups (each collapsible accordion):
- Location (autocomplete search + popular areas checkboxes)
- Price Range (dual-handle slider, R0-R10,000)
- Property Type (radio buttons: Single Room, Shared, Apartment, Studio)
- Amenities (checkboxes with icons)
- Distance Slider (0-10km from university)
- "Apply Filters" + "Clear All" button stack

### Property Details Page
**Layout**: Two-column (desktop) / Stacked (mobile)

Left Column (60%):
- Large image gallery (main image + thumbnail strip below)
- Full property description
- Amenities grid (4 columns, icon + label)
- Location map embed
- Reviews section (5-star ratings, student testimonials with avatars)

Right Column (40%, sticky):
- Pricing card with monthly rent (prominent)
- "Contact Landlord" primary button
- "Save Property" secondary button
- Key details list (Available from, Lease length, Deposit)
- Safety badges (NSFAS approved, Verified landlord, Security features)
- Share buttons (WhatsApp, Facebook, Copy Link)

### Dashboard Layouts

**Student Dashboard**:
- Top stats cards row: Saved Properties | Active Applications | Subscription Status
- Tabbed interface: Saved (grid view) | Applications (list view) | Documents | Profile
- Saved properties: Same card style as browse page, smaller size
- Application timeline with status indicators

**Landlord Dashboard**:
- Stats row: Total Listings | This Month's Views | Active Inquiries | Subscription Tier
- Property management table: Image thumbnail | Title | Status | Views | Actions
- "Add New Listing" prominent floating action button
- Inquiry inbox with message preview cards

### Forms (Add/Edit Listing)
**Progressive multi-step form**:
- Step indicator at top
- Each step: Large label, helper text, input field
- Image upload: Large drag-drop zone with preview thumbnails
- Amenities: Visual checkbox grid with icons
- Final review step before submission
- Save as draft option throughout

### Authentication Pages
**Layout**: Split screen (50/50 desktop, stacked mobile)
- Left: Form card (max-w-md, centered)
- Right: Large image showcasing student life/accommodation
- Clean, minimal form design
- Social login options (Google, Facebook) above divider
- "Student" / "Landlord" toggle at top

---

## Page-Specific Layouts

### Homepage Sections:
1. Hero (100vh with search card)
2. How It Works (3 column cards with numbered icons, py-20)
3. Featured Listings (4-column grid, py-24)
4. Landlord CTA (split layout: left text, right image, py-20)
5. Testimonials (3-column cards with student photos, py-24)
6. Trust Badges (icon grid, py-16)
7. Footer (4-column layout)

### Browse Listings Page:
- Sticky filter sidebar (left, 300px)
- Main content area (right, flex-1)
- Results header: "234 properties found" + sort dropdown
- 3-column grid of property cards
- Pagination at bottom (numbers + prev/next)

### Pricing Page:
- Hero with headline
- 3-column pricing cards (Student Basic | Student Premium | Landlord Premium)
- Feature comparison table below
- FAQ accordion section
- Final CTA section

---

## Image Strategy

**Hero Images**:
- Homepage: Wide-angle modern student residence with students
- About Page: Team photo or university campus
- Pricing: Affordable, welcoming student room

**Property Listings**: Each property requires 5-10 high-quality photos (exterior, bedrooms, common areas, amenities)

**Dashboard**: Avatar placeholders, property thumbnails

**Icons**: Use Heroicons (outlined style) via CDN for consistency - navigation, amenities, features, UI controls

---

## Interaction Patterns

**Hover States**: Subtle elevation on cards (shadow-lg), button background intensity changes
**Loading**: Skeleton screens for property grids, spinner for forms
**Micro-interactions**: Bookmark heart fill animation, filter count badges update
**Modals**: Image lightbox for gallery, contact form overlay
**Toasts**: Success/error messages (top-right, auto-dismiss)

**Animations**: Minimal - only for feedback (button clicks, bookmark saves, form submissions)

---

## Accessibility

- Minimum contrast ratio 4.5:1 for all text
- Focus indicators on all interactive elements (2px outline)
- Form labels always visible (no placeholder-only)
- Keyboard navigation for all features
- Alt text for all property images
- ARIA labels for icon-only buttons

---

## Mobile Considerations

- Bottom navigation bar for main sections
- Swipeable image carousels
- Collapsible filter drawer (bottom sheet)
- Touch-friendly targets (minimum 44px)
- Sticky CTA buttons for property details
- Simplified tables → cards on mobile