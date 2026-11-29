// data/courses-web-development.js
// Category: Web Development (16 courses)

export const webDevCourses = [
  {
    title: 'Frontend Developer with React.js',
    description: 'Master modern component architecture, Hooks, state management, and API integration to build fast, responsive user interfaces.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809408/frontend-reactjs.png',
    slug: 'frontend-developer-with-reactjs',
    price: 49.00, rating: 4.9, reviewCount: 240, featured: true,
    curriculum: {
      totalSections: 2, totalLessons: 8, totalDuration: '2h 45m',
      sections: [
        { id: 's1', title: 'React Fundamentals & Component Architecture', lessonCount: 4, duration: '1h 15m', lessons: [
          { id: 'l1', title: 'Introduction to the React Ecosystem & Vite Setup', duration: '08:30', isPreview: true },
          { id: 'l2', title: 'JSX, Props & Component Composition', duration: '19:15', isPreview: true },
          { id: 'l3', title: 'State & Event Handling with useState', duration: '22:40', isPreview: false },
          { id: 'l4', title: 'Lifecycle & Side Effects with useEffect', duration: '24:35', isPreview: false },
        ]},
        { id: 's2', title: 'Routing, Data Fetching & Scalable State', lessonCount: 4, duration: '1h 30m', lessons: [
          { id: 'l5', title: 'Modern Styling with Tailwind CSS', duration: '18:20', isPreview: false },
          { id: 'l6', title: 'Client-Side Routing with React Router', duration: '22:10', isPreview: false },
          { id: 'l7', title: 'REST API Integration & Data Fetching', duration: '26:15', isPreview: false },
          { id: 'l8', title: 'Global State Management & Deployment', duration: '23:15', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Raka Pratama', role: 'Frontend Developer', rating: 5, date: '2 weeks ago', comment: 'Hooks and state flow explained clearly even for React beginners.' },
      { id: 'r2', user: 'Nadia Kusuma', role: 'Junior Web Engineer', rating: 5, date: '3 weeks ago', comment: 'API integration and component structure directly applicable to real projects.' },
      { id: 'r3', user: 'Dimas Saputra', role: 'UI Engineer', rating: 5, date: '1 month ago', comment: 'Each lesson is well-paced and easy to follow hands-on.' },
    ],
  },
  {
    title: 'Full-Stack JavaScript MERN Bootcamp',
    description: 'Build end-to-end web applications from scratch using MongoDB, Express.js, React, and Node.js with JWT authentication.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809409/fullstack-mern.png',
    slug: 'full-stack-javascript-mern',
    price: 79.00, rating: 4.8, reviewCount: 196, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 8, totalDuration: '3h 20m',
      sections: [
        { id: 's1', title: 'RESTful API Backend with Node.js, Express & MongoDB', lessonCount: 4, duration: '1h 45m', lessons: [
          { id: 'l1', title: 'MERN Architecture & Express Server Setup', duration: '12:10', isPreview: true },
          { id: 'l2', title: 'Schemas & CRUD Operations with Mongoose', duration: '28:40', isPreview: true },
          { id: 'l3', title: 'JWT-Based Authentication & Authorization', duration: '32:25', isPreview: false },
          { id: 'l4', title: 'Request Validation & Error Handling Middleware', duration: '31:45', isPreview: false },
        ]},
        { id: 's2', title: 'React Frontend Integration & Full-Stack Deployment', lessonCount: 4, duration: '1h 35m', lessons: [
          { id: 'l5', title: 'Connecting a React Client to an Express API', duration: '22:15', isPreview: false },
          { id: 'l6', title: 'Protected Routes & Client Token Management', duration: '24:50', isPreview: false },
          { id: 'l7', title: 'File Uploads & Database Query Optimization', duration: '25:10', isPreview: false },
          { id: 'l8', title: 'Environment Variables & Production Deployment', duration: '22:45', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Bagas Wijaya', role: 'Full-Stack Developer', rating: 5, date: '2 weeks ago', comment: 'Seeing Express, MongoDB, and React connect from scratch was really satisfying.' },
      { id: 'r2', user: 'Tari Anggraini', role: 'Software Engineer', rating: 5, date: '1 month ago', comment: 'JWT flow explained clearly so frontend-backend connection made sense.' },
      { id: 'r3', user: 'Hendra Gunawan', role: 'Bootcamp Student', rating: 4, date: '1 month ago', comment: 'Dense material but the REST API and CRUD sections are excellent.' },
    ],
  },
  {
    title: 'Full-Stack Next.js & Laravel Development',
    description: 'Combine Next.js frontend performance with Laravel REST API backend, Sanctum authentication, and relational database design.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809410/fullstack-nextjs-laravel.png',
    slug: 'full-stack-nextjs-laravel',
    price: 89.00, rating: 4.9, reviewCount: 164, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 8, totalDuration: '3h 10m',
      sections: [
        { id: 's1', title: 'Backend API & Database with Laravel', lessonCount: 4, duration: '1h 40m', lessons: [
          { id: 'l1', title: 'Laravel API Setup, Migrations & Eloquent ORM', duration: '14:20', isPreview: true },
          { id: 'l2', title: 'Database Relations & API Resource Formatting', duration: '27:30', isPreview: true },
          { id: 'l3', title: 'SPA & Token Authentication with Laravel Sanctum', duration: '31:10', isPreview: false },
          { id: 'l4', title: 'Role Permissions, Pagination & API Filtering', duration: '27:00', isPreview: false },
        ]},
        { id: 's2', title: 'Modern Frontend with Next.js App Router', lessonCount: 4, duration: '1h 30m', lessons: [
          { id: 'l5', title: 'Next.js App Router Architecture & Server Components', duration: '21:45', isPreview: false },
          { id: 'l6', title: 'Consuming Laravel APIs, Caching & Revalidation', duration: '24:15', isPreview: false },
          { id: 'l7', title: 'Form Handling, Validation & Data Mutations', duration: '23:30', isPreview: false },
          { id: 'l8', title: 'CORS Configuration & Split Deployment', duration: '20:30', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Fajar Ramadhan', role: 'Web Developer', rating: 5, date: '1 week ago', comment: 'Rare to find a course that covers Laravel API with Next.js this cleanly.' },
      { id: 'r2', user: 'Dewi Lestari', role: 'Backend & Frontend Dev', rating: 5, date: '3 weeks ago', comment: 'Migrations, data relations, and form validation in Next.js were all very helpful.' },
      { id: 'r3', user: 'Yusuf Maulana', role: 'Full-Stack Dev', rating: 5, date: '1 month ago', comment: 'Clean code structure easy to follow for mid-scale applications.' },
    ],
  },
  {
    title: 'TypeScript for Modern Web Applications',
    description: 'Write safer, maintainable JavaScript using static typing, generics, utility types, and strict type patterns in React projects.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809433/typescript-modern-web.png',
    slug: 'typescript-for-modern-web',
    price: 45.00, rating: 4.9, reviewCount: 134, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 7, totalDuration: '2h 10m',
      sections: [
        { id: 's1', title: 'Type System, Interfaces & Type Narrowing', lessonCount: 4, duration: '1h 10m', lessons: [
          { id: 'l1', title: 'TypeScript Setup & tsconfig.json Configuration', duration: '11:20', isPreview: true },
          { id: 'l2', title: 'Primitives, Unions, Intersections & Type Aliases', duration: '19:40', isPreview: true },
          { id: 'l3', title: 'Interfaces vs Types & Safe Type Narrowing', duration: '20:10', isPreview: false },
          { id: 'l4', title: 'Typing Functions, Events & Async Promises', duration: '18:50', isPreview: false },
        ]},
        { id: 's2', title: 'Generics & TypeScript in the React Ecosystem', lessonCount: 3, duration: '1h 00m', lessons: [
          { id: 'l5', title: 'Generic Types, Constraints & Utility Types', duration: '21:30', isPreview: false },
          { id: 'l6', title: 'Typing Props, Context & Custom Hooks in React', duration: '20:15', isPreview: false },
          { id: 'l7', title: 'Validating API Responses & Avoiding Any', duration: '18:15', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Kevin Hartanto', role: 'React Developer', rating: 5, date: '2 weeks ago', comment: 'After understanding type narrowing and generics, debugging in React became much less frequent.' },
      { id: 'r2', user: 'Salsa Maharani', role: 'Frontend Engineer', rating: 5, date: '1 month ago', comment: 'Examples for typing props, hooks, and API responses are directly relevant to daily work.' },
      { id: 'r3', user: 'Reza Firmansyah', role: 'Web Engineer', rating: 5, date: '2 months ago', comment: "No theoretical confusion since everything is applied to real cases right away." },
    ],
  },
  {
    title: 'Next.js App Router & Full-Stack SSR',
    description: 'Build SEO-friendly, high-speed web apps using Server Components, Server Actions, streaming UI, and route handlers.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809418/nextjs-app-router.png',
    slug: 'nextjs-app-router-mastery',
    price: 59.00, rating: 4.8, reviewCount: 178, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 7, totalDuration: '2h 30m',
      sections: [
        { id: 's1', title: 'Routing, Layouts & Server vs. Client Components', lessonCount: 4, duration: '1h 20m', lessons: [
          { id: 'l1', title: 'App Router Folder Structure & Nested Layouts', duration: '16:10', isPreview: true },
          { id: 'l2', title: 'When to Use Server vs. Client Components', duration: '22:45', isPreview: true },
          { id: 'l3', title: 'Dynamic Routes, Search Params & Metadata API', duration: '21:05', isPreview: false },
          { id: 'l4', title: 'Loading UI, Error Boundaries & Suspense', duration: '20:00', isPreview: false },
        ]},
        { id: 's2', title: 'Data Fetching, Server Actions & Caching', lessonCount: 3, duration: '1h 10m', lessons: [
          { id: 'l5', title: 'Data Fetching & Caching Strategies in Next.js', duration: '24:20', isPreview: false },
          { id: 'l6', title: 'Data Mutations with Server Actions & Revalidation', duration: '25:10', isPreview: false },
          { id: 'l7', title: 'Route Handlers & Deploying to Vercel', duration: '20:30', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Aulia Rahman', role: 'Next.js Developer', rating: 5, date: '2 weeks ago', comment: 'The difference between Server and Client Components finally clicked without going in circles.' },
      { id: 'r2', user: 'Gilang Permana', role: 'Frontend Developer', rating: 5, date: '3 weeks ago', comment: 'Server Actions and cache revalidation sections are very useful for dynamic pages.' },
      { id: 'r3', user: 'Putri Wulandari', role: 'Web Developer', rating: 4, date: '1 month ago', comment: 'Great for leveling up from plain React to modern App Router.' },
    ],
  },
  {
    title: 'Tailwind CSS & Responsive UI Engineering',
    description: 'Craft clean, consistent, and responsive interfaces rapidly using utility-first styling, custom themes, and accessible patterns.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809432/tailwind-responsive-ui.png',
    slug: 'tailwind-css-responsive-ui',
    price: 35.00, rating: 4.7, reviewCount: 121, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 6, totalDuration: '1h 50m',
      sections: [
        { id: 's1', title: 'Utility-First Mindset, Flexbox & CSS Grid', lessonCount: 3, duration: '0h 55m', lessons: [
          { id: 'l1', title: 'Tailwind CSS Setup & Utility-First Principles', duration: '12:15', isPreview: true },
          { id: 'l2', title: 'Responsive Breakpoints, Flexbox & Grid Layouts', duration: '22:30', isPreview: true },
          { id: 'l3', title: 'Spacing, Typography, Colors & State Variants', duration: '20:15', isPreview: false },
        ]},
        { id: 's2', title: 'Custom Themes, Dark Mode & Reusable Components', lessonCount: 3, duration: '0h 55m', lessons: [
          { id: 'l4', title: 'Customizing Themes, Fonts & Design Tokens', duration: '18:40', isPreview: false },
          { id: 'l5', title: 'Implementing Dark Mode & Smooth Transitions', duration: '17:20', isPreview: false },
          { id: 'l6', title: 'Structuring Maintainable & Scalable UI Components', duration: '19:00', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Ilham Akbar', role: 'UI Developer', rating: 5, date: '2 weeks ago', comment: 'Building responsive layouts and dark mode became much faster and more consistent.' },
      { id: 'r2', user: 'Rina Novitasari', role: 'Frontend Dev', rating: 5, date: '1 month ago', comment: 'Grid, spacing, and design token sections make styling code much more organized.' },
      { id: 'r3', user: 'Arif Hidayat', role: 'Junior Frontend', rating: 4, date: '1 month ago', comment: 'Perfect for polishing mobile and desktop layouts quickly.' },
    ],
  },
  {
    title: 'Backend API Engineering with Node.js & Express',
    description: 'Design scalable RESTful APIs with clean layered architecture, input validation, authentication, error handling, and logging.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809419/nodejs-express-api.png',
    slug: 'nodejs-express-rest-api',
    price: 55.00, rating: 4.8, reviewCount: 156, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 7, totalDuration: '2h 25m',
      sections: [
        { id: 's1', title: 'Express Fundamentals, Routing & Middleware', lessonCount: 4, duration: '1h 15m', lessons: [
          { id: 'l1', title: 'Node.js Event Loop & Express Project Structure', duration: '14:10', isPreview: true },
          { id: 'l2', title: 'RESTful Routing, HTTP Status Codes & Query Params', duration: '20:25', isPreview: true },
          { id: 'l3', title: 'Custom Middleware, CORS & Security Headers', duration: '19:45', isPreview: false },
          { id: 'l4', title: 'Centralized Error Handling & Request Validation', duration: '20:40', isPreview: false },
        ]},
        { id: 's2', title: 'Authentication, Pagination & Endpoint Testing', lessonCount: 3, duration: '1h 10m', lessons: [
          { id: 'l5', title: 'Password Hashing & JWT-Based Authentication', duration: '25:15', isPreview: false },
          { id: 'l6', title: 'Pagination, Filtering, Sorting & Rate Limiting', duration: '23:30', isPreview: false },
          { id: 'l7', title: 'Testing API Endpoints & Production Readiness', duration: '21:15', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Danu Prasetyo', role: 'Backend Developer', rating: 5, date: '2 weeks ago', comment: 'Layered folder structure, validation, and error handling are clean and production-ready.' },
      { id: 'r2', user: 'Maya Anggraini', role: 'API Engineer', rating: 5, date: '3 weeks ago', comment: 'Directly covers pagination, filtering, and endpoint security.' },
      { id: 'r3', user: 'Taufik Hidayat', role: 'Full-Stack Dev', rating: 4, date: '1 month ago', comment: 'Very helpful for anyone building their first industry-standard REST API.' },
    ],
  },
  {
    title: 'Relational Database & Prisma ORM with PostgreSQL',
    description: 'Model normalized relational schemas, write clean migrations, optimize queries, and handle transactions with PostgreSQL and Prisma.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809421/postgresql-prisma-db.png',
    slug: 'postgresql-prisma-database-design',
    price: 59.00, rating: 4.9, reviewCount: 110, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 6, totalDuration: '2h 05m',
      sections: [
        { id: 's1', title: 'Relational Schema Design & PostgreSQL Basics', lessonCount: 3, duration: '1h 00m', lessons: [
          { id: 'l1', title: 'Database Normalization & One-to-Many / Many-to-Many Relations', duration: '21:10', isPreview: true },
          { id: 'l2', title: 'Primary Keys, Foreign Keys, Indexes & Constraints', duration: '20:20', isPreview: true },
          { id: 'l3', title: 'Core SQL Queries, Joins & Aggregations in PostgreSQL', duration: '18:30', isPreview: false },
        ]},
        { id: 's2', title: 'Prisma Schema, Migrations & Query Optimization', lessonCount: 3, duration: '1h 05m', lessons: [
          { id: 'l4', title: 'Prisma ORM Setup, Schema & Database Migrations', duration: '20:15', isPreview: false },
          { id: 'l5', title: 'Relational CRUD, Filtering & Nested Includes', duration: '23:40', isPreview: false },
          { id: 'l6', title: 'Database Transactions, Seeding & Query Performance', duration: '21:05', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Bima Sakti', role: 'Backend Engineer', rating: 5, date: '1 week ago', comment: 'Table relation design and Prisma migrations became much more structured.' },
      { id: 'r2', user: 'Nabila Putri', role: 'Software Engineer', rating: 5, date: '3 weeks ago', comment: 'Index, transaction, and query performance explanations were very insightful.' },
      { id: 'r3', user: 'Yoga Pratama', role: 'Web Developer', rating: 5, date: '1 month ago', comment: 'Perfect for strengthening relational database foundations before going to production.' },
    ],
  },
  {
    title: 'State Management & Server State in React',
    description: 'Compare local, global, and server state patterns in React to avoid prop drilling, race conditions, and unnecessary re-renders.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809424/react-state-fetching.png',
    slug: 'state-management-data-fetching-react',
    price: 49.00, rating: 4.8, reviewCount: 131, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 6, totalDuration: '1h 55m',
      sections: [
        { id: 's1', title: 'Lifting State, Context & Lightweight Global Stores', lessonCount: 3, duration: '0h 55m', lessons: [
          { id: 'l1', title: 'Deciding Between Local, URL & Global State', duration: '16:40', isPreview: true },
          { id: 'l2', title: 'When to Use Context API vs. a Global Store', duration: '19:20', isPreview: true },
          { id: 'l3', title: 'Writing Selectors & Preventing Excess Re-Renders', duration: '19:00', isPreview: false },
        ]},
        { id: 's2', title: 'Async Fetching, AbortController & Cache State', lessonCount: 3, duration: '1h 00m', lessons: [
          { id: 'l4', title: 'Handling Loading, Error, Empty States & Retries', duration: '20:15', isPreview: false },
          { id: 'l5', title: 'Canceling Stale Requests with AbortController', duration: '19:30', isPreview: false },
          { id: 'l6', title: 'Syncing Pagination, Search & Filter State', duration: '20:15', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Galih Pratama', role: 'React Engineer', rating: 5, date: '1 week ago', comment: 'Very helpful for understanding when to use local, URL, or global store.' },
      { id: 'r2', user: 'Intan Permata', role: 'Frontend Dev', rating: 5, date: '3 weeks ago', comment: 'Loading, error state, and filter sync handling makes UI much smoother.' },
      { id: 'r3', user: 'Eko Kurniawan', role: 'Web Engineer', rating: 4, date: '1 month ago', comment: 'Solves excessive re-renders and messy data fetching issues.' },
    ],
  },
  {
    title: 'Semantic HTML, CSS Architecture & Web Accessibility',
    description: 'Build inclusive, keyboard-friendly, and maintainable web layouts following semantic HTML, ARIA basics, and WCAG principles.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809438/web-accessibility-a11y.png',
    slug: 'responsive-web-design-accessibility',
    price: 35.00, rating: 4.7, reviewCount: 98, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 5, totalDuration: '1h 35m',
      sections: [
        { id: 's1', title: 'Semantic HTML & Meaningful Document Structure', lessonCount: 2, duration: '0h 35m', lessons: [
          { id: 'l1', title: 'HTML5 Landmarks, Heading Hierarchy & Form Labels', duration: '18:10', isPreview: true },
          { id: 'l2', title: 'Avoiding Div Soup & Improving Basic SEO', duration: '16:50', isPreview: true },
        ]},
        { id: 's2', title: 'Focus Management, Contrast & UI Accessibility', lessonCount: 3, duration: '1h 00m', lessons: [
          { id: 'l3', title: 'Keyboard Navigation, Focus Rings & Skip Links', duration: '20:20', isPreview: false },
          { id: 'l4', title: 'Color Contrast, Alt Text & Purposeful ARIA Attributes', duration: '21:10', isPreview: false },
          { id: 'l5', title: 'Accessibility Audits with Browser DevTools', duration: '18:30', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Lutfi Hakim', role: 'Frontend Developer', rating: 5, date: '2 weeks ago', comment: 'Reminded me of many important details like semantic HTML, contrast, and keyboard focus.' },
      { id: 'r2', user: 'Mega Safitri', role: 'UI Engineer', rating: 5, date: '1 month ago', comment: 'DevTools audit and ARIA usage became more targeted and purposeful.' },
      { id: 'r3', user: 'Hafiz Ramadhan', role: 'Web Developer', rating: 4, date: '2 months ago', comment: 'Concise and straight to the practices often missed in web projects.' },
    ],
  },
  {
    title: 'Frontend Testing & UI Quality Assurance',
    description: 'Catch regressions early by testing components, user interactions, forms, and edge states with confidence before release.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809409/frontend-testing-qa.png',
    slug: 'frontend-testing-quality-assurance',
    price: 45.00, rating: 4.8, reviewCount: 104, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 6, totalDuration: '1h 50m',
      sections: [
        { id: 's1', title: 'Testing Strategy, Unit Logic & UI Components', lessonCount: 3, duration: '0h 55m', lessons: [
          { id: 'l1', title: 'Choosing What to Test in a Frontend App', duration: '16:50', isPreview: true },
          { id: 'l2', title: 'Testing Utility Functions, Formatters & Validation', duration: '18:10', isPreview: true },
          { id: 'l3', title: 'Testing Component Rendering & Conditional States', duration: '20:00', isPreview: false },
        ]},
        { id: 's2', title: 'Simulating User Interactions, Forms & Mock APIs', lessonCount: 3, duration: '0h 55m', lessons: [
          { id: 'l4', title: 'Simulating Clicks, Form Inputs, Search & Pagination', duration: '19:20', isPreview: false },
          { id: 'l5', title: 'Mocking API Responses for Success & Error States', duration: '18:40', isPreview: false },
          { id: 'l6', title: 'Manual QA Checklist Before Submitting & Deploying', duration: '17:00', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Bagus Santoso', role: 'QA & Frontend Dev', rating: 5, date: '2 weeks ago', comment: 'Learning to test form components and mock APIs became much more focused.' },
      { id: 'r2', user: 'Sari Indah', role: 'Frontend Engineer', rating: 5, date: '1 month ago', comment: 'Helped catch regression bugs before pushing features to production.' },
      { id: 'r3', user: 'Rendy Wijaya', role: 'Software Engineer', rating: 4, date: '2 months ago', comment: 'Clear enough to start building a testing habit in projects.' },
    ],
  },
  {
    title: 'JavaScript ES2024 Deep Dive',
    description: 'Master modern JavaScript features including async iterators, pattern matching, temporal API, and advanced array methods for professional development.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809412/javascript-es2024.png',
    slug: 'javascript-es2024-deep-dive',
    price: 42.00, rating: 4.8, reviewCount: 143, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 7, totalDuration: '2h 20m',
      sections: [
        { id: 's1', title: 'Modern Syntax, Destructuring & Async Patterns', lessonCount: 4, duration: '1h 15m', lessons: [
          { id: 'l1', title: 'ES Modules, Destructuring & Spread Patterns', duration: '17:30', isPreview: true },
          { id: 'l2', title: 'Closures, Prototypes & the this Keyword', duration: '21:40', isPreview: true },
          { id: 'l3', title: 'Promises, Async/Await & Error Handling', duration: '23:10', isPreview: false },
          { id: 'l4', title: 'Generators, Iterators & Lazy Sequences', duration: '13:40', isPreview: false },
        ]},
        { id: 's2', title: 'New ES2024 Features & Performance Patterns', lessonCount: 3, duration: '1h 05m', lessons: [
          { id: 'l5', title: 'Array Grouping, Object.groupBy & New Methods', duration: '19:50', isPreview: false },
          { id: 'l6', title: 'Temporal API & Date Handling Without Libraries', duration: '22:10', isPreview: false },
          { id: 'l7', title: 'Performance Profiling & Memory Leak Detection', duration: '23:00', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Marco Fernandez', role: 'JavaScript Engineer', rating: 5, date: '1 week ago', comment: 'Finally a course that covers ES2024 features with real-world examples.' },
      { id: 'r2', user: 'Priya Sharma', role: 'Frontend Dev', rating: 5, date: '2 weeks ago', comment: 'The async patterns section alone was worth the price.' },
      { id: 'r3', user: 'James Liu', role: 'Web Developer', rating: 4, date: '3 weeks ago', comment: 'Great depth without being overwhelming. Temporal API section is gold.' },
    ],
  },
  {
    title: 'React Native: Cross-Platform Mobile Apps',
    description: 'Build iOS and Android apps from a single codebase using React Native, Expo, navigation, and native device APIs.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809424/react-native-mobile.png',
    slug: 'react-native-cross-platform-mobile',
    price: 69.00, rating: 4.7, reviewCount: 118, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 7, totalDuration: '2h 40m',
      sections: [
        { id: 's1', title: 'Expo Setup, Components & Navigation', lessonCount: 4, duration: '1h 25m', lessons: [
          { id: 'l1', title: 'React Native Architecture & Expo Project Setup', duration: '15:20', isPreview: true },
          { id: 'l2', title: 'Core Components: View, Text, Image & ScrollView', duration: '22:10', isPreview: true },
          { id: 'l3', title: 'Stack, Tab & Drawer Navigation with Expo Router', duration: '26:30', isPreview: false },
          { id: 'l4', title: 'Styling with StyleSheet & Platform-Specific Code', duration: '21:00', isPreview: false },
        ]},
        { id: 's2', title: 'State, APIs & Device Features', lessonCount: 3, duration: '1h 15m', lessons: [
          { id: 'l5', title: 'Fetching Data, Loading States & Error Boundaries', duration: '24:40', isPreview: false },
          { id: 'l6', title: 'Camera, Location & Push Notifications', duration: '25:30', isPreview: false },
          { id: 'l7', title: 'Building & Publishing to App Store & Play Store', duration: '24:50', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Sarah Johnson', role: 'Mobile Developer', rating: 5, date: '2 weeks ago', comment: 'The Expo Router section saved me weeks of figuring out navigation on my own.' },
      { id: 'r2', user: 'David Chen', role: 'Full-Stack Dev', rating: 4, date: '1 month ago', comment: 'Good bridge from React web to mobile. Device APIs section is well explained.' },
      { id: 'r3', user: 'Aisha Patel', role: 'App Developer', rating: 5, date: '1 month ago', comment: 'Publishing guide at the end was clear and saved a lot of troubleshooting.' },
    ],
  },
  {
    title: 'GraphQL API Design with Apollo',
    description: 'Design and consume flexible GraphQL APIs using Apollo Server and Client, with schema design, resolvers, and real-time subscriptions.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809411/graphql-apollo.png',
    slug: 'graphql-api-design-apollo',
    price: 59.00, rating: 4.8, reviewCount: 97, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 6, totalDuration: '2h 10m',
      sections: [
        { id: 's1', title: 'GraphQL Fundamentals & Schema Design', lessonCount: 3, duration: '1h 05m', lessons: [
          { id: 'l1', title: 'REST vs GraphQL & Schema Definition Language', duration: '19:30', isPreview: true },
          { id: 'l2', title: 'Queries, Mutations & Resolver Functions', duration: '24:20', isPreview: true },
          { id: 'l3', title: 'Arguments, Variables & Input Types', duration: '21:10', isPreview: false },
        ]},
        { id: 's2', title: 'Apollo Client, Caching & Subscriptions', lessonCount: 3, duration: '1h 05m', lessons: [
          { id: 'l4', title: 'Apollo Client Setup & Query/Mutation Hooks', duration: '22:40', isPreview: false },
          { id: 'l5', title: 'Normalized Cache, Pagination & Optimistic Updates', duration: '23:50', isPreview: false },
          { id: 'l6', title: 'Real-Time Subscriptions with WebSockets', duration: '18:30', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Elena Russo', role: 'API Developer', rating: 5, date: '1 week ago', comment: 'Schema design and resolver sections are exceptionally practical.' },
      { id: 'r2', user: 'Michael Torres', role: 'Frontend Engineer', rating: 4, date: '3 weeks ago', comment: 'Apollo Client caching finally makes sense after this course.' },
      { id: 'r3', user: 'Zara Ahmed', role: 'Full-Stack Dev', rating: 5, date: '1 month ago', comment: 'Real-time subscriptions section alone justified the purchase.' },
    ],
  },
  {
    title: 'Web Security & API Protection Fundamentals',
    description: 'Understand and defend against OWASP Top 10 threats, implement rate limiting, input sanitization, CORS, CSP, and secure auth flows.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809440/web-security-api.png',
    slug: 'web-security-api-protection',
    price: 65.00, rating: 4.9, reviewCount: 89, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 7, totalDuration: '2h 30m',
      sections: [
        { id: 's1', title: 'Common Vulnerabilities & Defense Techniques', lessonCount: 4, duration: '1h 20m', lessons: [
          { id: 'l1', title: 'OWASP Top 10 Overview & Threat Modeling', duration: '20:15', isPreview: true },
          { id: 'l2', title: 'SQL Injection, XSS & CSRF Prevention', duration: '24:30', isPreview: true },
          { id: 'l3', title: 'Input Sanitization, Parameterized Queries & Escaping', duration: '22:10', isPreview: false },
          { id: 'l4', title: 'CORS Policy, CSP Headers & Security Middleware', duration: '13:05', isPreview: false },
        ]},
        { id: 's2', title: 'Auth Security, Rate Limiting & Secrets Management', lessonCount: 3, duration: '1h 10m', lessons: [
          { id: 'l5', title: 'Secure Session & Token Management Patterns', duration: '24:40', isPreview: false },
          { id: 'l6', title: 'Rate Limiting, Brute-Force Protection & IP Blocking', duration: '23:20', isPreview: false },
          { id: 'l7', title: 'Secrets in Environment Variables & Vault Services', duration: '22:00', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Nathan Wright', role: 'Security Engineer', rating: 5, date: '2 weeks ago', comment: 'OWASP coverage is thorough without being overly theoretical.' },
      { id: 'r2', user: 'Fatima Al-Hassan', role: 'Backend Dev', rating: 5, date: '1 month ago', comment: 'Rate limiting and secrets management sections are directly applicable.' },
      { id: 'r3', user: 'Lucas Pereira', role: 'Full-Stack Dev', rating: 5, date: '1 month ago', comment: 'Now I actually understand why certain security patterns exist.' },
    ],
  },
  {
    title: 'Monorepo & Micro-Frontend Architecture',
    description: 'Scale large frontend codebases using Turborepo, shared component libraries, module federation, and cross-team workflows.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809416/monorepo-microfrontend.png',
    slug: 'monorepo-micro-frontend-architecture',
    price: 74.00, rating: 4.7, reviewCount: 76, featured: false,
    curriculum: {
      totalSections: 2, totalLessons: 6, totalDuration: '2h 15m',
      sections: [
        { id: 's1', title: 'Monorepo Setup with Turborepo & Shared Packages', lessonCount: 3, duration: '1h 10m', lessons: [
          { id: 'l1', title: 'Monorepo vs. Polyrepo Trade-offs & Turborepo Setup', duration: '20:40', isPreview: true },
          { id: 'l2', title: 'Shared UI Library, Configs & TypeScript Paths', duration: '25:10', isPreview: true },
          { id: 'l3', title: 'Remote Caching, Pipeline Ordering & Build Optimization', duration: '24:10', isPreview: false },
        ]},
        { id: 's2', title: 'Module Federation & Cross-Team Deployment', lessonCount: 3, duration: '1h 05m', lessons: [
          { id: 'l4', title: 'Webpack Module Federation Fundamentals', duration: '22:30', isPreview: false },
          { id: 'l5', title: 'Sharing State & Auth Across Micro-Frontends', duration: '21:40', isPreview: false },
          { id: 'l6', title: 'Independent Deployment & Version Contracts', duration: '20:50', isPreview: false },
        ]},
      ],
    },
    reviews: [
      { id: 'r1', user: 'Oliver Schmidt', role: 'Staff Engineer', rating: 5, date: '1 week ago', comment: 'Turborepo pipeline ordering section saved us hours of CI debugging.' },
      { id: 'r2', user: 'Yuki Tanaka', role: 'Frontend Architect', rating: 4, date: '2 weeks ago', comment: 'Module federation finally explained in a way that makes sense.' },
      { id: 'r3', user: 'Lena Müller', role: 'Tech Lead', rating: 5, date: '1 month ago', comment: 'Exactly what we needed before splitting our app into micro-frontends.' },
    ],
  },
];
