'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  Code2,
  Server,
  Database,
  Layers,
  Package,
  Braces,
  CheckCircle2,
  Clock,
  Calculator,
  Globe,
} from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import MobileNav from '@/components/layout/MobileNav'
import Footer from '@/components/layout/Footer'
import TopicCard from '@/components/tutorial/TopicCard'
import { MODULES } from '@/lib/constants'

const ICONS: Record<string, React.ReactNode> = {
  Code2: <Code2 className="h-6 w-6" />,
  Server: <Server className="h-6 w-6" />,
  Database: <Database className="h-6 w-6" />,
  Layers: <Layers className="h-6 w-6" />,
  Package: <Package className="h-6 w-6" />,
  Braces: <Braces className="h-6 w-6" />,
}

const FEATURED_TUTORIALS = [
  {
    title: 'Build Your First Java Program',
    subtitle: '"Hello World" Explained',
    description:
      'Start your Java journey by creating your very first program. Learn the basics of Java syntax and structure.',
    level: 'Beginner' as const,
    duration: '5 min',
    href: 'https://www.w3schools.com/Java/java_getstarted.asp',
    icon: <Code2 className="h-7 w-7" />,
  },
  {
    title: 'Make a Calculator App in Java',
    subtitle: 'Step-by-Step Guide',
    description:
      'Build a functional calculator application using core Java concepts including operators and control flow.',
    level: 'Beginner' as const,
    duration: '15 min',
    href: 'https://www.geeksforgeeks.org/java/basic-calculator-program-using-java/',
    icon: <Calculator className="h-7 w-7" />,
  },
  {
    title: 'Your First Web App',
    subtitle: 'With Servlets',
    description:
      'Create dynamic web applications using Servlets. Perfect introduction to Java web development.',
    level: 'Intermediate' as const,
    duration: '25 min',
    href: 'https://www.baeldung.com/intro-to-servlets',
    icon: <Globe className="h-7 w-7" />,
  },
  {
    title: 'Connect Java to a Database',
    subtitle: 'In 10 Minutes',
    description:
      'Master database connectivity with JDBC. Learn to read, write, and manage data in real databases.',
    level: 'Intermediate' as const,
    duration: '10 min',
    href: 'https://docs.oracle.com/javase/tutorial/jdbc/basics/connecting.html',
    icon: <Database className="h-7 w-7" />,
  },
]

