# Design Guidelines: Medi - Pharmacy Inventory Management System

## Design Approach

**Selected Approach:** Design System - Healthcare SaaS Dashboard
**Justification:** This is a utility-focused, data-heavy application requiring clarity, efficiency, and trust. Drawing inspiration from modern healthcare dashboards (like Epic MyChart, Cerner) and clean SaaS tools (Linear, Notion), prioritizing information hierarchy and professional credibility.

**Key Design Principles:**
- **Clarity First:** Every element serves a functional purpose
- **Role-Based Hierarchy:** Visual differentiation for 4 user types
- **Data Density:** Efficient use of space for inventory tables and forms
- **Trust & Safety:** Medical-grade color palette and professional typography

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 210 95% 45% (Medical Blue - trust, professionalism)
- Surface: 0 0% 98% (Off-white backgrounds)
- Text Primary: 220 15% 20% (Charcoal)
- Text Secondary: 220 10% 50% (Muted gray)
- Success: 145 65% 42% (Inventory available)
- Warning: 35 95% 55% (Low stock alerts)
- Error: 0 75% 50% (Out of stock, expired)
- Border: 220 15% 88%

**Dark Mode:**
- Primary: 210 90% 60% (Lighter medical blue)
- Surface: 220 18% 12% (Deep navy background)
- Surface Elevated: 220 15% 16% (Card backgrounds)
- Text Primary: 0 0% 95%
- Text Secondary: 220 10% 65%
- Success: 145 60% 48%
- Warning: 35 90% 60%
- Error: 0 70% 58%
- Border: 220 15% 22%

### B. Typography

**Font Families:**
- Primary: Inter (via Google Fonts CDN) - UI, tables, forms
- Monospace: JetBrains Mono - Product IDs, dates, numerical data

**Type Scale:**
- Display (Role dashboards): text-4xl font-bold (36px)
- Heading 1 (Section titles): text-2xl font-semibold (24px)
- Heading 2 (Card headers): text-xl font-semibold (20px)
- Body (Default): text-base (16px)
- Small (Labels, metadata): text-sm (14px)
- Tiny (Timestamps): text-xs (12px)

### C. Layout System

**Spacing Primitives:** Tailwind units 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section spacing: py-8 to py-12
- Card gaps: gap-4
- Form field spacing: space-y-4
- Table cell padding: px-4 py-3

**Grid System:**
- Dashboard cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Forms: Single column max-w-2xl for readability
- Tables: Full-width with horizontal scroll on mobile
- Inventory lists: grid-cols-1 lg:grid-cols-3 for drug cards

### D. Component Library

**Navigation:**
- Top navbar: Fixed, 64px height, role indicator badge, logout button
- Sidebar (desktop): 240px wide, collapsible, icon + label navigation
- Mobile: Bottom sheet menu or hamburger overlay

**Authentication:**
- Centered login card: max-w-md, rounded-xl shadow-lg
- Role selector: Radio buttons with large touch targets (min 48px)
- Form inputs: Consistent h-12, rounded-lg borders
- Submit button: Full-width, h-12, rounded-lg with loading state

**Dashboard Cards:**
- Stats cards: bg-surface-elevated, rounded-xl, p-6, shadow-sm
- Icon + Number + Label layout
- Hover: subtle shadow-md transition
- Border-left accent (4px) in role-specific color

**Data Tables:**
- Striped rows for readability (alternate row backgrounds)
- Sticky header: bg-surface, shadow-sm on scroll
- Action buttons (Edit/Delete): Icon buttons, text-sm
- Sort indicators: Heroicons chevron-up/down
- Pagination: Bottom-aligned, show 10/25/50 options

**Forms (Add Drug, Dispense):**
- Label above input pattern
- Required field indicator: Red asterisk
- Input states: Default, focus (ring-2 ring-primary), error (ring-error)
- Helper text: text-sm text-secondary below inputs
- Date pickers: Native input[type="date"] styled to match
- Number spinners: Visible +/- buttons for quantity

**Drug Cards (Patient Search):**
- Compact card: Image placeholder + Name + Price + Stock status
- Stock badge: Green (Available), Yellow (Low < 10), Red (Out of stock)
- Expiry indicator: Warning icon if < 30 days
- Add to cart button (Patient role only)

**Alerts/Notifications:**
- Toast notifications: Top-right, slide-in animation
- Color-coded by type (success/warning/error)
- Dismissible with X button
- Auto-dismiss after 5 seconds

**Role-Specific Elements:**
- Manufacturer: Primary action = "Add Drug" (prominent FAB or header button)
- Supplier: Inventory overview table with filters (by expiry, stock level)
- Pharmacist: Quick dispense form + recent transactions log
- Patient: Search bar prominent, drug availability focus

### E. Animations

**Minimal Motion:**
- Button hover: scale-105 transform (subtle)
- Card hover: shadow-lg transition-shadow duration-200
- Page transitions: None (instant load for efficiency)
- Loading states: Spinning icon (rotate animation) or skeleton screens
- Form submission: Button disable + loading spinner

---

## Images

**No hero images required** - this is a utility application. However:

**Drug Placeholder Icons:**
- Use Font Awesome pill/capsule icons for drug cards where images unavailable
- Consistent 48x48px circular backgrounds with icon centered
- Color-code by drug category if applicable

**Dashboard Illustrations:**
- Empty state illustrations for "No drugs found" or "No recent activity"
- Simple, flat-design medical icons (stethoscope, pill bottle) from Heroicons
- Placement: Centered in empty table/card states with helpful text below

---

## Implementation Notes

- Use Heroicons for all interface icons (outline style)
- Ensure all form inputs maintain dark mode consistency (bg-surface-elevated, border-border)
- Tables must be fully responsive (horizontal scroll with sticky first column on mobile)
- Role badge in navbar: Uppercase text-xs font-semibold with role-specific background color
- Never use animations for data updates - instant feedback is critical for medical applications