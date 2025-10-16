# Medi - Pharmacy Inventory Management System

## Overview
Medi is a professional pharmacy inventory management system designed for four distinct user roles: Manufacturers, Suppliers, Pharmacists, and Patients. The application provides role-based access control with secure authentication, drug inventory management, dispensing capabilities, and patient search functionality.

## Purpose & Goals
- Enable manufacturers to add and manage drug inventory
- Allow suppliers to monitor stock levels across all products
- Facilitate pharmacists in dispensing medications efficiently
- Help patients search for medications and check availability
- Maintain accurate real-time inventory tracking
- Provide professional healthcare-grade UI/UX

## Tech Stack

### Frontend
- **Framework**: React with TypeScript
- **Routing**: Wouter
- **Styling**: Tailwind CSS + Shadcn/UI components
- **State Management**: Zustand (auth), TanStack Query (server state)
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Data Storage**: In-memory storage (MemStorage)
- **Authentication**: Bcrypt for password hashing
- **Validation**: Zod schemas

## Project Architecture

### Data Models

#### User
- `id`: Unique identifier (UUID)
- `email`: User email (unique)
- `password`: Hashed password
- `role`: One of 'manufacturer', 'supplier', 'pharmacist', 'patient'

#### Drug
- `id`: Unique identifier (UUID)
- `productId`: Product identifier (unique)
- `name`: Drug name
- `manufactureDate`: Manufacturing date (optional)
- `expiryDate`: Expiry date (optional)
- `price`: Price in decimal format (optional)
- `stock`: Available quantity (default: 0)

### User Roles & Permissions

1. **Manufacturer**
   - Add new drugs to inventory
   - View all drugs and statistics
   - Monitor stock levels

2. **Supplier**
   - View complete inventory overview
   - Filter and search drugs
   - Track stock levels across all products
   - Monitor low-stock items

3. **Pharmacist**
   - Dispense drugs (reduce stock)
   - View available inventory
   - Search for drugs
   - Quick dispense form

4. **Patient**
   - Search for medications
   - Check drug availability
   - View pricing information
   - Browse available drugs

### API Routes

#### Authentication
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - Login with email/password

#### Drug Management
- `GET /api/drugs` - Get all drugs
- `POST /api/drugs` - Add new drug (Manufacturer)
- `POST /api/drugs/dispense` - Dispense drug (Pharmacist)

### Storage Interface

The application uses in-memory storage with the following operations:
- User management (create, get by email)
- Drug management (create, get all, update stock)
- Data persists during runtime only

## Design System

### Color Palette
- **Primary**: Medical Blue (210 95% 45%) - Trust & professionalism
- **Success**: Green (145 65% 42%) - Stock available
- **Warning**: Orange (35 95% 55%) - Low stock alerts
- **Error**: Red (0 75% 50%) - Out of stock, errors

### Typography
- **Sans**: Inter - UI, tables, forms
- **Mono**: JetBrains Mono - Product IDs, dates, numerical data

### Key Features
- **Dark Mode Support**: Full theme switching capability
- **Responsive Design**: Mobile-first approach
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Professional UI**: Healthcare-grade design with clear hierarchy

## Recent Changes

### 2025-10-16: Initial Implementation
- Created complete schema for Users and Drugs
- Implemented all four role-specific dashboards
- Built authentication system with login/register
- Added theme provider with dark mode support
- Created professional navbar with role badges
- Implemented manufacturer dashboard with drug addition
- Built supplier inventory overview with filtering
- Created pharmacist dispensing interface
- Developed patient search and browse functionality
- Configured design tokens following healthcare UI guidelines

## User Preferences
- Professional healthcare UI aesthetic
- Clear data visualization with tables and cards
- Role-based color coding for user identification
- Emphasis on data accuracy and real-time updates
- Clean, efficient workflows for each user type

## Development Notes

### Frontend Organization
- `/client/src/pages/` - Main page components (Login, Dashboard)
- `/client/src/components/` - Reusable components and role dashboards
- `/client/src/lib/` - Utilities (auth store, API client)
- `/shared/` - Shared TypeScript schemas and types

### Form Validation
All forms use Zod schemas for client-side validation:
- `insertUserSchema` - User registration
- `insertDrugSchema` - Drug creation
- `dispenseDrugSchema` - Drug dispensing

### State Management
- **Authentication**: Zustand with localStorage persistence
- **Server Data**: TanStack Query for caching and revalidation
- **Form State**: React Hook Form with Zod resolver

### Testing Strategy
- Data-testid attributes on all interactive elements
- Test coverage for authentication flow
- Role-based dashboard access verification
- Drug CRUD operations testing
- Dispensing workflow validation

## Future Enhancements (Next Phase)
- JWT token-based authentication for sessions
- Role-based middleware protection
- Patient cart and billing system
- Order history tracking
- Expiry date tracking with automatic alerts
- Advanced analytics dashboard
- Batch operations for inventory management
- Export functionality for reports
