import { Module } from './types'

export const MODULES: Module[] = [
  {
    id: 'core-java',
    title: 'Core Java',
    slug: 'core-java',
    description: 'Master Java fundamentals, OOP concepts, collections, and exception handling',
    icon: 'Code2',
    topics: [
      { id: '1', slug: 'introduction-to-java', title: 'Introduction to Java', description: 'What is Java and why use it', order: 1 },
      { id: '2', slug: 'jvm', title: 'Java Virtual Machine (JVM)', description: 'How Java code runs', order: 2 },
      { id: '3', slug: 'variables-and-data-types', title: 'Variables and Data Types', description: 'Primitive and reference types', order: 3 },
      { id: '4', slug: 'control-flow-statements', title: 'Control Flow Statements', description: 'if/else, loops, switch', order: 4 },
      { id: '5', slug: 'classes-and-objects', title: 'Classes and Objects', description: 'Building blocks of Java', order: 5 },
      { id: '6', slug: 'object-oriented-programming', title: 'Object-Oriented Programming', description: 'Inheritance, polymorphism, abstraction', order: 6 },
      { id: '7', slug: 'types-of-class', title: 'Types of Class', description: 'Abstract, final, nested classes', order: 7 },
      { id: '8', slug: 'access-modifiers', title: 'Access Modifiers', description: 'public, private, protected', order: 8 },
      { id: '9', slug: 'exception-handling', title: 'Exception Handling', description: 'try/catch/finally', order: 9 },
      { id: '10', slug: 'multithreading', title: 'Multithreading', description: 'Running code concurrently', order: 10 },
      { id: '11', slug: 'synchronization', title: 'Synchronization', description: 'Thread safety', order: 11 },
      { id: '12', slug: 'collections-framework', title: 'Collections Framework', description: 'List, Set, Map, and more', order: 12 },
    ],
  },
  {
    id: 'servlets',
    title: 'Servlets',
    slug: 'servlets',
    description: 'Learn server-side Java programming with Servlets',
    icon: 'Server',
    topics: [
      { id: '1', slug: 'introduction-to-servlets', title: 'Introduction to Servlets', description: 'What servlets are', order: 1 },
      { id: '2', slug: 'servlet-lifecycle', title: 'Servlet Lifecycle', description: 'init, service, destroy', order: 2 },
      { id: '3', slug: 'request-response', title: 'Request & Response', description: 'HttpServletRequest/Response', order: 3 },
    ],
  },
  {
    id: 'jdbc',
    title: 'JDBC',
    slug: 'jdbc',
    description: 'Connect and interact with databases using JDBC',
    icon: 'Database',
    topics: [
      { id: '1', slug: 'introduction-to-jdbc', title: 'Introduction to JDBC', description: 'What JDBC is', order: 1 },
      { id: '2', slug: 'connecting-to-database', title: 'Connecting to a Database', description: 'DriverManager & Connection', order: 2 },
      { id: '3', slug: 'crud-operations', title: 'CRUD Operations', description: 'Insert, read, update, delete', order: 3 },
    ],
  },
  {
    id: 'microservices',
    title: 'Microservices',
    slug: 'microservices',
    description: 'Build scalable, cloud-native microservices with Java',
    icon: 'Layers',
    topics: [
      { id: '1', slug: 'introduction-to-microservices', title: 'Introduction to Microservices', description: 'Monolith vs microservices', order: 1 },
      { id: '2', slug: 'spring-boot-basics', title: 'Spring Boot Basics', description: 'Bootstrapping a service', order: 2 },
      { id: '3', slug: 'rest-controllers', title: 'REST Controllers', description: 'Building endpoints', order: 3 },
      { id: '4', slug: 'service-communication', title: 'Service-to-Service Communication', description: 'REST clients & messaging', order: 4 },
    ],
  },
  {
    id: 'build-tools',
    title: 'Build Tools',
    slug: 'build-tools',
    description: 'Build RESTful APIs and web services',
    icon: 'Package',
    topics: [
      { id: '1', slug: 'introduction-to-build-tools', title: 'Introduction to Build Tools', description: 'Why we need them', order: 1 },
      { id: '2', slug: 'maven-basics', title: 'Maven Basics', description: 'pom.xml & dependencies', order: 2 },
      { id: '3', slug: 'gradle-basics', title: 'Gradle Basics', description: 'build.gradle fundamentals', order: 3 },
    ],
  },
  {
    id: 'apis',
    title: 'APIs',
    slug: 'apis',
    description: 'Build RESTful APIs and web services with Spring Boot, JSON, and OpenAPI',
    icon: 'Braces',
    topics: [
      { id: '1', slug: 'introduction-to-rest', title: 'Introduction to REST', description: 'REST principles', order: 1 },
      { id: '2', slug: 'json-serialization', title: 'JSON Serialization', description: 'Jackson & data binding', order: 2 },
      { id: '3', slug: 'openapi-documentation', title: 'OpenAPI Documentation', description: 'Swagger/OpenAPI specs', order: 3 },
    ],
  },
]

export const SITE_NAME = 'Java Academy'
export const SITE_DESCRIPTION = 'Master Java Development — from Core Java to enterprise applications'