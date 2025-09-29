# Intelligent Form Agent - Design Guidelines

## Design Approach Documentation

**Selected Approach**: Design System Approach with Material Design 3 inspiration
**Justification**: This is a utility-focused productivity tool requiring information-dense displays, data visualization, and consistent patterns for document processing workflows.

**Key Design Principles**:
- **Clarity Over Decoration**: Prioritize content visibility and data comprehension
- **Progressive Disclosure**: Reveal complexity gradually through well-structured information hierarchy
- **Professional Confidence**: Clean, trustworthy interface appropriate for business document processing
- **Efficient Workflows**: Minimize cognitive load with familiar patterns and clear navigation

## Core Design Elements

### Color Palette

**Light Mode**:
- Primary: 216 100% 50% (Professional blue for actions and branding)
- Background: 0 0% 98% (Soft white for content areas)
- Surface: 0 0% 100% (Pure white for cards and panels)
- Border: 216 12% 84% (Subtle borders and dividers)
- Text Primary: 216 100% 8% (High contrast for readability)
- Text Secondary: 216 25% 45% (Supporting text and labels)

**Dark Mode**:
- Primary: 216 100% 65% (Lighter blue for better dark contrast)
- Background: 216 50% 3% (Deep blue-black base)
- Surface: 216 25% 8% (Elevated cards and panels)
- Border: 216 25% 15% (Subtle dark borders)
- Text Primary: 216 25% 95% (High contrast white text)
- Text Secondary: 216 15% 70% (Muted supporting text)

### Typography

**Font Families**: Inter (primary), JetBrains Mono (code/data display)
**Scale**: 
- Headers: font-bold text-2xl to text-4xl
- Body: text-base (16px) with text-sm for secondary info
- Code/Data: text-sm font-mono for extracted form data
- Captions: text-xs for metadata and timestamps

### Layout System

**Tailwind Spacing**: Use units of 2, 4, 6, 8, 12, 16
- Micro spacing (2, 4): Component internal padding, icon gaps
- Standard spacing (6, 8): Card padding, section gaps
- Major spacing (12, 16): Page margins, section separations

**Grid**: 12-column responsive grid with main content area and optional sidebar for form metadata

### Component Library

**Core UI Elements**:
- **Upload Zone**: Large dashed border area with drag-and-drop styling
- **Form Cards**: Clean white/dark surface cards displaying extracted form data with subtle shadows
- **Data Tables**: Striped rows for extracted field/value pairs with proper typography hierarchy
- **Status Indicators**: Colored badges for processing states (processing, completed, error)

**Navigation**:
- **Header**: Minimal top bar with logo, navigation links, and theme toggle
- **Sidebar**: Collapsible panel for form library and filters (desktop only)
- **Breadcrumbs**: For multi-step workflows and form navigation

**Forms & Inputs**:
- **Search Bar**: Prominent search input for Q&A functionality with subtle focus states
- **File Upload**: Drag-and-drop zone with file type indicators and progress bars
- **Question Input**: Larger textarea for natural language queries about forms

**Data Displays**:
- **Summary Cards**: Key metrics and insights displayed in grid layout
- **Field Extraction View**: Two-column layout showing original form sections alongside extracted data
- **Analysis Panel**: Expandable sections for detailed insights and multi-form comparisons

**Overlays**:
- **Processing Modal**: Clean loading states with progress indicators
- **Form Preview**: Full-screen overlay for detailed form viewing
- **Export Dialog**: Simple modal for data export options

### Images

**Hero Section**: No large hero image - this is a utility application focused on functionality over marketing appeal.

**Supporting Images**:
- **Empty States**: Simple illustrations for "no forms uploaded" and "no results found" states
- **Form Thumbnails**: Small preview images of uploaded forms in the sidebar/library view
- **Process Indicators**: Icon-based illustrations showing the AI processing workflow
- **Feature Callouts**: Small supportive icons for features like "AI-powered extraction" and "Multi-form analysis"

### Animations

**Minimal Animation Strategy**:
- **Loading States**: Subtle pulse animation for processing indicators
- **Transitions**: 200ms ease-in-out for state changes and hover effects
- **File Upload**: Smooth drag-and-drop visual feedback
- **Data Reveal**: Gentle fade-in for extracted data as it populates

Avoid complex animations that might distract from document analysis workflows.