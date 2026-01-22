# CA Monk - Blog Application

A modern, full-featured blog application built with React, TypeScript, TanStack Query, Tailwind CSS, and shadcn/ui.

## Features

- View all blog posts in an elegant card layout
- Click to view detailed blog content with cover images
- Create new blog posts with a user-friendly form
- Real-time data fetching with TanStack Query
- Responsive design that works on all devices
- Loading states and error handling
- Modern UI components from shadcn/ui

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **TanStack Query** - Server state management
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI component library
- **Vite** - Build tool
- **JSON Server** - Mock REST API

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd camonk-interview
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

You need to run two servers simultaneously:

### 1. Start the JSON Server (Backend API)

In your first terminal:
```bash
npm run server
```

The API will run on `http://localhost:3001`

### 2. Start the Development Server (Frontend)

In a second terminal:
```bash
npm run dev
```

The app will run on `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start JSON Server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   ├── BlogCard.tsx    # Individual blog card
│   ├── BlogList.tsx    # List of all blogs
│   ├── BlogDetail.tsx  # Blog detail view
│   └── CreateBlogDialog.tsx  # Create blog form
├── hooks/              # Custom React hooks
│   └── useBlogQueries.ts  # TanStack Query hooks
├── lib/                # Utility functions
│   └── utils.ts        # cn() utility
├── services/           # API services
│   └── blogService.ts  # Blog API calls
├── types/              # TypeScript types
│   └── blog.ts         # Blog interface
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles

db.json                 # JSON Server database
```

## API Endpoints

The JSON Server provides the following endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/blogs` | Get all blogs |
| GET | `/blogs/:id` | Get a specific blog |
| POST | `/blogs` | Create a new blog |

## Usage

### Viewing Blogs

1. When you open the app, you'll see a list of blog posts on the left side
2. Click on any blog card to view its full content on the right side
3. The detail view shows the cover image, category badges, title, date, description, and full content

### Creating a Blog

1. Click the "Create New Blog" button at the top of the left panel
2. Fill in the form with:
   - Title
   - Categories (comma-separated, e.g., "FINANCE, TECH")
   - Description
   - Cover Image URL
   - Content
3. Click "Create Blog" to save
4. The new blog will appear in the list immediately

## Sample Blog Format

```json
{
  "id": 1,
  "title": "Future of Fintech",
  "category": ["FINANCE", "TECH"],
  "description": "Exploring how AI and blockchain are reshaping financial services",
  "date": "2026-01-11T09:12:45.120Z",
  "coverImage": "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
  "content": "Full blog content goes here..."
}
```

## Key Features Implementation

### TanStack Query Integration

- Custom hooks for queries and mutations
- Automatic refetching and cache invalidation
- Loading and error states
- Optimistic updates

### Responsive Design

- Mobile-first approach
- Adapts to different screen sizes
- Smooth transitions and hover effects

### Error Handling

- Graceful error messages
- Network error handling
- Form validation

## Building for Production

```bash
npm run build
```