const TOPIC_GROUPS = [
  {
    title: 'Core Java Fundamentals',
    description: 'Start with syntax, variables, classes, objects, control flow, and JVM architecture.',
    links: [
      { label: 'Introduction to Java', href: '/core-java/introduction-to-java' },
      { label: 'Variables and Data Types', href: '/core-java/variables-and-data-types' },
      { label: 'Control Flow Statements', href: '/core-java/control-flow-statements' },
      { label: 'JVM Architecture', href: '/core-java/jvm' },
    ],
  },
  {
    title: 'Object-Oriented Java',
    description: 'Build strong OOP knowledge using classes, inheritance, encapsulation, and polymorphism.',
    links: [
      { label: 'Classes and Objects', href: '/core-java/classes-and-objects' },
      { label: 'Object-Oriented Programming', href: '/core-java/object-oriented-programming' },
      { label: 'Access Modifiers', href: '/core-java/access-modifiers' },
      { label: 'Types of Class', href: '/core-java/types-of-class' },
    ],
  },
  {
    title: 'Java Collections and Concurrency',
    description:
      'Learn collections, exception handling, multithreading, and synchronization to write reliable Java programs.',
    links: [
      { label: 'Exception Handling', href: '/core-java/exception-handling' },
      { label: 'Multithreading', href: '/core-java/multithreading' },
      { label: 'Synchronization', href: '/core-java/synchronization' },
      { label: 'Collections Framework', href: '/core-java/collections-framework' },
    ],
  },
  {
    title: 'Build Tools and Microservices',
    description:
      'Move from fundamentals to real project workflows with Maven, Gradle, Spring Boot, and microservices.',
    links: [
      { label: 'Build Tools Introduction', href: '/build-tools/introduction-to-build-tools' },
      { label: 'Maven Basics', href: '/build-tools/maven-basics' },
      { label: 'Gradle Basics', href: '/build-tools/gradle-basics' },
      { label: 'Spring Boot Basics', href: '/microservices/spring-boot-basics' },
    ],
  },
  {
    title: 'Servlets and Java Web Development',
    description: 'Learn servlet architecture, request/response lifecycle, and session handling for Java web apps.',
    links: [
      { label: 'Introduction to Servlets', href: '/servlets/introduction-to-servlets' },
      { label: 'Servlet Lifecycle', href: '/servlets/servlet-lifecycle' },
      { label: 'Request & Response', href: '/servlets/request-response' },
    ],
  },
  {
    title: 'JDBC and Database Integration',
    description: 'Connect Java applications with databases using JDBC drivers, statements, and CRUD operations.',
    links: [
      { label: 'Introduction to JDBC', href: '/jdbc/introduction-to-jdbc' },
      { label: 'Connecting to a Database', href: '/jdbc/connecting-to-database' },
      { label: 'CRUD Operations', href: '/jdbc/crud-operations' },
    ],
  },
]

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <Navbar onMobileMenuToggle={() => setMobileOpen(true)} />
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-red-50 to-white px-4 py-20 text-center dark:from-gray-900 dark:to-gray-950">
        <h1 className="mx-auto max-w-3xl text-5xl font-extrabold leading-tight md:text-6xl">
          Learn <span className="text-red-600">Java</span> from Scratch
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
          A comprehensive guide for beginners covering everything from Core Java to building
          enterprise applications — with real code you can run in your browser.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/core-java/introduction-to-java"
            className="flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
          >
            Start Learning <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Module cards */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((mod) => (
            <TopicCard
              key={mod.id}
              title={mod.title}
              description={mod.description}
              href={`/${mod.slug}/${mod.topics[0]?.slug}`}
              icon={ICONS[mod.icon]}
            />
          ))}
        </div>
      </section>

      {/* Featured Tutorials */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-sm font-semibold text-red-600 dark:bg-red-900/20">
            ✨ POPULAR TUTORIALS
          </span>
          <h2 className="mt-4 text-4xl font-extrabold">
            Featured <span className="text-red-600">Tutorials</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-600 dark:text-gray-400">
            Start with these hands-on tutorials and build real Java applications from scratch
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {FEATURED_TUTORIALS.map((tut) => (
            <Link
              key={tut.href}
              href={tut.href}
              className="group rounded-xl border-2 border-gray-200 p-8 transition-colors hover:border-red-400 dark:border-gray-800"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
                  {tut.icon}
                </div>
                <div>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      tut.level === 'Beginner'
                        ? 'bg-red-100 text-red-600 dark:bg-red-900/30'
                        : 'bg-orange-100 text-orange-600 dark:bg-orange-900/30'
                    }`}
                  >
                    {tut.level}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold">{tut.title}</h3>
                  <p className="mt-1 text-sm font-medium text-red-600">{tut.subtitle}</p>
                </div>
              </div>

              <p className="mt-4 text-gray-600 dark:text-gray-400">{tut.description}</p>

              <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-800">
                <span className="flex items-center gap-1.5 text-sm text-gray-500">
                  <Clock className="h-4 w-4" /> {tut.duration}
                </span>
                <span className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white group-hover:bg-red-700">
                  Start Tutorial <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SEO / description section */}
      <section className="border-t border-gray-200 bg-gray-50 px-4 py-16 dark:border-gray-800 dark:bg-gray-900/40">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-red-600">
            Learn Java Online with a Free Java Programming Course
          </h2>
          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
            Looking for a complete Java tutorial? This free Java programming course is designed
            for beginners and covers Core Java basics, object-oriented programming, collections,
            build tools, Spring Boot, and microservices with practical, hands-on lessons.
            Every topic includes runnable code examples, quizzes to test your understanding, and
            internal linking between related lessons — including Servlets, JDBC, and Build Tools —
            so you always know what to learn next.
          </p>
        </div>
      </section>

      {/* Why beginners should learn Java */}
      <section className="border-t border-gray-200 px-4 py-16 dark:border-gray-800">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-red-600">
            Why Beginners Should Learn Java Online
          </h2>
          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
            Java remains one of the most widely used programming languages for enterprise
            applications, backend systems, Android development, and cloud platforms. The
            language has a mature ecosystem, clear syntax, and excellent documentation. For
            beginners, Java helps build discipline in programming fundamentals such as
            object-oriented thinking, type safety, debugging, and code organization. Learning
            Java online is also flexible: you can study at your own pace, revisit difficult
            concepts, and combine theory with practice projects. A structured beginner path
            gives better long-term results than isolated short lessons because each topic
            depends on previous concepts.
          </p>
          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
            To become job-ready, you should not stop at syntax. You need to understand how
            Java code runs in the JVM, how packages and classes are organized, how exceptions
            are handled in production code, and how tools like Maven or Gradle automate
            builds. You also need Servlet and JDBC knowledge to build web endpoints and
            connect Java applications to real databases. After that, modern Java learning
            continues with Spring Boot APIs, service communication, and deployment basics.
            This is exactly why a complete learning path matters: it prevents knowledge gaps
            and helps you connect fundamentals to real software work.
          </p>
        </div>
      </section>

      {/* Course roadmap */}
      <section className="border-t border-gray-200 bg-gray-50 px-4 py-16 dark:border-gray-800 dark:bg-gray-900/40">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-red-600">
            Free Java Programming Course Roadmap
          </h2>
          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
            Stage 1 is Core Java fundamentals: variables, data types, operators, control
            flow, methods, classes, and objects. Stage 2 expands into object-oriented
            programming with inheritance, abstraction, encapsulation, and polymorphism.
            Stage 3 focuses on practical topics that every developer needs: exception
            handling, collections, multithreading, and JDBC basics for database access.
            Stage 4 introduces Servlets for Java web development and request-response
            handling. Stage 5 introduces build tools such as Maven and Gradle so you can
            manage dependencies and run project builds efficiently. Stage 6 introduces
            Spring Boot and microservices communication patterns for real-world backend
            development.
          </p>
          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
            Follow each stage in order and spend most of your time writing code. After
            every lesson, implement one small exercise and one mini project. For example,
            after control flow, build a command-line quiz app. After collections, build a
            student record manager. After JDBC, build a database-backed student management
            app. After Servlets, create a small Java web module with forms and session
            tracking. After Spring Boot basics, create a CRUD REST API. This practice model
            helps convert passive reading into active skill building and dramatically
            improves interview readiness.
          </p>
        </div>
      </section>

      {/* Grouped topic quick-links */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <h2 className="mb-8 text-center text-3xl font-bold">Explore by Topic</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {TOPIC_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-gray-200 p-6 dark:border-gray-800"
            >
              <h3 className="text-xl font-bold">{group.title}</h3>
              <p className="mt-2 text-sm text-gray-500">{group.description}</p>
              <ul className="mt-4 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="font-medium text-red-600 hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-20 text-center">
        <h2 className="text-3xl font-bold">Ready to start your Java journey?</h2>
        <p className="mt-3 text-gray-600 dark:text-gray-400">
          Jump into Lesson 1 and work your way through Core Java, Servlets, JDBC, and beyond.
        </p>
        <Link
          href="/core-java/introduction-to-java"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
        >
          Start Learning <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <Footer />
    </>
  )
}