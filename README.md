# BookHaven - Online Bookstore

## Project Description

BookHaven is a modern online bookstore web application built with React that allows users to browse, search, and purchase books. The platform features an intuitive interface, personalized recommendations, and a seamless shopping experience.

## Features

- **Browse Books**: Explore our curated collection of thousands of books
- **Smart Search**: Advanced search with filters for genre, author, price, and more
- **Personalized Recommendations**: Get book suggestions based on your preferences
- **Shopping Cart**: Easy cart management with secure checkout
- **User Dashboard**: Manage your library, wishlist, and orders
- **Responsive Design**: Fully optimized for desktop and mobile devices

## Technologies Used

### Frontend Framework
- **React 18.3.1** - Modern UI library for building interactive interfaces
- **TypeScript** - Type-safe JavaScript for better code quality
- **Vite** - Fast build tool and development server

### UI & Styling
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **Shadcn/ui** - High-quality React component library
- **Radix UI** - Unstyled, accessible UI primitives
- **Lucide React** - Beautiful icon library

### Routing & State
- **React Router DOM 6.30.1** - Client-side routing
- **TanStack Query 5.83.0** - Powerful data fetching and state management

### Form Handling
- **React Hook Form 7.61.1** - Performant form validation
- **Zod 3.25.76** - TypeScript-first schema validation

### Additional Libraries
- **Sonner** - Toast notifications
- **Recharts** - Chart components for data visualization
- **date-fns** - Date utility functions

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bookhaven
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## Project Structure

```
bookhaven/
├── src/
│   ├── assets/          # Images and static assets
│   ├── components/      # Reusable React components
│   │   ├── ui/         # UI component library (shadcn)
│   │   ├── Navbar.tsx  # Navigation component
│   │   └── Footer.tsx  # Footer component
│   ├── pages/          # Page components
│   │   ├── Home.tsx    # Landing page
│   │   ├── About.tsx   # About page
│   │   ├── Features.tsx # Features page
│   │   ├── Contact.tsx # Contact page
│   │   └── Dashboard.tsx # User dashboard
│   ├── lib/            # Utility functions
│   ├── hooks/          # Custom React hooks
│   ├── App.tsx         # Root component
│   └── main.tsx        # Application entry point
├── public/             # Public assets
└── index.html         # HTML template
```

## Pages

1. **Home** (`/`) - Landing page with featured books and key features
2. **About** (`/about`) - Information about BookHaven
3. **Features** (`/features`) - Detailed feature descriptions
4. **Contact** (`/contact`) - Contact form for inquiries
5. **Dashboard** (`/dashboard`) - User dashboard with library, wishlist, and cart
6. **Login** (`/login`) - User login page
7. **Register** (`/register`) - User registration page
8. **Admin Dashboard** (`/admin`) - Admin panel for managing books and orders

## UI Screenshots

### Home Page
![Home Page](screenshots/home.png)
*Modern landing page with hero section and featured books*

### Dashboard
![Dashboard](screenshots/dashboard.png)
*Interactive dashboard for managing library, wishlist, and cart*

## Design System

The application uses a custom design system with:
- **Color Palette**: Warm, book-themed colors (browns, tans)
- **Typography**: Clean, readable fonts optimized for content
- **Spacing**: Consistent spacing scale using Tailwind
- **Components**: Reusable, accessible components from shadcn/ui

### Color Tokens
- Primary: `hsl(24 45% 35%)` - Warm brown
- Secondary: `hsl(27 35% 55%)` - Lighter tan
- Background: White/Dark variants for theme support

## Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Development Guidelines

### Code Quality
- TypeScript strict mode enabled
- ESLint configuration for code quality
- Component-based architecture
- Reusable hooks for common logic

### Best Practices
- Semantic HTML for accessibility
- SEO-optimized meta tags
- Progressive enhancement
- Performance optimization with code splitting

## Deployment

The application can be deployed to:
- **GitHub Pages** - Static site hosting
- **Vercel** - Automatic deployments with Git integration
- **Netlify** - Continuous deployment platform

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## Future Enhancements

- User authentication and accounts
- Payment gateway integration
- Book reviews and ratings
- Advanced recommendation engine
- Order tracking system
- Wishlist sharing
- Email notifications

## License

This project is created for educational purposes as part of a web development course.

## Contact

For questions or feedback about this project, please use the contact form on the website or reach out through the repository.

---

Built with ❤️ for book lovers everywhere
