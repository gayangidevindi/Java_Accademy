# Java Academy

An interactive learning platform for mastering Java programming, designed to help developers learn core Java concepts, APIs, JDBC, microservices, servlets, and build tools through comprehensive tutorials and interactive quizzes.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Available Courses](#available-courses)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Scripts](#scripts)
- [Project Architecture](#project-architecture)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **Interactive Learning**: Browse through comprehensive Java tutorials with syntax highlighting
- **Code Examples**: Rich code examples for every topic with proper formatting
- **AI-Powered Quiz**: Generate and attempt quizzes powered by AI for testing your knowledge
- **Chat Support**: Real-time chat widget for asking questions and getting help
- **Responsive Design**: Mobile-friendly interface for learning on any device
- **Dark/Light Mode**: Theme support for comfortable reading
- **Progress Tracking**: Track your learning progress across all topics
- **Search Functionality**: Quickly find topics and lessons
- **Table of Contents**: Easy navigation within each lesson

## 📁 Project Structure

```
java-academy/
├── public/                    # Static assets
│   └── images/               # Image files
├── src/
│   ├── app/                  # Next.js app directory
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Home page
│   │   ├── api/              # API routes
│   │   │   ├── chat/         # Chat API endpoint
│   │   │   └── generate-quiz/# Quiz generation endpoint
│   │   ├── apis/             # REST APIs module
│   │   ├── build-tools/      # Build Tools module
│   │   ├── core-java/        # Core Java module
│   │   ├── jdbc/             # JDBC module
│   │   ├── microservices/    # Microservices module
│   │   └── servlets/         # Servlets module
│   ├── components/           # Reusable React components
│   │   ├── chat/             # Chat components
│   │   ├── layout/           # Layout components (Navbar, Sidebar, Footer, MobileNav)
│   │   ├── tutorial/         # Tutorial components (AIQuiz, CodeBlock, CodeRunner, etc.)
│   │   └── ui/               # UI components (Badge, Button, Card, Dropdown, etc.)
│   ├── content/              # MDX content files
│   │   ├── apis/             # REST API tutorials
│   │   ├── build-tools/      # Build Tools tutorials
│   │   ├── core-java/        # Core Java tutorials
│   │   ├── jdbc/             # JDBC tutorials
│   │   ├── microservices/    # Microservices tutorials
│   │   └── servlets/         # Servlets tutorials
│   ├── hooks/                # Custom React hooks
│   │   ├── useLocalStorage.ts # Local storage hook
│   │   ├── useProgress.ts    # Progress tracking hook
│   │   └── useTheme.ts       # Theme management hook
│   └── lib/                  # Utility functions and constants
│       ├── constants.ts      # App constants
│       ├── mdx.ts            # MDX processing utilities
│       ├── progress.ts       # Progress tracking utilities
│       ├── types.ts          # TypeScript type definitions
│       └── utils.ts          # General utilities
├── next.config.ts            # Next.js configuration
├── tsconfig.json             # TypeScript configuration
├── postcss.config.mjs         # PostCSS configuration
├── eslint.config.mjs          # ESLint configuration
├── package.json              # Project dependencies
└── README.md                 # This file
```

## 🛠️ Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) 14+ (React framework)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: CSS Modules with PostCSS
- **Content**: MDX (Markdown + JSX) for rich content
- **State Management**: React Hooks
- **Storage**: Browser Local Storage
- **API**: RESTful API with Next.js Route Handlers
- **Code Formatting**: Prettier
- **Linting**: ESLint
- **Font Optimization**: Next.js Font Optimization with Geist

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd java-academy
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Create environment variables** (if needed)
   ```bash
   cp .env.example .env.local
   ```

## ▶️ Running the Application

### Development Mode
Start the development server with hot-reload:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Production Build
Build the application for production:

```bash
npm run build
```

Run the production build:

```bash
npm start
```

### Linting
Check code quality with ESLint:

```bash
npm run lint
```

## 📚 Available Courses

The platform offers 6 comprehensive learning modules:

### 1. **Core Java**
   - Introduction to Java
   - JVM (Java Virtual Machine)
   - Variables and Data Types
   - Control Flow Statements
   - Classes and Objects
   - Object-Oriented Programming
   - Types of Classes
   - Access Modifiers
   - Exception Handling
   - Multithreading
   - Synchronization
   - Collections Framework

### 2. **APIs (REST)**
   - Introduction to REST
   - JSON Serialization
   - OpenAPI Documentation

### 3. **JDBC (Java Database Connectivity)**
   - Introduction to JDBC
   - Connecting to Database
   - CRUD Operations

### 4. **Microservices**
   - Introduction to Microservices
   - Spring Boot Basics
   - REST Controllers
   - Service Communication

### 5. **Servlets**
   - Introduction to Servlets
   - Servlet Lifecycle
   - Request and Response

### 6. **Build Tools**
   - Introduction to Build Tools
   - Maven Basics
   - Gradle Basics

## 🔌 API Endpoints

### Chat API
- **POST** `/api/chat`
  - Description: Send a message to the AI chat assistant
  - Body: `{ message: string }`
  - Response: AI-generated response

### Quiz Generation
- **POST** `/api/generate-quiz`
  - Description: Generate a quiz based on lesson content
  - Body: `{ topic: string, level: string }`
  - Response: Generated quiz questions and answers

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

## 🏗️ Project Architecture

### Components Architecture
- **Navbar**: Main navigation bar with logo and links
- **Sidebar**: Left sidebar for module navigation
- **Footer**: Footer with links and information
- **ChatWidget**: Floating chat widget for AI assistance
- **Tutorial Components**: Lesson, quiz, and code display components
- **UI Components**: Reusable Button, Card, Badge, Dropdown components

### Content Management
- Content is stored as MDX files in `src/content/`
- Each module has dedicated content files numbered sequentially
- Dynamic routing with `[slug]` for individual lessons

### State Management
- React hooks for local component state
- Custom hooks for theme, progress, and storage
- Local storage for persisting user progress

### API Layer
- Route handlers in `src/app/api/`
- RESTful endpoints for chat and quiz generation
- Extensible for additional API routes

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, questions, or feedback, please:
- Open an issue on GitHub
- Use the built-in chat widget on the platform
- Check the FAQ section in the documentation

## 🔗 Links

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [MDX Documentation](https://mdxjs.com/)
- [Learn Next.js](https://nextjs.org/learn)

---

**Happy Learning!** 🎓
