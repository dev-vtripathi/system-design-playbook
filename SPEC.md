# System Design Learning Platform - Specification

## Project Overview
- **Project Name**: SystemDesignHub
- **Type**: Single Page Application (React + Tailwind CSS)
- **Core Functionality**: Educational platform for learning system design through real-world case studies
- **Target Users**: Software engineers, developers, and tech interview candidates

## UI/UX Specification

### Layout Structure
- **Navigation**: Sticky navbar with logo, nav links, search, and theme toggle
- **Home Page**: Hero → Category Cards → Featured Systems Grid
- **Listing Page**: Filter sidebar (left) + System cards grid (right)
- **Detail Page**: Sticky sidebar (left) + Content area (right)
- **Footer**: Links, copyright, social icons

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Visual Design

#### Color Palette
- **Primary**: #3B82F6 (Blue-500)
- **Primary Dark**: #60A5FA (Blue-400)
- **Secondary**: #10B981 (Emerald-500)
- **Accent**: #8B5CF6 (Violet-500)
- **Background Light**: #F8FAFC (Slate-50)
- **Background Dark**: #0F172A (Slate-900)
- **Surface Light**: #FFFFFF
- **Surface Dark**: #1E293B (Slate-800)
- **Text Light**: #1E293B (Slate-800)
- **Text Dark**: #F1F5F9 (Slate-100)
- **Border Light**: #E2E8F0 (Slate-200)
- **Border Dark**: #334155 (Slate-700)

#### Difficulty Colors
- Beginner: #10B981 (Emerald)
- Intermediate: #F59E0B (Amber)
- Advanced: #EF4444 (Red)

#### Typography
- **Font Family**: "Inter", system-ui, sans-serif
- **Headings**:
  - H1: 48px/56px, font-weight: 800
  - H2: 36px/44px, font-weight: 700
  - H3: 24px/32px, font-weight: 600
  - H4: 20px/28px, font-weight: 600
- **Body**: 16px/24px, font-weight: 400
- **Small**: 14px/20px, font-weight: 400

#### Spacing System
- Base unit: 4px
- Common: 8px, 12px, 16px, 24px, 32px, 48px, 64px

#### Visual Effects
- Card shadows: `shadow-lg` / `shadow-xl` on hover
- Border radius: 8px (cards), 12px (buttons), 16px (large cards)
- Transitions: 200ms ease for hover states
- Gradient backgrounds for hero section

### Components

1. **Navbar**
   - Logo (left)
   - Nav links: Home, Systems, About (center)
   - Search icon, Theme toggle (right)
   - Mobile: Hamburger menu

2. **HeroSection**
   - Large title with gradient text
   - Subtitle description
   - Search bar with icon
   - Category pills/tags

3. **SystemCard**
   - System icon/thumbnail
   - Title
   - Difficulty badge (color-coded)
   - Description (2 lines max)
   - Tags (max 3 visible)
   - Reading time
   - "View Design" button

4. **DifficultyBadge**
   - Pill shape with icon
   - Color based on level

5. **SearchBar**
   - Input with search icon
   - Clear button
   - Dropdown suggestions

6. **FilterSidebar**
   - Difficulty filter (checkboxes)
   - Category filter
   - Tags filter
   - Clear filters button

7. **ArchitectureDiagram**
   - Horizontal flow diagram
   - Nodes (cards) with component names
   - Arrows connecting components
   - Labels for data flow

8. **RequirementList**
   - Icon + text format
   - Grouped by type (Functional/Non-Functional)

9. **ComparisonTable**
   - Two-column comparison
   - Headers with icons
   - Checkmarks/crosses for features

10. **InterviewTips**
    - Numbered steps
    - Icon per step
    - Expandable details

11. **Footer**
    - 4-column layout
    - Links, social icons
    - Copyright

## Functionality Specification

### Core Features
1. **Home Page**
   - Display hero with search functionality
   - Show 6 category cards (Beginner, Intermediate, Advanced, etc.)
   - Featured systems grid (6 systems)
   - Quick stats (systems count, topics covered)

2. **System Listing Page**
   - Grid of all system cards
   - Filter by difficulty (Beginner/Intermediate/Advanced)
   - Filter by tags
   - Search functionality
   - Sort by: Popular, Newest, Reading Time

3. **System Detail Page**
   - Sidebar navigation with section links
   - All sections as outlined in requirements
   - Architecture diagram visualization
   - Comparison tables where applicable
   - Interview tips section

4. **Search**
   - Real-time search suggestions
   - Search across system names, descriptions, tags
   - Highlight matching text

5. **Theme Toggle**
   - Light/Dark mode switch
   - Persist preference in localStorage

### User Interactions
- Hover effects on cards (scale + shadow)
- Click to navigate to detail page
- Smooth scroll to sections
- Filter updates URL params (shareable)

### Data Handling
- Static JSON data for systems
- Local state management with React hooks
- No backend required

### Edge Cases
- Empty search results → Show "No systems found" message
- No systems match filter → Show "Clear filters" option
- Long system names → Truncate with ellipsis

## Acceptance Criteria
1. ✓ Home page loads with hero, categories, and featured systems
2. ✓ Search bar filters systems in real-time
3. ✓ Clicking a system card navigates to detail page
4. ✓ Detail page shows all sections with proper formatting
5. ✓ Architecture diagram displays with connected components
6. ✓ Comparison tables render with proper formatting
7. ✓ Interview mode section is visible on each detail page
8. ✓ Theme toggle switches between light/dark modes
9. ✓ Mobile responsive layout works on all breakpoints
10. ✓ All 5 sample systems have complete data
11. ✓ Smooth animations and hover effects throughout
12. ✓ Clean, modular code with reusable components