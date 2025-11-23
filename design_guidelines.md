# Nethmas - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from consumer-friendly, visually delightful applications like Airbnb (warm, welcoming cards), Instagram (photo-first profiles), and festive holiday websites. This is an experience-focused family application where joy and visual appeal drive engagement.

## Core Design Principles
1. **Festive Celebration**: Embrace Christmas magic through playful elements, warm atmosphere, and holiday charm
2. **Family Connection**: Visual grouping of family units with clear parent-child relationships
3. **Effortless Interaction**: Zero friction - anyone can add/edit items instantly
4. **Photo-Centric**: Family photos are central to the experience, creating warmth and personality

## Typography
- **Display/Headers**: Festive sans-serif with personality (e.g., "Quicksand" or "Fredoka") - rounded, friendly, holiday-appropriate
- **Body Text**: Clean, readable sans-serif (e.g., "Inter" or "Nunito")
- **Accent**: Script or handwritten style for "Nethmas" branding and special touches
- **Scale**: Large, bold headings (text-4xl to text-6xl), comfortable reading sizes (text-base to text-lg)

## Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Consistent rhythm creating breathing room between festive elements
- Generous padding around wishlist cards and family groupings

## Component Library

### Hero Section
- **Large hero image**: Festive winter scene or Christmas gathering (warmly lit, cozy atmosphere - could be Netherwood house decorated for Christmas, family gathered around tree, or winter wonderland scene)
- Prominent "Nethmas" branding with playful typography
- Welcoming tagline: "The Palmer Family Christmas 2025"
- Buttons with blurred backgrounds overlaid on hero image

### Family Profile Cards
- **Photo-first design**: Large circular or rounded-square profile images
- Name prominently displayed below photo
- Visual badges indicating age for children (e.g., "4 years old")
- Subtle festive borders or snow-dusted frames
- **Household Grouping**: Cards arranged in family units with visual connection (shared background card, connecting lines, or grouped containers)
  - Parents side-by-side
  - Children displayed below their parents with smaller cards
  - Clear visual hierarchy showing family relationships

### Wishlist Interface
- **Card-based layout** for individual wishlist items
- Each item shows: gift description, optional notes, quantity needed
- Inline editing: Click to edit directly without modal dialogs
- Empty state: Festive illustration with encouraging message ("Start your wishlist magic!")
- Add item button: Prominent, playful with festive icon

### Navigation
- Fixed top navigation with "Nethmas" logo/branding
- Quick jump menu to each family member
- Household filtering: "View by Family" toggle

### Festive Accents
- Subtle snowflake decorative elements (not distracting)
- Holly, candy cane, or ornament icons as visual separators
- Gentle winter-themed backgrounds (soft snow patterns, bokeh lights)
- Festive iconography: gifts, stars, wreaths used purposefully

## Images Specification

### Hero Image
- **Placement**: Full-width hero section at page top
- **Description**: Warm, inviting Christmas scene - options include:
  1. Netherwood house exterior decorated with lights and wreaths
  2. Cozy interior with decorated Christmas tree and stockings
  3. Winter wonderland with snow-covered trees and warm lighting
  4. Family gathering scene (generic, warm, festive)
- **Treatment**: Slight overlay to ensure text readability
- **Height**: 60-70vh on desktop, 50vh on mobile

### Family Member Photos
- **Placement**: Profile cards for all 12 family members
- **Description**: Headshots or casual portraits - candid, happy expressions
- **Format**: Circular or rounded-square crops (consistent throughout)
- **Sizing**: Parents 120-150px, children 100-120px

### Decorative Elements
- Small festive icons/illustrations: ornaments, wrapped presents, holly sprigs
- Background textures: subtle snow patterns, bokeh light effects

## Page Structure

### Main View (Single Page Application)
1. **Hero Section**: Welcome message with Nethmas branding
2. **Family Overview**: All households displayed in grouped cards
3. **Wishlist Management**: Click any family member to expand their wishlist inline or navigate to dedicated view
4. **Footer**: Simple holiday greeting, year "2025"

### Interaction Patterns
- **Add Item**: Prominent "+ Add Gift" button on each wishlist
- **Edit Item**: Click directly on item text to edit inline
- **Delete Item**: Small X icon on hover
- **No confirmations**: Immediate, frictionless updates
- **Visual feedback**: Gentle animations on add/delete (fade in/out)

## Accessibility
- Sufficient contrast on festive backgrounds
- Clear focus states for keyboard navigation
- Descriptive labels for all interactive elements
- Proper heading hierarchy

## Responsive Behavior
- **Desktop**: Multi-column family grid (3-4 columns)
- **Tablet**: 2 columns for families
- **Mobile**: Single column, stacked families with children grouped under parents

This creates a joyful, visually rich Christmas experience that celebrates family while keeping wishlist management simple and delightful!