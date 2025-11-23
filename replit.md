# Nethmas - Palmer Family Christmas Wishlist

## Overview

Nethmas is a festive family Christmas wishlist application designed for the Palmer family gathering at Netherwood in 2025. The application enables family members to create, view, and manage their holiday wish lists in a warm, visually delightful interface inspired by consumer-friendly applications. Built with a focus on simplicity and ease of use, anyone can add or edit wishlist items instantly without friction.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool and development server.

**UI Component Library**: Shadcn UI (New York style) with Radix UI primitives for accessible, composable components. The design system leverages Tailwind CSS for styling with custom CSS variables for theming.

**Design Approach**: 
- Photo-centric, card-based interface with festive Christmas theming
- Family members organized in household groupings showing parent-child relationships
- Inline editing for wishlist items without modal dialogs
- Typography system using Quicksand (display), Nunito (body), and Dancing Script (accent/branding)
- Responsive design with mobile-first considerations

**State Management**: TanStack Query (React Query) for server state management with optimistic updates and cache invalidation. No global client state management library is used.

**Routing**: Wouter for lightweight client-side routing.

**Key Design Patterns**:
- Component composition using Radix UI slot pattern
- Custom hooks for reusable logic (mobile detection, toast notifications)
- Type-safe props with TypeScript interfaces
- Separation of presentational and container components

### Backend Architecture

**Framework**: Express.js with TypeScript running on Node.js.

**API Design**: RESTful HTTP endpoints following resource-oriented architecture:
- GET `/api/family-members` - Retrieve all family members
- GET `/api/family-members/:id` - Retrieve specific family member
- GET `/api/wishlist-items` - Retrieve all wishlist items
- GET `/api/wishlist-items/member/:memberId` - Retrieve items for specific member
- POST `/api/wishlist-items` - Create new wishlist item
- PUT `/api/wishlist-items/:id` - Update existing wishlist item
- DELETE `/api/wishlist-items/:id` - Delete wishlist item

**Data Validation**: Zod schemas for runtime type validation with Drizzle-Zod integration for database schema validation.

**Storage Layer**: Abstracted storage interface (IStorage) allowing swappable implementations. Currently uses in-memory storage (MemStorage) with pre-populated family member data. The architecture supports future migration to persistent database storage.

**Development vs Production**: 
- Development: Vite middleware integration with HMR support
- Production: Static file serving of pre-built client assets

### Data Storage Solutions

**Current Implementation**: In-memory storage with hardcoded family member data initialized on application startup. Wishlist items are stored in memory using Map structures.

**Database Schema Design** (prepared for future migration):
- Drizzle ORM configured for PostgreSQL (Neon serverless)
- Schema definitions in TypeScript with Zod validation
- Two primary entities: FamilyMember and WishlistItem
- Family members include household grouping and optional parent-child relationships

**Data Models**:
- `FamilyMember`: id, name, age, role (adult/child), householdId, parentId
- `WishlistItem`: id, familyMemberId, itemName, notes

### External Dependencies

**Database**: Neon Serverless PostgreSQL (configured but not actively used - application currently runs with in-memory storage).

**UI Framework**: 
- Radix UI primitives for accessible component foundations
- Shadcn UI component patterns and styling
- Tailwind CSS for utility-first styling

**Development Tools**:
- Vite for fast development and optimized production builds
- TypeScript for type safety across frontend and backend
- Replit-specific plugins for development banners and cartographer integration

**Fonts**: Google Fonts (Nunito, Quicksand, Dancing Script) loaded via CDN for festive typography.

**Asset Management**: Static images stored in `attached_assets` directory including generated portrait placeholders and hero images for the Christmas-themed interface.