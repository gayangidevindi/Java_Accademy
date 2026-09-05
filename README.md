# Java Academy

Java Academy is an interactive Java learning platform built with Next.js, TypeScript, Tailwind CSS, and MDX. It combines structured lessons, Java examples, progress tracking, search, theme support, an AI tutor, and generated knowledge-check quizzes.

## Features

- Six Java learning modules with 12 lessons each
- MDX lessons with syntax-highlighted Java examples, tables, callouts, and navigation
- AI-generated ten-question quizzes powered by Groq
- AI chat assistant for Java questions
- Automatic quiz retry for transient failures and delayed retry for Groq rate limits
- Best-score tracking in browser local storage
- Light and dark themes
- Responsive desktop and mobile navigation
- Search and table-of-contents navigation

## Technology Stack

- Next.js 16 with the App Router
- React 19
- TypeScript 5
- Tailwind CSS 4 with PostCSS
- MDX through `next-mdx-remote`, `@next/mdx`, and `remark-gfm`
- Groq SDK for AI chat and quiz generation
- Lucide React for icons
- ESLint 9 with `eslint-config-next`

## Requirements

- Node.js 20 or newer is recommended
- npm
- A Groq API key for the chat assistant and AI quiz generation

## Getting Started

Install dependencies:

```bash
npm install
```

Create `.env.local` in the project root:

```env
GROQ_API_KEY=your_groq_api_key
```

The key is used only by server-side route handlers. Do not prefix it with `NEXT_PUBLIC_` or expose it in client-side code.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Commands

```bash
npm run build
npm start
```

Available npm scripts:

| Script | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Curriculum

Every module contains 12 ordered lessons. Lesson metadata is defined in `src/lib/constants.ts`, and matching MDX files live under `src/content/`.

### Core Java

Introduction to Java, JVM, Variables and Data Types, Control Flow Statements, Classes and Objects, Object-Oriented Programming, Types of Class, Access Modifiers, Exception Handling, Multithreading, Synchronization, and Collections Framework.

### Servlets

Introduction to Servlets, Servlet Lifecycle, Request and Response Objects, GET vs POST Handling, Session Management, Cookies in Servlets, RequestDispatcher, Servlet Filters, Servlet Listeners, Forms and File Uploads, JSP Integration, and Deployment Best Practices.

### JDBC

Introduction to JDBC, JDBC Architecture and Drivers, Database Connections, Statement vs PreparedStatement, CRUD Operations, ResultSet Handling, Transactions, Batch Processing, Connection Pooling, CallableStatement, JDBC Exception Handling, and the DAO Pattern.

### Microservices

Introduction to Microservices, Monolith vs Microservices, Spring Boot Basics, REST Controllers, Dependency Injection, Service Communication, API Gateway, Service Discovery, Circuit Breakers, Centralized Configuration, Docker Containers, and Monitoring and Logging.

### Build Tools

Introduction to Build Tools, Maven and `pom.xml`, Maven Dependency Management, Maven Lifecycle and Plugins, Gradle Basics, `build.gradle`, Maven vs Gradle, Multi-Module Projects, Dependency Scopes, Build Profiles, Continuous Integration, and Artifact Publishing.

### APIs

Introduction to REST, HTTP Methods and Status Codes, JSON with Jackson, RESTful Endpoint Design, Request Validation, API Exception Handling, API Versioning, JWT Authentication and Authorization, Rate Limiting, Pagination and Filtering, OpenAPI/Swagger, and Postman Testing.

## API Routes

### `POST /api/chat`

Sends chat messages to the Java tutor.

Request body:

```json
{
  "messages": [
    { "role": "user", "content": "Explain Java interfaces." }
  ]
}
```

Successful response:

```json
{
  "reply": "An interface defines a contract..."
}
```

### `POST /api/generate-quiz`

Generates ten validated multiple-choice questions for a lesson.

Request body:

```json
{
  "moduleTitle": "JDBC",
  "topicTitle": "Stored Procedures with CallableStatement"
}
```

Successful responses contain a `questions` array. Each question has four options, a zero-based `correctAnswer`, an explanation, and a difficulty value.

Groq rate limits return HTTP `429` with a retry delay:

```json
{
  "error": "Rate limit reached, please wait a moment.",
  "retryAfter": 15
}
```

The client keeps the loading state visible, waits for the supplied delay, and retries once. Other failed requests also receive one automatic retry before the error UI is shown.

## Project Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── chat/route.ts
│   │   └── generate-quiz/route.ts
│   ├── apis/
│   ├── build-tools/
│   ├── core-java/
│   ├── jdbc/
│   ├── microservices/
│   ├── servlets/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── chat/
│   ├── layout/
│   ├── tutorial/
│   └── ui/
├── content/
│   ├── apis/
│   ├── build-tools/
│   ├── core-java/
│   ├── jdbc/
│   ├── microservices/
│   └── servlets/
├── hooks/
└── lib/
```

Important files:

- `src/lib/constants.ts`: module and topic metadata
- `src/lib/mdx.ts`: lesson loading and MDX processing
- `src/lib/types.ts`: shared TypeScript types
- `src/components/tutorial/AIQuiz.tsx`: quiz loading, retry, scoring, and display
- `src/components/tutorial/Quiz.tsx`: quiz interaction and answer feedback
- `src/app/api/chat/route.ts`: Groq chat endpoint
- `src/app/api/generate-quiz/route.ts`: validated Groq quiz endpoint

## Adding or Editing Lessons

1. Add or update a topic in the relevant module in `src/lib/constants.ts`.
2. Create the matching file in `src/content/<module-slug>/`.
3. Use a two-digit order prefix, for example `04-request-validation.mdx`.
4. Use the exact topic slug after the prefix.
5. Start lesson content with an H2 heading; the page supplies the title automatically.
6. Keep lesson examples and explanations focused on the topic.

For a new topic with order `4` and slug `request-validation`, the expected file is:

```text
src/content/apis/04-request-validation.mdx
```

## Development Notes

- AI features require `GROQ_API_KEY`; lessons and navigation do not.
- Quiz scores are stored locally under a module/topic-specific browser storage key.
- The API validates the quiz shape before returning questions to the client.
- The Groq route logs malformed-response diagnostics server-side without returning raw model output to users.
- Keep secrets in `.env.local` and out of source control.

## Contributing

1. Create a feature branch.
2. Make focused changes.
3. Run `npm run build` and `npm run lint` when applicable.
4. Verify lesson slugs and filenames match.
5. Open a pull request with a concise description and testing notes.

## License

No license file is currently included in the repository. Add an explicit license before distributing the project publicly.
