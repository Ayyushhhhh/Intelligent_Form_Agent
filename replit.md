# FormMind AI - Intelligent Form Processing Application

## Overview

FormMind AI is an intelligent form processing web application that uses AI to extract data from uploaded documents, analyze forms across multiple documents, and provide conversational Q&A about form contents. The application features a modern, Material Design 3-inspired interface built with React and shadcn/ui components, a Node.js/Express backend, and OpenAI integration for intelligent form analysis.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript and Vite as the build tool

**UI Component System**: 
- shadcn/ui component library (New York style variant)
- Radix UI primitives for accessible, unstyled components
- Tailwind CSS for styling with custom design tokens
- Class Variance Authority (CVA) for component variants

**State Management**:
- React Query (@tanstack/react-query) for server state management and caching
- Local React state for UI state management
- No global state library - relies on props and composition

**Key Design Patterns**:
- Component composition with separate example files for component documentation
- Custom hooks (use-toast, use-mobile) for reusable logic
- TypeScript path aliases (@/, @shared/, @assets/) for clean imports
- Utility-first CSS with Tailwind and semantic color tokens

**Routing**: Single-page application (SPA) with client-side rendering, no explicit router implementation shown

### Backend Architecture

**Runtime**: Node.js with Express.js framework

**API Pattern**: RESTful API with the following endpoints:
- `GET /api/health` - Health check
- `GET /api/forms` - Retrieve all forms
- `GET /api/forms/:id` - Retrieve single form with data
- `POST /api/forms/upload` - Upload and process form documents
- `POST /api/chat` - Chat interface for AI Q&A
- `POST /api/analysis` - Generate cross-document analysis

**Storage Strategy**:
- In-memory storage implementation (MemStorage class)
- Abstract IStorage interface for future database integration
- Forms, form data, and chat messages stored in memory Maps and arrays
- Data structure follows the schema defined in shared/schema.ts

**File Upload Handling**:
- Multer middleware for multipart/form-data processing
- In-memory file storage during upload
- Files converted to base64 strings for storage and AI processing

**Development Setup**:
- Vite middleware integration for hot module replacement (HMR)
- Custom logging middleware for API request/response tracking
- Runtime error overlay plugin for better development experience

### AI Integration

**Provider**: OpenAI API

**Use Cases**:
1. **Form Data Extraction**: OCR and structured data extraction from uploaded documents
2. **Conversational Q&A**: Chat interface for querying form contents
3. **Cross-Document Analysis**: Pattern detection, anomaly identification, and trend analysis across multiple forms

**Implementation Pattern**:
- OpenAI client initialized with API key from environment variables
- AI processing triggered during form upload workflow
- Chat history maintained for contextual conversations
- Analysis insights generated on-demand with confidence scores

### Data Schema

**Form Document Schema**:
- Core fields: id, name, type, status, uploadedAt, confidence
- Optional fields: extractedText, fileData (base64), extractedFields, summary
- Status workflow: 'processing' → 'completed' or 'error'

**Extracted Data Structure**:
- Label-value pairs with confidence scores
- Optional position data for UI highlighting
- Summary metadata (formType, keyFields, dateProcessed, confidence)

**Chat Message Schema**:
- Role-based messages (user/assistant)
- Optional form context (formIds array)
- Citations linking responses to source documents

**Validation**: Zod schemas for runtime type validation and TypeScript type inference

### Design System

**Color Scheme**:
- Light mode: Professional blue primary (216 100% 50%), soft white backgrounds
- Dark mode: Deep blue-black base with lighter blue primary for contrast
- Semantic color tokens using HSL format with CSS custom properties

**Typography**:
- Primary: Inter font family
- Monospace: JetBrains Mono for code/data display
- Responsive scale from text-xs to text-4xl

**Spacing System**: Tailwind's default scale (2, 4, 6, 8, 12, 16 units)

**Interactive States**:
- Custom elevation classes (hover-elevate, active-elevate-2) for depth on interaction
- Consistent border and shadow treatments across components
- Focus states using ring utilities for accessibility

## External Dependencies

### Third-Party Services

**OpenAI API**: 
- Required for all AI features (data extraction, chat, analysis)
- API key configured via `OPENAI_API_KEY` environment variable
- Used through official OpenAI Node.js SDK

### Database

**Current**: In-memory storage (no persistence)

**Planned**: PostgreSQL via Neon Database
- Connection configured in drizzle.config.ts
- `DATABASE_URL` environment variable required
- Drizzle ORM for schema management and queries
- Migration files generated in ./migrations directory
- Note: Database integration is configured but not actively used in current storage implementation

### UI Libraries

**Core UI Framework**:
- Radix UI components (@radix-ui/*) for accessible primitives
- shadcn/ui configuration and components
- React Hook Form with Zod resolvers for form validation

**Styling**:
- Tailwind CSS with PostCSS
- tailwind-merge and clsx for conditional class composition
- Custom CSS variables for theme tokens

### Build Tools

**Development**:
- Vite with React plugin for fast development server
- TypeScript compiler for type checking
- ESBuild for production server bundling

**Replit-Specific Plugins**:
- @replit/vite-plugin-runtime-error-modal
- @replit/vite-plugin-cartographer (development only)
- @replit/vite-plugin-dev-banner (development only)

### File Processing

**Multer**: Multipart form data handling for file uploads
- Memory storage strategy
- Files processed as buffers before conversion to base64

### Session Management

**connect-pg-simple**: PostgreSQL session store
- Configured for future database integration
- Currently unused with in-memory storage