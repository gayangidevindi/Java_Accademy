# Code Citations

## License: unknown
https://github.com/ggupta78/bmu-java-2025/blob/22ffbdde1983c82a40b33f59c93e90a9d9d93b1c/samples/multithreading/SynchronizedMethodDemo.java

```
=== FILE: src/content/core-java/07-types-of-class.mdx ===
## Understanding Different Types of Classes

Java provides several class types beyond regular classes, each designed for specific purposes. **Static classes**, **abstract classes**, **inner classes**, **anonymous classes**, and **records** (Java 16+) solve different problems in different contexts. Knowing when and how to use each type makes your code more organized and expressive. Most code uses regular classes, but understanding these variations helps you write more elegant, efficient solutions.

## Static Nested Classes: Classes Within Classes

A **static nested class** is defined inside another class but behaves like a regular class with an important difference: it can be accessed without creating an instance of the outer class. Use static nested classes to logically group related classes and improve code organization. Static nested classes can access only static members of the outer class, not instance variables.

```java
public class OuterClass {
    private static String outerStaticMessage = "Shared message";
    private String outerInstanceMessage = "Instance-specific";
    
    // Static nested class
    public static class StaticNestedClass {
        public void display() {
            System.out.println("Static nested class");
            System.out.println(outerStaticMessage);
            // System.out.println(outerInstanceMessage);  // ERROR: can't access instance members
        }
    }
    
    public static void main(String[] args) {
        // Create static nested class without outer instance
        OuterClass.StaticNestedClass nested = new OuterClass.StaticNestedClass();
        nested.display();
    }
}
```

## Inner Classes: Nested with Access to Outer Scope

An **inner class** (non-static nested class) has full access to the outer class's members, including private ones. Inner classes are tightly coupled to an outer class instance — you must create an outer instance first. Use inner classes when the class is tightly related to the outer class and needs access to its private data.

```java
public class OuterClass {
    private String outerMessage = "Hello from outer";
    
    public class InnerClass {
        private String innerMessage = "Hello from inner";
        
        public void display() {
            System.out.println(innerMessage);
            System.out.println(outerMessage);  // Can access outer's private members
        }
    }
    
    public static void main(String[] args) {
        // Must create outer instance first
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        inner.display();
    }
}
```

## Anonymous Classes: Quick Implementations on the Fly

An **anonymous class** is a class without a name, defined and instantiated in a single expression. Use anonymous classes for simple, one-off implementations, especially when implementing interfaces or extending classes with minimal customization. They're common in event listeners, callbacks, and testing.

```java
public interface Greeting {
    void greet(String name);
}

public class AnonymousClassExample {
    public static void main(String[] args) {
        // Anonymous class implementing interface
        Greeting formalGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Good day, " + name);
            }
        };
        
        formalGreeting.greet("Alice");  // Good day, Alice
        
        // Another anonymous class with different behavior
        Greeting casualGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Hey " + name + "!");
            }
        };
        
        casualGreeting.greet("Bob");  // Hey Bob!
    }
}
```

## Records: Immutable Data Carriers (Java 16+)

**Records** are a concise way to create immutable classes that primarily carry data. A record automatically generates constructor, getters, `equals()`, `hashCode()`, and `toString()` methods. Use records for simple data holders like DTOs (Data Transfer Objects), configuration objects, or return types. Records are final and cannot be extended.

```java
// Record: compact syntax for immutable data class
public record Person(String name, int age) {
    // Automatically generates:
    // - constructor: Person(String name, int age)
    // - getters: name() and age()
    // - equals(), hashCode(), toString()
}

public class RecordExample {
    public static void main(String[] args) {
        Person person = new Person("Charlie", 28);
        
        System.out.println(person.name());   // Charlie
        System.out.println(person.age());    // 28
        System.out.println(person);          // Person[name=Charlie, age=28]
        
        Person person2 = new Person("Charlie", 28);
        System.out.println(person.equals(person2));  // true (auto-generated equals)
    }
}
```

## Enum Classes: Representing Fixed Sets of Constants

An **enum** (enumeration) is a special class representing a fixed set of constants. Enums are type-safe — the compiler catches invalid values. Use enums for fixed sets of related values like status codes, directions, colors, or days of the week. Enums can have attributes and methods.

```java
public enum Color {
    RED("FF0000"),
    GREEN("00FF00"),
    BLUE("0000FF"),
    YELLOW("FFFF00");
    
    private final String hexCode;
    
    // Constructor
    Color(String hexCode) {
        this.hexCode = hexCode;
    }
    
    public String getHexCode() {
        return hexCode;
    }
}

public class EnumExample {
    public static void main(String[] args) {
        Color selectedColor = Color.RED;
        System.out.println("Color: " + selectedColor);
        System.out.println("Hex code: " + selectedColor.getHexCode());
        
        // Iterate all values
        for (Color color : Color.values()) {
            System.out.println(color + " -> " + color.getHexCode());
        }
        
        // Type-safe: Color color = Color.PURPLE;  // ERROR: PURPLE doesn't exist
    }
}
```

| Class Type | Definition | Access | Use Case | Example |
|-----------|-----------|--------|----------|---------|
| **Regular Class** | Top-level, standalone | Via instance | General purpose | `class Dog { }` |
| **Static Nested** | Inside another class, static | Without outer instance | Logical grouping | `OuterClass.NestedClass nested = new OuterClass.NestedClass()` |
| **Inner Class** | Inside another class, non-static | Requires outer instance | Tight coupling needed | `Outer o = new Outer(); Outer.Inner i = o.new Inner()` |
| **Anonymous Class** | Unnamed, one-off | Inline instantiation | Listeners, callbacks | `new Interface() { @Override ... }` |
| **Record** | Immutable data carrier | Via auto-generated accessors | DTOs, data holders | `record Point(int x, int y)` |
| **Enum** | Fixed set of constants | Static constants | Status, fixed options | `enum Status { ACTIVE, INACTIVE }` |

> **Common Mistake:** Using inner classes when static nested classes would work. Inner classes create unnecessary dependencies on outer class instances and can cause memory leaks if the outer instance is long-lived. If your nested class doesn't need outer instance access, make it `static`. This decouples the classes and improves garbage collection.

## Best Practices for Different Class Types

- **Prefer regular classes** for most code; they're straightforward and flexible
- **Use static nested classes** to organize related classes without creating instance dependencies
- **Use inner classes only when necessary** — they increase coupling and memory usage
- **Replace anonymous classes with lambdas** (Java 8+) for simpler, cleaner code
- **Use records for data holders**: they're type-safe and reduce boilerplate
- **Use enums for fixed sets of values**: they're safer than string/int constants
- **Avoid nested classes getting too deep**: 2-3 levels is usually the limit for readability

## Real-World Example: Game Development with Mixed Class Types

A game engine uses an **outer class** `Game` managing the game state, an **inner class** `Player` tightly coupled to game logic with direct access to game variables, an **enum** `Direction` for movement (UP, DOWN, LEFT, RIGHT), and **records** `Position(int x, int y)` and `GameEvent(String type, long timestamp)` for immutable data. Anonymous classes handle button click listeners in the UI. A **static nested class** `GameConfig` holds configuration constants like difficulty levels. By choosing the right class type for each responsibility, the codebase is organized, type-safe, and maintainable.

=== END FILE ===

=== FILE: src/content/core-java/08-access-modifiers.mdx ===
## Controlling Access with Modifiers

**Access modifiers** control where code can access a class, method, or field from. Java provides four levels: `public` (accessible everywhere), `protected` (accessible in same package and subclasses), **package-private** (accessible only in same package, the default), and `private` (accessible only in the same class). Proper use of access modifiers is fundamental to encapsulation and prevents other code from misusing your classes.

## Public: Accessible from Anywhere

The **`public`** modifier means any code anywhere can access the class, method, or field. Use `public` for your main API — the interfaces others depend on. A `public` class must be in its own file with the same name. Every `public` class, method, and field is part of your code's contract; changing them later breaks other code relying on them.

```java
// File: Calculator.java
public class Calculator {
    // Public method: anyone can call this
    public int add(int a, int b) {
        return a + b;
    }
    
    public int multiply(int a, int b) {
        return a * b;
    }
}

// File: MyApp.java
public class MyApp {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        int result = calc.add(5, 3);
        System.out.println(result);  // 8 - works fine
    }
}
```

## Private: Hidden from Outside Access

The **`private`** modifier is the most restrictive — only the class itself can access it. Use `private` for implementation details you don't want others using directly. Private methods and fields give you freedom to change internal logic without breaking other code. This is the core of encapsulation.

```java
public class BankAccount {
    private double balance;  // Private: others can't access directly
    private String accountNumber;
    
    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }
    
    // Private method: internal helper, not part of public API
    private void validateAmount(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
    }
    
    // Public method: controlled access to balance
    public double getBalance() {
        return balance;
    }
    
    public void deposit(double amount) {
        validateAmount(amount);  // Call private helper
        balance += amount;
    }
    
    public void withdraw(double amount) {
        validateAmount(amount);
        if (amount > balance) {
            throw new IllegalArgumentException("Insufficient funds");
        }
        balance -= amount;
    }
}
```

## Protected: For Subclasses and Same Package

The **`protected`** modifier allows access from the same package and from any subclass, even if the subclass is in a different package. Use `protected` for methods and fields meant for subclasses to override or use. It's less restrictive than private but more controlled than public.

```java
public class Animal {
    protected String name;  // Protected: subclasses can access
    protected int age;
    
    protected void makeSound() {  // Protected: subclasses can override
        System.out.println(name + " makes a sound");
    }
}

public class Dog extends Animal {
    public Dog(String name, int age) {
        this.name = name;  // Can access protected from parent
        this.age = age;
    }
    
    @Override
    protected void makeSound() {  // Override protected method
        System.out.println(name + " barks");
    }
}
```

## Package-Private: Default Access Within a Package

When you don't specify any modifier (the default), a class or member is **package-private** — accessible only within its package. This is useful for internal classes you don't want exposed publicly. Use package-private for implementation details within a package.

```java
// File: com/example/database/Database.java
package com.example.database;

// No modifier = package-private, can't be used outside this package
class DatabaseConnection {  // package-private class
    void connect() {
        System.out.println("Connecting to database");
    }
}

// File: com/example/database/UserRepository.java
package com.example.database;

public class UserRepository {  // public class
    private DatabaseConnection connection;  // package-private class
    
    void getUser(int id) {  // package-private method
        connection.connect();  // Can access within package
    }
}

// File: com/example/Main.java
package com.example;

public class Main {
    public static void main(String[] args) {
        // UserRepository repo = new UserRepository();  // OK: public class
        // DatabaseConnection conn = new DatabaseConnection();  // ERROR: not accessible
    }
}
```

| Modifier | Same Class | Same Package | Subclass (Different Package) | Outside Package |
|----------|-----------|--------------|------|----------|
| `private` | ✓ | ✗ | ✗ | ✗ |
| (package-private) | ✓ | ✓ | ✗ | ✗ |
| `protected` | ✓ | ✓ | ✓ | ✗ |
| `public` | ✓ | ✓ | ✓ | ✓ |

## Access Modifier Rules and Restrictions

Every class member must have an access level. For **classes**, you can use only `public` or package-private (default). For **methods and fields**, you can use all four. Nested classes can use all four. A public class's public methods cannot return or accept private inner classes as parameters — that would violate access rules. Plan your API carefully: exposing something as public is hard to take back.

```java
public class APIDesign {
    // Good: private implementation class
    private static class InternalProcessor {
        void process() { }
    }
    
    // Good: public interface/method is the contract
    public void doWork() {
        InternalProcessor processor = new InternalProcessor();
        processor.process();
    }
}

// Client code sees only the public method, not the internal implementation
class ClientCode {
    public static void main(String[] args) {
        APIDesign api = new APIDesign();
        api.doWork();  // Only this is accessible
    }
}
```

> **Common Mistake:** Making everything public for convenience. It seems easier now ("they might need it"), but pollutes your API and locks you into backward compatibility. Future changes risk breaking client code. Be conservative: start `private`, expose as `protected` or `public` only when needed. You can always loosen restrictions later, but tightening them breaks existing code.

## Best Practices for Access Modifiers

- **Make fields `private` by default**: expose through getters/setters only if needed
- **Make methods `public` only if they're part of your intended API**
- **Use `protected` for methods subclasses should override**: not for random access
- **Prefer package-private for internal implementation classes**: keeps public API small
- **A public class should have few public members**: reduces coupling and surface area
- **Follow the principle of least privilege**: give minimum access needed
- **Document why access levels were chosen**: helps maintainers understand intent

## Real-World Example: E-Commerce Library

A payment processing library has a `public` `PaymentProcessor` class with a `public` `processPayment()` method as its API. Internally, it uses package-private `PaymentValidator`, `EncryptionHandler`, and `DatabaseConnector` classes hidden from users. Fields like `apiKey` and `database` are `private` with no getters — completely hidden. Protected methods in a `public` abstract class `PaymentGateway` allow payment providers (customers' subclasses) to implement their own gateways. By carefully controlling visibility, the library's authors can refactor internals, fix bugs, and optimize without breaking client code that depends only on the public API.

=== END FILE ===

=== FILE: src/content/core-java/09-exception-handling.mdx ===
## Understanding Exceptions and Error Handling

An **exception** is an event that disrupts normal program flow — like trying to divide by zero, accessing a null object, or opening a missing file. **Exception handling** lets you detect these problems and respond gracefully instead of crashing. Java's exception system separates error handling code from business logic, making programs more robust and readable. Proper exception handling is essential for production code.

## Try-Catch-Finally: The Basics

Use a **`try` block** to wrap code that might throw an exception. A **`catch` block** handles the exception if one occurs. A **`finally` block** (optional) runs whether an exception occurred or not — use it for cleanup. This structure lets you separate risky code from error handling.

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ExceptionHandling {
    public static void main(String[] args) {
        try {
            // Risky code that might throw an exception
            File file = new File("nonexistent.txt");
            Scanner scanner = new Scanner(file);
            String line = scanner.nextLine();
            System.out.println(line);
            
        } catch (FileNotFoundException e) {
            // Handle this specific exception
            System.out.println("File not found: " + e.getMessage());
            
        } finally {
            // Runs regardless: cleanup code
            System.out.println("Attempt to read file completed");
        }
    }
}
```

## Checked vs Unchecked Exceptions

**Checked exceptions** (subclasses of `Exception`) must be caught or declared with `throws`; the compiler enforces this. Common checked exceptions: `IOException`, `SQLException`, `FileNotFoundException`. **Unchecked exceptions** (subclasses of `RuntimeException`) occur at runtime and don't require explicit handling. Common unchecked exceptions: `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException`.

```java
public class ExceptionTypes {
    // Method that throws a checked exception
    public void readFile(String filename) throws FileNotFoundException {
        File file = new File(filename);
        Scanner scanner = new Scanner(file);  // throws FileNotFoundException
    }
    
    // Caller must handle checked exception
    public void callReadFile() {
        try {
            readFile("data.txt");
        } catch (FileNotFoundException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
    
    // Unchecked exception example
    public int divide(int a, int b) {
        return a / b;  // throws ArithmeticException if b is 0
    }
    
    public static void main(String[] args) {
        ExceptionTypes handler = new ExceptionTypes();
        
        // Checked: must handle
        handler.callReadFile();
        
        // Unchecked: handling is optional (but recommended)
        try {
            int result = handler.divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}
```

## Multiple Catch Blocks and Exception Hierarchy

You can catch multiple exceptions in separate `catch` blocks. Java tries them in order, so place more specific exceptions before general ones. Java 7+ allows catching multiple exceptions in a single `catch` with the pipe operator `|`.

```java
public class MultiCatchExample {
    public void processUserInput(String[] data) {
        try {
            // Multiple risky operations
            String name = data[0];         // ArrayIndexOutOfBoundsException
            int age = Integer.parseInt(name);  // NumberFormatException
            System.out.println("Name: " + name + ", Age: " + age);
            
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Missing data: " + e.getMessage());
            
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format: " + e.getMessage());
            
        } catch (Exception e) {
            // General fallback: must be last
            System.out.println("Unexpected error: " + e.getMessage());
        }
    }
    
    // Java 7+: catch multiple exceptions at once
    public void processInput(String[] data) {
        try {
            String name = data[0];
            int age = Integer.parseInt(name);
            
        } catch (ArrayIndexOutOfBoundsException | NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

## Throwing Exceptions: Creating Your Own Errors

Use the **`throw` keyword** to explicitly throw an exception. This is useful when you detect invalid conditions and want to alert callers. You can throw built-in exceptions or create custom exceptions by extending `Exception` or `RuntimeException`.

```java
public class UserValidator {
    public void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Age must be between 0 and 150");
        }
        System.out.println("Age valid: " + age);
    }
    
    public void validateEmail(String email) throws InvalidEmailException {
        if (!email.contains("@")) {
            throw new InvalidEmailException("Email must contain @");
        }
        System.out.println("Email valid: " + email);
    }
}

// Custom exception
public class InvalidEmailException extends Exception {
    public InvalidEmailException(String message) {
        super(message);
    }
}

public class ValidationDemo {
    public static void main(String[] args) {
        UserValidator validator = new UserValidator();
        
        try {
            validator.validateAge(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
        
        try {
            validator.validateEmail("invalid-email");
        } catch (InvalidEmailException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}
```

## Try-With-Resources: Automatic Resource Management

The **try-with-resources** statement (Java 7+) automatically closes resources (files, connections, streams) even if an exception occurs. Any resource implementing `AutoCloseable` can be used. This eliminates the need for explicit `finally` blocks just for cleanup.

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class TryWithResourcesExample {
    public void readFile(String filename) {
        // try-with-resources: automatically closes BufferedReader
        try (BufferedReader reader = new BufferedReader(new FileReader(filename))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("Error reading file: " + e.getMessage());
        }
        // reader is automatically closed here
    }
    
    public static void main(String[] args) {
        TryWithResourcesExample app = new TryWithResourcesExample();
        app.readFile("data.txt");
    }
}
```

| Exception Type | Checked? | When it Occurs | Examples |
|---|---|---|---|
| **Checked** | Yes, must handle | Known, predictable problems | `IOException`, `SQLException`, `FileNotFoundException` |
| **Unchecked (Runtime)** | No, optional | Logic errors, unexpected conditions | `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException` |
| **Error** | No | Serious JVM problems | `OutOfMemoryError`, `StackOverflowError` |

> **Common Mistake:** Catching `Exception` too broadly. `catch (Exception e) { }` silently swallows all errors, making debugging impossible. Catch specific exceptions instead. If you need a general fallback, log it and re-throw: `catch (Exception e) { log.error(e); throw e; }`. Also, avoid empty catch blocks — always log or handle somehow.

## Best Practices for Exception Handling

- **Catch specific exceptions**, not generic `Exception`
- **Provide meaningful error messages**: help yourself and others debug
- **Use try-with-resources** for files, connections, streams (Java 7+)
- **Don't ignore exceptions**: always log or handle them
- **Use unchecked exceptions for programming errors** (conditions callers can't fix)
- **Use checked exceptions for recoverable conditions** (callers can retry)
- **Log at the point where you handle**, not at every level
- **Clean up in `finally` blocks or try-with-resources**, not in catch blocks

## Real-World Example: Database Operation Handler

A banking system wraps database operations in try-catch-finally: the `try` block executes a transaction, `catch` blocks handle `SQLException` (database down), `DataNotFoundException` (account not found), and log each differently. The `finally` block closes the database connection. When an error occurs, the system logs it with full context (account ID, operation type), notifies the user with a user-friendly message, and maintains data integrity. By properly handling exceptions, the bank's systems stay reliable and trustworthy even when things go wrong.

=== END FILE ===

=== FILE: src/content/core-java/10-multithreading.mdx ===
## Concurrency: Running Code in Parallel

**Multithreading** allows multiple tasks to run concurrently (seemingly at the same time) within a single program. A **thread** is a lightweight process. On multi-core processors, threads truly run in parallel; on single cores, the OS switches between threads rapidly. Multithreading is essential for responsive applications, server handling multiple clients, and performing time-consuming tasks without blocking the UI.

## Creating Threads: Two Approaches

**Method 1**: Extend the **`Thread` class** and override the `run()` method. **Method 2**: Implement the **`Runnable` interface** and pass it to a `Thread` constructor. The Runnable approach is preferred because Java doesn't support multiple inheritance — implementing Runnable leaves room for extending another class.

```java
// Method 1: Extend Thread
public class MyThread extends Thread {
    private String name;
    
    public MyThread(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);  // Pause for 1 second
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

// Method 2: Implement Runnable (preferred)
public class MyRunnable implements Runnable {
    private String name;
    
    public MyRunnable(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        // Method 1: Using Thread subclass
        MyThread thread1 = new MyThread("Thread-1");
        thread1.start();  // Call start(), not run()!
        
        // Method 2: Using Runnable
        Thread thread2 = new Thread(new MyRunnable("Thread-2"));
        thread2.start();
        
        // Both threads run concurrently
        System.out.println("Main thread continues");
    }
}
```

## Thread States and Lifecycle

Threads go through several states: **New** (created, not started), **Runnable** (running or waiting to run), **Blocked** (waiting for a resource), **Waiting** (waiting for another thread), and **Terminated** (finished). Understanding these states helps you debug concurrent issues and control thread behavior.

```java
public class ThreadLifecycle {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            System.out.println("Worker thread started");
            try {
                Thread.sleep(2000);  // Simulating work
            } catch (InterruptedException e) {
                System.out.println("Worker interrupted");
            }
            System.out.println("Worker thread finished");
        });
        
        System.out.println("State before start: " + worker.getState());  // NEW
        
        worker.start();
        System.out.println("State after start: " + worker.getState());   // RUNNABLE
        
        Thread.sleep(1000);
        System.out.println("State during sleep: " + worker.getState());  // TIMED_WAITING
        
        worker.join();  // Main thread waits for worker to finish
        System.out.println("State after finish: " + worker.getState());  // TERMINATED
    }
}
```

## Thread Synchronization: Managing Shared Data

When multiple threads access the same data, race conditions occur — unpredictable results from interleaved access. Use the **`synchronized` keyword** to ensure only one thread accesses a method or block at a time. This protects shared state but can impact performance.

```java
public class Counter {
    private int count = 0;
    
    // Synchronized method: only one thread at a time
    public synchronized void increment() {
        count++;
    }
    
    public synchronized int getCount() {
        return count;
    }
    
    // Alternative: synchronized block (more fine-grained)
    public void incrementWithBlock() {
        synchronized (this) {
            count++;
        }
    }
}

public class SynchronizationDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        
        // Create 10
```


## License: unknown
https://github.com/Giddy202/CodePathAcademy/blob/d5743461342c7d034487136c29d77b8a995bfd87/CodePathAcademy/kidzcode/public/java-5-topic-3.md

```
=== FILE: src/content/core-java/07-types-of-class.mdx ===
## Understanding Different Types of Classes

Java provides several class types beyond regular classes, each designed for specific purposes. **Static classes**, **abstract classes**, **inner classes**, **anonymous classes**, and **records** (Java 16+) solve different problems in different contexts. Knowing when and how to use each type makes your code more organized and expressive. Most code uses regular classes, but understanding these variations helps you write more elegant, efficient solutions.

## Static Nested Classes: Classes Within Classes

A **static nested class** is defined inside another class but behaves like a regular class with an important difference: it can be accessed without creating an instance of the outer class. Use static nested classes to logically group related classes and improve code organization. Static nested classes can access only static members of the outer class, not instance variables.

```java
public class OuterClass {
    private static String outerStaticMessage = "Shared message";
    private String outerInstanceMessage = "Instance-specific";
    
    // Static nested class
    public static class StaticNestedClass {
        public void display() {
            System.out.println("Static nested class");
            System.out.println(outerStaticMessage);
            // System.out.println(outerInstanceMessage);  // ERROR: can't access instance members
        }
    }
    
    public static void main(String[] args) {
        // Create static nested class without outer instance
        OuterClass.StaticNestedClass nested = new OuterClass.StaticNestedClass();
        nested.display();
    }
}
```

## Inner Classes: Nested with Access to Outer Scope

An **inner class** (non-static nested class) has full access to the outer class's members, including private ones. Inner classes are tightly coupled to an outer class instance — you must create an outer instance first. Use inner classes when the class is tightly related to the outer class and needs access to its private data.

```java
public class OuterClass {
    private String outerMessage = "Hello from outer";
    
    public class InnerClass {
        private String innerMessage = "Hello from inner";
        
        public void display() {
            System.out.println(innerMessage);
            System.out.println(outerMessage);  // Can access outer's private members
        }
    }
    
    public static void main(String[] args) {
        // Must create outer instance first
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        inner.display();
    }
}
```

## Anonymous Classes: Quick Implementations on the Fly

An **anonymous class** is a class without a name, defined and instantiated in a single expression. Use anonymous classes for simple, one-off implementations, especially when implementing interfaces or extending classes with minimal customization. They're common in event listeners, callbacks, and testing.

```java
public interface Greeting {
    void greet(String name);
}

public class AnonymousClassExample {
    public static void main(String[] args) {
        // Anonymous class implementing interface
        Greeting formalGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Good day, " + name);
            }
        };
        
        formalGreeting.greet("Alice");  // Good day, Alice
        
        // Another anonymous class with different behavior
        Greeting casualGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Hey " + name + "!");
            }
        };
        
        casualGreeting.greet("Bob");  // Hey Bob!
    }
}
```

## Records: Immutable Data Carriers (Java 16+)

**Records** are a concise way to create immutable classes that primarily carry data. A record automatically generates constructor, getters, `equals()`, `hashCode()`, and `toString()` methods. Use records for simple data holders like DTOs (Data Transfer Objects), configuration objects, or return types. Records are final and cannot be extended.

```java
// Record: compact syntax for immutable data class
public record Person(String name, int age) {
    // Automatically generates:
    // - constructor: Person(String name, int age)
    // - getters: name() and age()
    // - equals(), hashCode(), toString()
}

public class RecordExample {
    public static void main(String[] args) {
        Person person = new Person("Charlie", 28);
        
        System.out.println(person.name());   // Charlie
        System.out.println(person.age());    // 28
        System.out.println(person);          // Person[name=Charlie, age=28]
        
        Person person2 = new Person("Charlie", 28);
        System.out.println(person.equals(person2));  // true (auto-generated equals)
    }
}
```

## Enum Classes: Representing Fixed Sets of Constants

An **enum** (enumeration) is a special class representing a fixed set of constants. Enums are type-safe — the compiler catches invalid values. Use enums for fixed sets of related values like status codes, directions, colors, or days of the week. Enums can have attributes and methods.

```java
public enum Color {
    RED("FF0000"),
    GREEN("00FF00"),
    BLUE("0000FF"),
    YELLOW("FFFF00");
    
    private final String hexCode;
    
    // Constructor
    Color(String hexCode) {
        this.hexCode = hexCode;
    }
    
    public String getHexCode() {
        return hexCode;
    }
}

public class EnumExample {
    public static void main(String[] args) {
        Color selectedColor = Color.RED;
        System.out.println("Color: " + selectedColor);
        System.out.println("Hex code: " + selectedColor.getHexCode());
        
        // Iterate all values
        for (Color color : Color.values()) {
            System.out.println(color + " -> " + color.getHexCode());
        }
        
        // Type-safe: Color color = Color.PURPLE;  // ERROR: PURPLE doesn't exist
    }
}
```

| Class Type | Definition | Access | Use Case | Example |
|-----------|-----------|--------|----------|---------|
| **Regular Class** | Top-level, standalone | Via instance | General purpose | `class Dog { }` |
| **Static Nested** | Inside another class, static | Without outer instance | Logical grouping | `OuterClass.NestedClass nested = new OuterClass.NestedClass()` |
| **Inner Class** | Inside another class, non-static | Requires outer instance | Tight coupling needed | `Outer o = new Outer(); Outer.Inner i = o.new Inner()` |
| **Anonymous Class** | Unnamed, one-off | Inline instantiation | Listeners, callbacks | `new Interface() { @Override ... }` |
| **Record** | Immutable data carrier | Via auto-generated accessors | DTOs, data holders | `record Point(int x, int y)` |
| **Enum** | Fixed set of constants | Static constants | Status, fixed options | `enum Status { ACTIVE, INACTIVE }` |

> **Common Mistake:** Using inner classes when static nested classes would work. Inner classes create unnecessary dependencies on outer class instances and can cause memory leaks if the outer instance is long-lived. If your nested class doesn't need outer instance access, make it `static`. This decouples the classes and improves garbage collection.

## Best Practices for Different Class Types

- **Prefer regular classes** for most code; they're straightforward and flexible
- **Use static nested classes** to organize related classes without creating instance dependencies
- **Use inner classes only when necessary** — they increase coupling and memory usage
- **Replace anonymous classes with lambdas** (Java 8+) for simpler, cleaner code
- **Use records for data holders**: they're type-safe and reduce boilerplate
- **Use enums for fixed sets of values**: they're safer than string/int constants
- **Avoid nested classes getting too deep**: 2-3 levels is usually the limit for readability

## Real-World Example: Game Development with Mixed Class Types

A game engine uses an **outer class** `Game` managing the game state, an **inner class** `Player` tightly coupled to game logic with direct access to game variables, an **enum** `Direction` for movement (UP, DOWN, LEFT, RIGHT), and **records** `Position(int x, int y)` and `GameEvent(String type, long timestamp)` for immutable data. Anonymous classes handle button click listeners in the UI. A **static nested class** `GameConfig` holds configuration constants like difficulty levels. By choosing the right class type for each responsibility, the codebase is organized, type-safe, and maintainable.

=== END FILE ===

=== FILE: src/content/core-java/08-access-modifiers.mdx ===
## Controlling Access with Modifiers

**Access modifiers** control where code can access a class, method, or field from. Java provides four levels: `public` (accessible everywhere), `protected` (accessible in same package and subclasses), **package-private** (accessible only in same package, the default), and `private` (accessible only in the same class). Proper use of access modifiers is fundamental to encapsulation and prevents other code from misusing your classes.

## Public: Accessible from Anywhere

The **`public`** modifier means any code anywhere can access the class, method, or field. Use `public` for your main API — the interfaces others depend on. A `public` class must be in its own file with the same name. Every `public` class, method, and field is part of your code's contract; changing them later breaks other code relying on them.

```java
// File: Calculator.java
public class Calculator {
    // Public method: anyone can call this
    public int add(int a, int b) {
        return a + b;
    }
    
    public int multiply(int a, int b) {
        return a * b;
    }
}

// File: MyApp.java
public class MyApp {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        int result = calc.add(5, 3);
        System.out.println(result);  // 8 - works fine
    }
}
```

## Private: Hidden from Outside Access

The **`private`** modifier is the most restrictive — only the class itself can access it. Use `private` for implementation details you don't want others using directly. Private methods and fields give you freedom to change internal logic without breaking other code. This is the core of encapsulation.

```java
public class BankAccount {
    private double balance;  // Private: others can't access directly
    private String accountNumber;
    
    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }
    
    // Private method: internal helper, not part of public API
    private void validateAmount(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
    }
    
    // Public method: controlled access to balance
    public double getBalance() {
        return balance;
    }
    
    public void deposit(double amount) {
        validateAmount(amount);  // Call private helper
        balance += amount;
    }
    
    public void withdraw(double amount) {
        validateAmount(amount);
        if (amount > balance) {
            throw new IllegalArgumentException("Insufficient funds");
        }
        balance -= amount;
    }
}
```

## Protected: For Subclasses and Same Package

The **`protected`** modifier allows access from the same package and from any subclass, even if the subclass is in a different package. Use `protected` for methods and fields meant for subclasses to override or use. It's less restrictive than private but more controlled than public.

```java
public class Animal {
    protected String name;  // Protected: subclasses can access
    protected int age;
    
    protected void makeSound() {  // Protected: subclasses can override
        System.out.println(name + " makes a sound");
    }
}

public class Dog extends Animal {
    public Dog(String name, int age) {
        this.name = name;  // Can access protected from parent
        this.age = age;
    }
    
    @Override
    protected void makeSound() {  // Override protected method
        System.out.println(name + " barks");
    }
}
```

## Package-Private: Default Access Within a Package

When you don't specify any modifier (the default), a class or member is **package-private** — accessible only within its package. This is useful for internal classes you don't want exposed publicly. Use package-private for implementation details within a package.

```java
// File: com/example/database/Database.java
package com.example.database;

// No modifier = package-private, can't be used outside this package
class DatabaseConnection {  // package-private class
    void connect() {
        System.out.println("Connecting to database");
    }
}

// File: com/example/database/UserRepository.java
package com.example.database;

public class UserRepository {  // public class
    private DatabaseConnection connection;  // package-private class
    
    void getUser(int id) {  // package-private method
        connection.connect();  // Can access within package
    }
}

// File: com/example/Main.java
package com.example;

public class Main {
    public static void main(String[] args) {
        // UserRepository repo = new UserRepository();  // OK: public class
        // DatabaseConnection conn = new DatabaseConnection();  // ERROR: not accessible
    }
}
```

| Modifier | Same Class | Same Package | Subclass (Different Package) | Outside Package |
|----------|-----------|--------------|------|----------|
| `private` | ✓ | ✗ | ✗ | ✗ |
| (package-private) | ✓ | ✓ | ✗ | ✗ |
| `protected` | ✓ | ✓ | ✓ | ✗ |
| `public` | ✓ | ✓ | ✓ | ✓ |

## Access Modifier Rules and Restrictions

Every class member must have an access level. For **classes**, you can use only `public` or package-private (default). For **methods and fields**, you can use all four. Nested classes can use all four. A public class's public methods cannot return or accept private inner classes as parameters — that would violate access rules. Plan your API carefully: exposing something as public is hard to take back.

```java
public class APIDesign {
    // Good: private implementation class
    private static class InternalProcessor {
        void process() { }
    }
    
    // Good: public interface/method is the contract
    public void doWork() {
        InternalProcessor processor = new InternalProcessor();
        processor.process();
    }
}

// Client code sees only the public method, not the internal implementation
class ClientCode {
    public static void main(String[] args) {
        APIDesign api = new APIDesign();
        api.doWork();  // Only this is accessible
    }
}
```

> **Common Mistake:** Making everything public for convenience. It seems easier now ("they might need it"), but pollutes your API and locks you into backward compatibility. Future changes risk breaking client code. Be conservative: start `private`, expose as `protected` or `public` only when needed. You can always loosen restrictions later, but tightening them breaks existing code.

## Best Practices for Access Modifiers

- **Make fields `private` by default**: expose through getters/setters only if needed
- **Make methods `public` only if they're part of your intended API**
- **Use `protected` for methods subclasses should override**: not for random access
- **Prefer package-private for internal implementation classes**: keeps public API small
- **A public class should have few public members**: reduces coupling and surface area
- **Follow the principle of least privilege**: give minimum access needed
- **Document why access levels were chosen**: helps maintainers understand intent

## Real-World Example: E-Commerce Library

A payment processing library has a `public` `PaymentProcessor` class with a `public` `processPayment()` method as its API. Internally, it uses package-private `PaymentValidator`, `EncryptionHandler`, and `DatabaseConnector` classes hidden from users. Fields like `apiKey` and `database` are `private` with no getters — completely hidden. Protected methods in a `public` abstract class `PaymentGateway` allow payment providers (customers' subclasses) to implement their own gateways. By carefully controlling visibility, the library's authors can refactor internals, fix bugs, and optimize without breaking client code that depends only on the public API.

=== END FILE ===

=== FILE: src/content/core-java/09-exception-handling.mdx ===
## Understanding Exceptions and Error Handling

An **exception** is an event that disrupts normal program flow — like trying to divide by zero, accessing a null object, or opening a missing file. **Exception handling** lets you detect these problems and respond gracefully instead of crashing. Java's exception system separates error handling code from business logic, making programs more robust and readable. Proper exception handling is essential for production code.

## Try-Catch-Finally: The Basics

Use a **`try` block** to wrap code that might throw an exception. A **`catch` block** handles the exception if one occurs. A **`finally` block** (optional) runs whether an exception occurred or not — use it for cleanup. This structure lets you separate risky code from error handling.

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ExceptionHandling {
    public static void main(String[] args) {
        try {
            // Risky code that might throw an exception
            File file = new File("nonexistent.txt");
            Scanner scanner = new Scanner(file);
            String line = scanner.nextLine();
            System.out.println(line);
            
        } catch (FileNotFoundException e) {
            // Handle this specific exception
            System.out.println("File not found: " + e.getMessage());
            
        } finally {
            // Runs regardless: cleanup code
            System.out.println("Attempt to read file completed");
        }
    }
}
```

## Checked vs Unchecked Exceptions

**Checked exceptions** (subclasses of `Exception`) must be caught or declared with `throws`; the compiler enforces this. Common checked exceptions: `IOException`, `SQLException`, `FileNotFoundException`. **Unchecked exceptions** (subclasses of `RuntimeException`) occur at runtime and don't require explicit handling. Common unchecked exceptions: `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException`.

```java
public class ExceptionTypes {
    // Method that throws a checked exception
    public void readFile(String filename) throws FileNotFoundException {
        File file = new File(filename);
        Scanner scanner = new Scanner(file);  // throws FileNotFoundException
    }
    
    // Caller must handle checked exception
    public void callReadFile() {
        try {
            readFile("data.txt");
        } catch (FileNotFoundException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
    
    // Unchecked exception example
    public int divide(int a, int b) {
        return a / b;  // throws ArithmeticException if b is 0
    }
    
    public static void main(String[] args) {
        ExceptionTypes handler = new ExceptionTypes();
        
        // Checked: must handle
        handler.callReadFile();
        
        // Unchecked: handling is optional (but recommended)
        try {
            int result = handler.divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}
```

## Multiple Catch Blocks and Exception Hierarchy

You can catch multiple exceptions in separate `catch` blocks. Java tries them in order, so place more specific exceptions before general ones. Java 7+ allows catching multiple exceptions in a single `catch` with the pipe operator `|`.

```java
public class MultiCatchExample {
    public void processUserInput(String[] data) {
        try {
            // Multiple risky operations
            String name = data[0];         // ArrayIndexOutOfBoundsException
            int age = Integer.parseInt(name);  // NumberFormatException
            System.out.println("Name: " + name + ", Age: " + age);
            
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Missing data: " + e.getMessage());
            
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format: " + e.getMessage());
            
        } catch (Exception e) {
            // General fallback: must be last
            System.out.println("Unexpected error: " + e.getMessage());
        }
    }
    
    // Java 7+: catch multiple exceptions at once
    public void processInput(String[] data) {
        try {
            String name = data[0];
            int age = Integer.parseInt(name);
            
        } catch (ArrayIndexOutOfBoundsException | NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

## Throwing Exceptions: Creating Your Own Errors

Use the **`throw` keyword** to explicitly throw an exception. This is useful when you detect invalid conditions and want to alert callers. You can throw built-in exceptions or create custom exceptions by extending `Exception` or `RuntimeException`.

```java
public class UserValidator {
    public void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Age must be between 0 and 150");
        }
        System.out.println("Age valid: " + age);
    }
    
    public void validateEmail(String email) throws InvalidEmailException {
        if (!email.contains("@")) {
            throw new InvalidEmailException("Email must contain @");
        }
        System.out.println("Email valid: " + email);
    }
}

// Custom exception
public class InvalidEmailException extends Exception {
    public InvalidEmailException(String message) {
        super(message);
    }
}

public class ValidationDemo {
    public static void main(String[] args) {
        UserValidator validator = new UserValidator();
        
        try {
            validator.validateAge(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
        
        try {
            validator.validateEmail("invalid-email");
        } catch (InvalidEmailException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}
```

## Try-With-Resources: Automatic Resource Management

The **try-with-resources** statement (Java 7+) automatically closes resources (files, connections, streams) even if an exception occurs. Any resource implementing `AutoCloseable` can be used. This eliminates the need for explicit `finally` blocks just for cleanup.

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class TryWithResourcesExample {
    public void readFile(String filename) {
        // try-with-resources: automatically closes BufferedReader
        try (BufferedReader reader = new BufferedReader(new FileReader(filename))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("Error reading file: " + e.getMessage());
        }
        // reader is automatically closed here
    }
    
    public static void main(String[] args) {
        TryWithResourcesExample app = new TryWithResourcesExample();
        app.readFile("data.txt");
    }
}
```

| Exception Type | Checked? | When it Occurs | Examples |
|---|---|---|---|
| **Checked** | Yes, must handle | Known, predictable problems | `IOException`, `SQLException`, `FileNotFoundException` |
| **Unchecked (Runtime)** | No, optional | Logic errors, unexpected conditions | `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException` |
| **Error** | No | Serious JVM problems | `OutOfMemoryError`, `StackOverflowError` |

> **Common Mistake:** Catching `Exception` too broadly. `catch (Exception e) { }` silently swallows all errors, making debugging impossible. Catch specific exceptions instead. If you need a general fallback, log it and re-throw: `catch (Exception e) { log.error(e); throw e; }`. Also, avoid empty catch blocks — always log or handle somehow.

## Best Practices for Exception Handling

- **Catch specific exceptions**, not generic `Exception`
- **Provide meaningful error messages**: help yourself and others debug
- **Use try-with-resources** for files, connections, streams (Java 7+)
- **Don't ignore exceptions**: always log or handle them
- **Use unchecked exceptions for programming errors** (conditions callers can't fix)
- **Use checked exceptions for recoverable conditions** (callers can retry)
- **Log at the point where you handle**, not at every level
- **Clean up in `finally` blocks or try-with-resources**, not in catch blocks

## Real-World Example: Database Operation Handler

A banking system wraps database operations in try-catch-finally: the `try` block executes a transaction, `catch` blocks handle `SQLException` (database down), `DataNotFoundException` (account not found), and log each differently. The `finally` block closes the database connection. When an error occurs, the system logs it with full context (account ID, operation type), notifies the user with a user-friendly message, and maintains data integrity. By properly handling exceptions, the bank's systems stay reliable and trustworthy even when things go wrong.

=== END FILE ===

=== FILE: src/content/core-java/10-multithreading.mdx ===
## Concurrency: Running Code in Parallel

**Multithreading** allows multiple tasks to run concurrently (seemingly at the same time) within a single program. A **thread** is a lightweight process. On multi-core processors, threads truly run in parallel; on single cores, the OS switches between threads rapidly. Multithreading is essential for responsive applications, server handling multiple clients, and performing time-consuming tasks without blocking the UI.

## Creating Threads: Two Approaches

**Method 1**: Extend the **`Thread` class** and override the `run()` method. **Method 2**: Implement the **`Runnable` interface** and pass it to a `Thread` constructor. The Runnable approach is preferred because Java doesn't support multiple inheritance — implementing Runnable leaves room for extending another class.

```java
// Method 1: Extend Thread
public class MyThread extends Thread {
    private String name;
    
    public MyThread(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);  // Pause for 1 second
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

// Method 2: Implement Runnable (preferred)
public class MyRunnable implements Runnable {
    private String name;
    
    public MyRunnable(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        // Method 1: Using Thread subclass
        MyThread thread1 = new MyThread("Thread-1");
        thread1.start();  // Call start(), not run()!
        
        // Method 2: Using Runnable
        Thread thread2 = new Thread(new MyRunnable("Thread-2"));
        thread2.start();
        
        // Both threads run concurrently
        System.out.println("Main thread continues");
    }
}
```

## Thread States and Lifecycle

Threads go through several states: **New** (created, not started), **Runnable** (running or waiting to run), **Blocked** (waiting for a resource), **Waiting** (waiting for another thread), and **Terminated** (finished). Understanding these states helps you debug concurrent issues and control thread behavior.

```java
public class ThreadLifecycle {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            System.out.println("Worker thread started");
            try {
                Thread.sleep(2000);  // Simulating work
            } catch (InterruptedException e) {
                System.out.println("Worker interrupted");
            }
            System.out.println("Worker thread finished");
        });
        
        System.out.println("State before start: " + worker.getState());  // NEW
        
        worker.start();
        System.out.println("State after start: " + worker.getState());   // RUNNABLE
        
        Thread.sleep(1000);
        System.out.println("State during sleep: " + worker.getState());  // TIMED_WAITING
        
        worker.join();  // Main thread waits for worker to finish
        System.out.println("State after finish: " + worker.getState());  // TERMINATED
    }
}
```

## Thread Synchronization: Managing Shared Data

When multiple threads access the same data, race conditions occur — unpredictable results from interleaved access. Use the **`synchronized` keyword** to ensure only one thread accesses a method or block at a time. This protects shared state but can impact performance.

```java
public class Counter {
    private int count = 0;
    
    // Synchronized method: only one thread at a time
    public synchronized void increment() {
        count++;
    }
    
    public synchronized int getCount() {
        return count;
    }
    
    // Alternative: synchronized block (more fine-grained)
    public void incrementWithBlock() {
        synchronized (this) {
            count++;
        }
    }
}

public class SynchronizationDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        
        // Create 10
```


## License: unknown
https://github.com/ggupta78/bmu-java-2025/blob/22ffbdde1983c82a40b33f59c93e90a9d9d93b1c/samples/multithreading/SynchronizedMethodDemo.java

```
=== FILE: src/content/core-java/07-types-of-class.mdx ===
## Understanding Different Types of Classes

Java provides several class types beyond regular classes, each designed for specific purposes. **Static classes**, **abstract classes**, **inner classes**, **anonymous classes**, and **records** (Java 16+) solve different problems in different contexts. Knowing when and how to use each type makes your code more organized and expressive. Most code uses regular classes, but understanding these variations helps you write more elegant, efficient solutions.

## Static Nested Classes: Classes Within Classes

A **static nested class** is defined inside another class but behaves like a regular class with an important difference: it can be accessed without creating an instance of the outer class. Use static nested classes to logically group related classes and improve code organization. Static nested classes can access only static members of the outer class, not instance variables.

```java
public class OuterClass {
    private static String outerStaticMessage = "Shared message";
    private String outerInstanceMessage = "Instance-specific";
    
    // Static nested class
    public static class StaticNestedClass {
        public void display() {
            System.out.println("Static nested class");
            System.out.println(outerStaticMessage);
            // System.out.println(outerInstanceMessage);  // ERROR: can't access instance members
        }
    }
    
    public static void main(String[] args) {
        // Create static nested class without outer instance
        OuterClass.StaticNestedClass nested = new OuterClass.StaticNestedClass();
        nested.display();
    }
}
```

## Inner Classes: Nested with Access to Outer Scope

An **inner class** (non-static nested class) has full access to the outer class's members, including private ones. Inner classes are tightly coupled to an outer class instance — you must create an outer instance first. Use inner classes when the class is tightly related to the outer class and needs access to its private data.

```java
public class OuterClass {
    private String outerMessage = "Hello from outer";
    
    public class InnerClass {
        private String innerMessage = "Hello from inner";
        
        public void display() {
            System.out.println(innerMessage);
            System.out.println(outerMessage);  // Can access outer's private members
        }
    }
    
    public static void main(String[] args) {
        // Must create outer instance first
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        inner.display();
    }
}
```

## Anonymous Classes: Quick Implementations on the Fly

An **anonymous class** is a class without a name, defined and instantiated in a single expression. Use anonymous classes for simple, one-off implementations, especially when implementing interfaces or extending classes with minimal customization. They're common in event listeners, callbacks, and testing.

```java
public interface Greeting {
    void greet(String name);
}

public class AnonymousClassExample {
    public static void main(String[] args) {
        // Anonymous class implementing interface
        Greeting formalGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Good day, " + name);
            }
        };
        
        formalGreeting.greet("Alice");  // Good day, Alice
        
        // Another anonymous class with different behavior
        Greeting casualGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Hey " + name + "!");
            }
        };
        
        casualGreeting.greet("Bob");  // Hey Bob!
    }
}
```

## Records: Immutable Data Carriers (Java 16+)

**Records** are a concise way to create immutable classes that primarily carry data. A record automatically generates constructor, getters, `equals()`, `hashCode()`, and `toString()` methods. Use records for simple data holders like DTOs (Data Transfer Objects), configuration objects, or return types. Records are final and cannot be extended.

```java
// Record: compact syntax for immutable data class
public record Person(String name, int age) {
    // Automatically generates:
    // - constructor: Person(String name, int age)
    // - getters: name() and age()
    // - equals(), hashCode(), toString()
}

public class RecordExample {
    public static void main(String[] args) {
        Person person = new Person("Charlie", 28);
        
        System.out.println(person.name());   // Charlie
        System.out.println(person.age());    // 28
        System.out.println(person);          // Person[name=Charlie, age=28]
        
        Person person2 = new Person("Charlie", 28);
        System.out.println(person.equals(person2));  // true (auto-generated equals)
    }
}
```

## Enum Classes: Representing Fixed Sets of Constants

An **enum** (enumeration) is a special class representing a fixed set of constants. Enums are type-safe — the compiler catches invalid values. Use enums for fixed sets of related values like status codes, directions, colors, or days of the week. Enums can have attributes and methods.

```java
public enum Color {
    RED("FF0000"),
    GREEN("00FF00"),
    BLUE("0000FF"),
    YELLOW("FFFF00");
    
    private final String hexCode;
    
    // Constructor
    Color(String hexCode) {
        this.hexCode = hexCode;
    }
    
    public String getHexCode() {
        return hexCode;
    }
}

public class EnumExample {
    public static void main(String[] args) {
        Color selectedColor = Color.RED;
        System.out.println("Color: " + selectedColor);
        System.out.println("Hex code: " + selectedColor.getHexCode());
        
        // Iterate all values
        for (Color color : Color.values()) {
            System.out.println(color + " -> " + color.getHexCode());
        }
        
        // Type-safe: Color color = Color.PURPLE;  // ERROR: PURPLE doesn't exist
    }
}
```

| Class Type | Definition | Access | Use Case | Example |
|-----------|-----------|--------|----------|---------|
| **Regular Class** | Top-level, standalone | Via instance | General purpose | `class Dog { }` |
| **Static Nested** | Inside another class, static | Without outer instance | Logical grouping | `OuterClass.NestedClass nested = new OuterClass.NestedClass()` |
| **Inner Class** | Inside another class, non-static | Requires outer instance | Tight coupling needed | `Outer o = new Outer(); Outer.Inner i = o.new Inner()` |
| **Anonymous Class** | Unnamed, one-off | Inline instantiation | Listeners, callbacks | `new Interface() { @Override ... }` |
| **Record** | Immutable data carrier | Via auto-generated accessors | DTOs, data holders | `record Point(int x, int y)` |
| **Enum** | Fixed set of constants | Static constants | Status, fixed options | `enum Status { ACTIVE, INACTIVE }` |

> **Common Mistake:** Using inner classes when static nested classes would work. Inner classes create unnecessary dependencies on outer class instances and can cause memory leaks if the outer instance is long-lived. If your nested class doesn't need outer instance access, make it `static`. This decouples the classes and improves garbage collection.

## Best Practices for Different Class Types

- **Prefer regular classes** for most code; they're straightforward and flexible
- **Use static nested classes** to organize related classes without creating instance dependencies
- **Use inner classes only when necessary** — they increase coupling and memory usage
- **Replace anonymous classes with lambdas** (Java 8+) for simpler, cleaner code
- **Use records for data holders**: they're type-safe and reduce boilerplate
- **Use enums for fixed sets of values**: they're safer than string/int constants
- **Avoid nested classes getting too deep**: 2-3 levels is usually the limit for readability

## Real-World Example: Game Development with Mixed Class Types

A game engine uses an **outer class** `Game` managing the game state, an **inner class** `Player` tightly coupled to game logic with direct access to game variables, an **enum** `Direction` for movement (UP, DOWN, LEFT, RIGHT), and **records** `Position(int x, int y)` and `GameEvent(String type, long timestamp)` for immutable data. Anonymous classes handle button click listeners in the UI. A **static nested class** `GameConfig` holds configuration constants like difficulty levels. By choosing the right class type for each responsibility, the codebase is organized, type-safe, and maintainable.

=== END FILE ===

=== FILE: src/content/core-java/08-access-modifiers.mdx ===
## Controlling Access with Modifiers

**Access modifiers** control where code can access a class, method, or field from. Java provides four levels: `public` (accessible everywhere), `protected` (accessible in same package and subclasses), **package-private** (accessible only in same package, the default), and `private` (accessible only in the same class). Proper use of access modifiers is fundamental to encapsulation and prevents other code from misusing your classes.

## Public: Accessible from Anywhere

The **`public`** modifier means any code anywhere can access the class, method, or field. Use `public` for your main API — the interfaces others depend on. A `public` class must be in its own file with the same name. Every `public` class, method, and field is part of your code's contract; changing them later breaks other code relying on them.

```java
// File: Calculator.java
public class Calculator {
    // Public method: anyone can call this
    public int add(int a, int b) {
        return a + b;
    }
    
    public int multiply(int a, int b) {
        return a * b;
    }
}

// File: MyApp.java
public class MyApp {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        int result = calc.add(5, 3);
        System.out.println(result);  // 8 - works fine
    }
}
```

## Private: Hidden from Outside Access

The **`private`** modifier is the most restrictive — only the class itself can access it. Use `private` for implementation details you don't want others using directly. Private methods and fields give you freedom to change internal logic without breaking other code. This is the core of encapsulation.

```java
public class BankAccount {
    private double balance;  // Private: others can't access directly
    private String accountNumber;
    
    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }
    
    // Private method: internal helper, not part of public API
    private void validateAmount(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
    }
    
    // Public method: controlled access to balance
    public double getBalance() {
        return balance;
    }
    
    public void deposit(double amount) {
        validateAmount(amount);  // Call private helper
        balance += amount;
    }
    
    public void withdraw(double amount) {
        validateAmount(amount);
        if (amount > balance) {
            throw new IllegalArgumentException("Insufficient funds");
        }
        balance -= amount;
    }
}
```

## Protected: For Subclasses and Same Package

The **`protected`** modifier allows access from the same package and from any subclass, even if the subclass is in a different package. Use `protected` for methods and fields meant for subclasses to override or use. It's less restrictive than private but more controlled than public.

```java
public class Animal {
    protected String name;  // Protected: subclasses can access
    protected int age;
    
    protected void makeSound() {  // Protected: subclasses can override
        System.out.println(name + " makes a sound");
    }
}

public class Dog extends Animal {
    public Dog(String name, int age) {
        this.name = name;  // Can access protected from parent
        this.age = age;
    }
    
    @Override
    protected void makeSound() {  // Override protected method
        System.out.println(name + " barks");
    }
}
```

## Package-Private: Default Access Within a Package

When you don't specify any modifier (the default), a class or member is **package-private** — accessible only within its package. This is useful for internal classes you don't want exposed publicly. Use package-private for implementation details within a package.

```java
// File: com/example/database/Database.java
package com.example.database;

// No modifier = package-private, can't be used outside this package
class DatabaseConnection {  // package-private class
    void connect() {
        System.out.println("Connecting to database");
    }
}

// File: com/example/database/UserRepository.java
package com.example.database;

public class UserRepository {  // public class
    private DatabaseConnection connection;  // package-private class
    
    void getUser(int id) {  // package-private method
        connection.connect();  // Can access within package
    }
}

// File: com/example/Main.java
package com.example;

public class Main {
    public static void main(String[] args) {
        // UserRepository repo = new UserRepository();  // OK: public class
        // DatabaseConnection conn = new DatabaseConnection();  // ERROR: not accessible
    }
}
```

| Modifier | Same Class | Same Package | Subclass (Different Package) | Outside Package |
|----------|-----------|--------------|------|----------|
| `private` | ✓ | ✗ | ✗ | ✗ |
| (package-private) | ✓ | ✓ | ✗ | ✗ |
| `protected` | ✓ | ✓ | ✓ | ✗ |
| `public` | ✓ | ✓ | ✓ | ✓ |

## Access Modifier Rules and Restrictions

Every class member must have an access level. For **classes**, you can use only `public` or package-private (default). For **methods and fields**, you can use all four. Nested classes can use all four. A public class's public methods cannot return or accept private inner classes as parameters — that would violate access rules. Plan your API carefully: exposing something as public is hard to take back.

```java
public class APIDesign {
    // Good: private implementation class
    private static class InternalProcessor {
        void process() { }
    }
    
    // Good: public interface/method is the contract
    public void doWork() {
        InternalProcessor processor = new InternalProcessor();
        processor.process();
    }
}

// Client code sees only the public method, not the internal implementation
class ClientCode {
    public static void main(String[] args) {
        APIDesign api = new APIDesign();
        api.doWork();  // Only this is accessible
    }
}
```

> **Common Mistake:** Making everything public for convenience. It seems easier now ("they might need it"), but pollutes your API and locks you into backward compatibility. Future changes risk breaking client code. Be conservative: start `private`, expose as `protected` or `public` only when needed. You can always loosen restrictions later, but tightening them breaks existing code.

## Best Practices for Access Modifiers

- **Make fields `private` by default**: expose through getters/setters only if needed
- **Make methods `public` only if they're part of your intended API**
- **Use `protected` for methods subclasses should override**: not for random access
- **Prefer package-private for internal implementation classes**: keeps public API small
- **A public class should have few public members**: reduces coupling and surface area
- **Follow the principle of least privilege**: give minimum access needed
- **Document why access levels were chosen**: helps maintainers understand intent

## Real-World Example: E-Commerce Library

A payment processing library has a `public` `PaymentProcessor` class with a `public` `processPayment()` method as its API. Internally, it uses package-private `PaymentValidator`, `EncryptionHandler`, and `DatabaseConnector` classes hidden from users. Fields like `apiKey` and `database` are `private` with no getters — completely hidden. Protected methods in a `public` abstract class `PaymentGateway` allow payment providers (customers' subclasses) to implement their own gateways. By carefully controlling visibility, the library's authors can refactor internals, fix bugs, and optimize without breaking client code that depends only on the public API.

=== END FILE ===

=== FILE: src/content/core-java/09-exception-handling.mdx ===
## Understanding Exceptions and Error Handling

An **exception** is an event that disrupts normal program flow — like trying to divide by zero, accessing a null object, or opening a missing file. **Exception handling** lets you detect these problems and respond gracefully instead of crashing. Java's exception system separates error handling code from business logic, making programs more robust and readable. Proper exception handling is essential for production code.

## Try-Catch-Finally: The Basics

Use a **`try` block** to wrap code that might throw an exception. A **`catch` block** handles the exception if one occurs. A **`finally` block** (optional) runs whether an exception occurred or not — use it for cleanup. This structure lets you separate risky code from error handling.

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ExceptionHandling {
    public static void main(String[] args) {
        try {
            // Risky code that might throw an exception
            File file = new File("nonexistent.txt");
            Scanner scanner = new Scanner(file);
            String line = scanner.nextLine();
            System.out.println(line);
            
        } catch (FileNotFoundException e) {
            // Handle this specific exception
            System.out.println("File not found: " + e.getMessage());
            
        } finally {
            // Runs regardless: cleanup code
            System.out.println("Attempt to read file completed");
        }
    }
}
```

## Checked vs Unchecked Exceptions

**Checked exceptions** (subclasses of `Exception`) must be caught or declared with `throws`; the compiler enforces this. Common checked exceptions: `IOException`, `SQLException`, `FileNotFoundException`. **Unchecked exceptions** (subclasses of `RuntimeException`) occur at runtime and don't require explicit handling. Common unchecked exceptions: `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException`.

```java
public class ExceptionTypes {
    // Method that throws a checked exception
    public void readFile(String filename) throws FileNotFoundException {
        File file = new File(filename);
        Scanner scanner = new Scanner(file);  // throws FileNotFoundException
    }
    
    // Caller must handle checked exception
    public void callReadFile() {
        try {
            readFile("data.txt");
        } catch (FileNotFoundException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
    
    // Unchecked exception example
    public int divide(int a, int b) {
        return a / b;  // throws ArithmeticException if b is 0
    }
    
    public static void main(String[] args) {
        ExceptionTypes handler = new ExceptionTypes();
        
        // Checked: must handle
        handler.callReadFile();
        
        // Unchecked: handling is optional (but recommended)
        try {
            int result = handler.divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}
```

## Multiple Catch Blocks and Exception Hierarchy

You can catch multiple exceptions in separate `catch` blocks. Java tries them in order, so place more specific exceptions before general ones. Java 7+ allows catching multiple exceptions in a single `catch` with the pipe operator `|`.

```java
public class MultiCatchExample {
    public void processUserInput(String[] data) {
        try {
            // Multiple risky operations
            String name = data[0];         // ArrayIndexOutOfBoundsException
            int age = Integer.parseInt(name);  // NumberFormatException
            System.out.println("Name: " + name + ", Age: " + age);
            
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Missing data: " + e.getMessage());
            
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format: " + e.getMessage());
            
        } catch (Exception e) {
            // General fallback: must be last
            System.out.println("Unexpected error: " + e.getMessage());
        }
    }
    
    // Java 7+: catch multiple exceptions at once
    public void processInput(String[] data) {
        try {
            String name = data[0];
            int age = Integer.parseInt(name);
            
        } catch (ArrayIndexOutOfBoundsException | NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

## Throwing Exceptions: Creating Your Own Errors

Use the **`throw` keyword** to explicitly throw an exception. This is useful when you detect invalid conditions and want to alert callers. You can throw built-in exceptions or create custom exceptions by extending `Exception` or `RuntimeException`.

```java
public class UserValidator {
    public void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Age must be between 0 and 150");
        }
        System.out.println("Age valid: " + age);
    }
    
    public void validateEmail(String email) throws InvalidEmailException {
        if (!email.contains("@")) {
            throw new InvalidEmailException("Email must contain @");
        }
        System.out.println("Email valid: " + email);
    }
}

// Custom exception
public class InvalidEmailException extends Exception {
    public InvalidEmailException(String message) {
        super(message);
    }
}

public class ValidationDemo {
    public static void main(String[] args) {
        UserValidator validator = new UserValidator();
        
        try {
            validator.validateAge(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
        
        try {
            validator.validateEmail("invalid-email");
        } catch (InvalidEmailException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}
```

## Try-With-Resources: Automatic Resource Management

The **try-with-resources** statement (Java 7+) automatically closes resources (files, connections, streams) even if an exception occurs. Any resource implementing `AutoCloseable` can be used. This eliminates the need for explicit `finally` blocks just for cleanup.

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class TryWithResourcesExample {
    public void readFile(String filename) {
        // try-with-resources: automatically closes BufferedReader
        try (BufferedReader reader = new BufferedReader(new FileReader(filename))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("Error reading file: " + e.getMessage());
        }
        // reader is automatically closed here
    }
    
    public static void main(String[] args) {
        TryWithResourcesExample app = new TryWithResourcesExample();
        app.readFile("data.txt");
    }
}
```

| Exception Type | Checked? | When it Occurs | Examples |
|---|---|---|---|
| **Checked** | Yes, must handle | Known, predictable problems | `IOException`, `SQLException`, `FileNotFoundException` |
| **Unchecked (Runtime)** | No, optional | Logic errors, unexpected conditions | `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException` |
| **Error** | No | Serious JVM problems | `OutOfMemoryError`, `StackOverflowError` |

> **Common Mistake:** Catching `Exception` too broadly. `catch (Exception e) { }` silently swallows all errors, making debugging impossible. Catch specific exceptions instead. If you need a general fallback, log it and re-throw: `catch (Exception e) { log.error(e); throw e; }`. Also, avoid empty catch blocks — always log or handle somehow.

## Best Practices for Exception Handling

- **Catch specific exceptions**, not generic `Exception`
- **Provide meaningful error messages**: help yourself and others debug
- **Use try-with-resources** for files, connections, streams (Java 7+)
- **Don't ignore exceptions**: always log or handle them
- **Use unchecked exceptions for programming errors** (conditions callers can't fix)
- **Use checked exceptions for recoverable conditions** (callers can retry)
- **Log at the point where you handle**, not at every level
- **Clean up in `finally` blocks or try-with-resources**, not in catch blocks

## Real-World Example: Database Operation Handler

A banking system wraps database operations in try-catch-finally: the `try` block executes a transaction, `catch` blocks handle `SQLException` (database down), `DataNotFoundException` (account not found), and log each differently. The `finally` block closes the database connection. When an error occurs, the system logs it with full context (account ID, operation type), notifies the user with a user-friendly message, and maintains data integrity. By properly handling exceptions, the bank's systems stay reliable and trustworthy even when things go wrong.

=== END FILE ===

=== FILE: src/content/core-java/10-multithreading.mdx ===
## Concurrency: Running Code in Parallel

**Multithreading** allows multiple tasks to run concurrently (seemingly at the same time) within a single program. A **thread** is a lightweight process. On multi-core processors, threads truly run in parallel; on single cores, the OS switches between threads rapidly. Multithreading is essential for responsive applications, server handling multiple clients, and performing time-consuming tasks without blocking the UI.

## Creating Threads: Two Approaches

**Method 1**: Extend the **`Thread` class** and override the `run()` method. **Method 2**: Implement the **`Runnable` interface** and pass it to a `Thread` constructor. The Runnable approach is preferred because Java doesn't support multiple inheritance — implementing Runnable leaves room for extending another class.

```java
// Method 1: Extend Thread
public class MyThread extends Thread {
    private String name;
    
    public MyThread(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);  // Pause for 1 second
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

// Method 2: Implement Runnable (preferred)
public class MyRunnable implements Runnable {
    private String name;
    
    public MyRunnable(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        // Method 1: Using Thread subclass
        MyThread thread1 = new MyThread("Thread-1");
        thread1.start();  // Call start(), not run()!
        
        // Method 2: Using Runnable
        Thread thread2 = new Thread(new MyRunnable("Thread-2"));
        thread2.start();
        
        // Both threads run concurrently
        System.out.println("Main thread continues");
    }
}
```

## Thread States and Lifecycle

Threads go through several states: **New** (created, not started), **Runnable** (running or waiting to run), **Blocked** (waiting for a resource), **Waiting** (waiting for another thread), and **Terminated** (finished). Understanding these states helps you debug concurrent issues and control thread behavior.

```java
public class ThreadLifecycle {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            System.out.println("Worker thread started");
            try {
                Thread.sleep(2000);  // Simulating work
            } catch (InterruptedException e) {
                System.out.println("Worker interrupted");
            }
            System.out.println("Worker thread finished");
        });
        
        System.out.println("State before start: " + worker.getState());  // NEW
        
        worker.start();
        System.out.println("State after start: " + worker.getState());   // RUNNABLE
        
        Thread.sleep(1000);
        System.out.println("State during sleep: " + worker.getState());  // TIMED_WAITING
        
        worker.join();  // Main thread waits for worker to finish
        System.out.println("State after finish: " + worker.getState());  // TERMINATED
    }
}
```

## Thread Synchronization: Managing Shared Data

When multiple threads access the same data, race conditions occur — unpredictable results from interleaved access. Use the **`synchronized` keyword** to ensure only one thread accesses a method or block at a time. This protects shared state but can impact performance.

```java
public class Counter {
    private int count = 0;
    
    // Synchronized method: only one thread at a time
    public synchronized void increment() {
        count++;
    }
    
    public synchronized int getCount() {
        return count;
    }
    
    // Alternative: synchronized block (more fine-grained)
    public void incrementWithBlock() {
        synchronized (this) {
            count++;
        }
    }
}

public class SynchronizationDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        
        // Create 10 threads, each incrementing 1000 times
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    counter.increment();
                }
            
```


## License: unknown
https://github.com/Giddy202/CodePathAcademy/blob/d5743461342c7d034487136c29d77b8a995bfd87/CodePathAcademy/kidzcode/public/java-5-topic-3.md

```
=== FILE: src/content/core-java/07-types-of-class.mdx ===
## Understanding Different Types of Classes

Java provides several class types beyond regular classes, each designed for specific purposes. **Static classes**, **abstract classes**, **inner classes**, **anonymous classes**, and **records** (Java 16+) solve different problems in different contexts. Knowing when and how to use each type makes your code more organized and expressive. Most code uses regular classes, but understanding these variations helps you write more elegant, efficient solutions.

## Static Nested Classes: Classes Within Classes

A **static nested class** is defined inside another class but behaves like a regular class with an important difference: it can be accessed without creating an instance of the outer class. Use static nested classes to logically group related classes and improve code organization. Static nested classes can access only static members of the outer class, not instance variables.

```java
public class OuterClass {
    private static String outerStaticMessage = "Shared message";
    private String outerInstanceMessage = "Instance-specific";
    
    // Static nested class
    public static class StaticNestedClass {
        public void display() {
            System.out.println("Static nested class");
            System.out.println(outerStaticMessage);
            // System.out.println(outerInstanceMessage);  // ERROR: can't access instance members
        }
    }
    
    public static void main(String[] args) {
        // Create static nested class without outer instance
        OuterClass.StaticNestedClass nested = new OuterClass.StaticNestedClass();
        nested.display();
    }
}
```

## Inner Classes: Nested with Access to Outer Scope

An **inner class** (non-static nested class) has full access to the outer class's members, including private ones. Inner classes are tightly coupled to an outer class instance — you must create an outer instance first. Use inner classes when the class is tightly related to the outer class and needs access to its private data.

```java
public class OuterClass {
    private String outerMessage = "Hello from outer";
    
    public class InnerClass {
        private String innerMessage = "Hello from inner";
        
        public void display() {
            System.out.println(innerMessage);
            System.out.println(outerMessage);  // Can access outer's private members
        }
    }
    
    public static void main(String[] args) {
        // Must create outer instance first
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        inner.display();
    }
}
```

## Anonymous Classes: Quick Implementations on the Fly

An **anonymous class** is a class without a name, defined and instantiated in a single expression. Use anonymous classes for simple, one-off implementations, especially when implementing interfaces or extending classes with minimal customization. They're common in event listeners, callbacks, and testing.

```java
public interface Greeting {
    void greet(String name);
}

public class AnonymousClassExample {
    public static void main(String[] args) {
        // Anonymous class implementing interface
        Greeting formalGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Good day, " + name);
            }
        };
        
        formalGreeting.greet("Alice");  // Good day, Alice
        
        // Another anonymous class with different behavior
        Greeting casualGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Hey " + name + "!");
            }
        };
        
        casualGreeting.greet("Bob");  // Hey Bob!
    }
}
```

## Records: Immutable Data Carriers (Java 16+)

**Records** are a concise way to create immutable classes that primarily carry data. A record automatically generates constructor, getters, `equals()`, `hashCode()`, and `toString()` methods. Use records for simple data holders like DTOs (Data Transfer Objects), configuration objects, or return types. Records are final and cannot be extended.

```java
// Record: compact syntax for immutable data class
public record Person(String name, int age) {
    // Automatically generates:
    // - constructor: Person(String name, int age)
    // - getters: name() and age()
    // - equals(), hashCode(), toString()
}

public class RecordExample {
    public static void main(String[] args) {
        Person person = new Person("Charlie", 28);
        
        System.out.println(person.name());   // Charlie
        System.out.println(person.age());    // 28
        System.out.println(person);          // Person[name=Charlie, age=28]
        
        Person person2 = new Person("Charlie", 28);
        System.out.println(person.equals(person2));  // true (auto-generated equals)
    }
}
```

## Enum Classes: Representing Fixed Sets of Constants

An **enum** (enumeration) is a special class representing a fixed set of constants. Enums are type-safe — the compiler catches invalid values. Use enums for fixed sets of related values like status codes, directions, colors, or days of the week. Enums can have attributes and methods.

```java
public enum Color {
    RED("FF0000"),
    GREEN("00FF00"),
    BLUE("0000FF"),
    YELLOW("FFFF00");
    
    private final String hexCode;
    
    // Constructor
    Color(String hexCode) {
        this.hexCode = hexCode;
    }
    
    public String getHexCode() {
        return hexCode;
    }
}

public class EnumExample {
    public static void main(String[] args) {
        Color selectedColor = Color.RED;
        System.out.println("Color: " + selectedColor);
        System.out.println("Hex code: " + selectedColor.getHexCode());
        
        // Iterate all values
        for (Color color : Color.values()) {
            System.out.println(color + " -> " + color.getHexCode());
        }
        
        // Type-safe: Color color = Color.PURPLE;  // ERROR: PURPLE doesn't exist
    }
}
```

| Class Type | Definition | Access | Use Case | Example |
|-----------|-----------|--------|----------|---------|
| **Regular Class** | Top-level, standalone | Via instance | General purpose | `class Dog { }` |
| **Static Nested** | Inside another class, static | Without outer instance | Logical grouping | `OuterClass.NestedClass nested = new OuterClass.NestedClass()` |
| **Inner Class** | Inside another class, non-static | Requires outer instance | Tight coupling needed | `Outer o = new Outer(); Outer.Inner i = o.new Inner()` |
| **Anonymous Class** | Unnamed, one-off | Inline instantiation | Listeners, callbacks | `new Interface() { @Override ... }` |
| **Record** | Immutable data carrier | Via auto-generated accessors | DTOs, data holders | `record Point(int x, int y)` |
| **Enum** | Fixed set of constants | Static constants | Status, fixed options | `enum Status { ACTIVE, INACTIVE }` |

> **Common Mistake:** Using inner classes when static nested classes would work. Inner classes create unnecessary dependencies on outer class instances and can cause memory leaks if the outer instance is long-lived. If your nested class doesn't need outer instance access, make it `static`. This decouples the classes and improves garbage collection.

## Best Practices for Different Class Types

- **Prefer regular classes** for most code; they're straightforward and flexible
- **Use static nested classes** to organize related classes without creating instance dependencies
- **Use inner classes only when necessary** — they increase coupling and memory usage
- **Replace anonymous classes with lambdas** (Java 8+) for simpler, cleaner code
- **Use records for data holders**: they're type-safe and reduce boilerplate
- **Use enums for fixed sets of values**: they're safer than string/int constants
- **Avoid nested classes getting too deep**: 2-3 levels is usually the limit for readability

## Real-World Example: Game Development with Mixed Class Types

A game engine uses an **outer class** `Game` managing the game state, an **inner class** `Player` tightly coupled to game logic with direct access to game variables, an **enum** `Direction` for movement (UP, DOWN, LEFT, RIGHT), and **records** `Position(int x, int y)` and `GameEvent(String type, long timestamp)` for immutable data. Anonymous classes handle button click listeners in the UI. A **static nested class** `GameConfig` holds configuration constants like difficulty levels. By choosing the right class type for each responsibility, the codebase is organized, type-safe, and maintainable.

=== END FILE ===

=== FILE: src/content/core-java/08-access-modifiers.mdx ===
## Controlling Access with Modifiers

**Access modifiers** control where code can access a class, method, or field from. Java provides four levels: `public` (accessible everywhere), `protected` (accessible in same package and subclasses), **package-private** (accessible only in same package, the default), and `private` (accessible only in the same class). Proper use of access modifiers is fundamental to encapsulation and prevents other code from misusing your classes.

## Public: Accessible from Anywhere

The **`public`** modifier means any code anywhere can access the class, method, or field. Use `public` for your main API — the interfaces others depend on. A `public` class must be in its own file with the same name. Every `public` class, method, and field is part of your code's contract; changing them later breaks other code relying on them.

```java
// File: Calculator.java
public class Calculator {
    // Public method: anyone can call this
    public int add(int a, int b) {
        return a + b;
    }
    
    public int multiply(int a, int b) {
        return a * b;
    }
}

// File: MyApp.java
public class MyApp {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        int result = calc.add(5, 3);
        System.out.println(result);  // 8 - works fine
    }
}
```

## Private: Hidden from Outside Access

The **`private`** modifier is the most restrictive — only the class itself can access it. Use `private` for implementation details you don't want others using directly. Private methods and fields give you freedom to change internal logic without breaking other code. This is the core of encapsulation.

```java
public class BankAccount {
    private double balance;  // Private: others can't access directly
    private String accountNumber;
    
    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }
    
    // Private method: internal helper, not part of public API
    private void validateAmount(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
    }
    
    // Public method: controlled access to balance
    public double getBalance() {
        return balance;
    }
    
    public void deposit(double amount) {
        validateAmount(amount);  // Call private helper
        balance += amount;
    }
    
    public void withdraw(double amount) {
        validateAmount(amount);
        if (amount > balance) {
            throw new IllegalArgumentException("Insufficient funds");
        }
        balance -= amount;
    }
}
```

## Protected: For Subclasses and Same Package

The **`protected`** modifier allows access from the same package and from any subclass, even if the subclass is in a different package. Use `protected` for methods and fields meant for subclasses to override or use. It's less restrictive than private but more controlled than public.

```java
public class Animal {
    protected String name;  // Protected: subclasses can access
    protected int age;
    
    protected void makeSound() {  // Protected: subclasses can override
        System.out.println(name + " makes a sound");
    }
}

public class Dog extends Animal {
    public Dog(String name, int age) {
        this.name = name;  // Can access protected from parent
        this.age = age;
    }
    
    @Override
    protected void makeSound() {  // Override protected method
        System.out.println(name + " barks");
    }
}
```

## Package-Private: Default Access Within a Package

When you don't specify any modifier (the default), a class or member is **package-private** — accessible only within its package. This is useful for internal classes you don't want exposed publicly. Use package-private for implementation details within a package.

```java
// File: com/example/database/Database.java
package com.example.database;

// No modifier = package-private, can't be used outside this package
class DatabaseConnection {  // package-private class
    void connect() {
        System.out.println("Connecting to database");
    }
}

// File: com/example/database/UserRepository.java
package com.example.database;

public class UserRepository {  // public class
    private DatabaseConnection connection;  // package-private class
    
    void getUser(int id) {  // package-private method
        connection.connect();  // Can access within package
    }
}

// File: com/example/Main.java
package com.example;

public class Main {
    public static void main(String[] args) {
        // UserRepository repo = new UserRepository();  // OK: public class
        // DatabaseConnection conn = new DatabaseConnection();  // ERROR: not accessible
    }
}
```

| Modifier | Same Class | Same Package | Subclass (Different Package) | Outside Package |
|----------|-----------|--------------|------|----------|
| `private` | ✓ | ✗ | ✗ | ✗ |
| (package-private) | ✓ | ✓ | ✗ | ✗ |
| `protected` | ✓ | ✓ | ✓ | ✗ |
| `public` | ✓ | ✓ | ✓ | ✓ |

## Access Modifier Rules and Restrictions

Every class member must have an access level. For **classes**, you can use only `public` or package-private (default). For **methods and fields**, you can use all four. Nested classes can use all four. A public class's public methods cannot return or accept private inner classes as parameters — that would violate access rules. Plan your API carefully: exposing something as public is hard to take back.

```java
public class APIDesign {
    // Good: private implementation class
    private static class InternalProcessor {
        void process() { }
    }
    
    // Good: public interface/method is the contract
    public void doWork() {
        InternalProcessor processor = new InternalProcessor();
        processor.process();
    }
}

// Client code sees only the public method, not the internal implementation
class ClientCode {
    public static void main(String[] args) {
        APIDesign api = new APIDesign();
        api.doWork();  // Only this is accessible
    }
}
```

> **Common Mistake:** Making everything public for convenience. It seems easier now ("they might need it"), but pollutes your API and locks you into backward compatibility. Future changes risk breaking client code. Be conservative: start `private`, expose as `protected` or `public` only when needed. You can always loosen restrictions later, but tightening them breaks existing code.

## Best Practices for Access Modifiers

- **Make fields `private` by default**: expose through getters/setters only if needed
- **Make methods `public` only if they're part of your intended API**
- **Use `protected` for methods subclasses should override**: not for random access
- **Prefer package-private for internal implementation classes**: keeps public API small
- **A public class should have few public members**: reduces coupling and surface area
- **Follow the principle of least privilege**: give minimum access needed
- **Document why access levels were chosen**: helps maintainers understand intent

## Real-World Example: E-Commerce Library

A payment processing library has a `public` `PaymentProcessor` class with a `public` `processPayment()` method as its API. Internally, it uses package-private `PaymentValidator`, `EncryptionHandler`, and `DatabaseConnector` classes hidden from users. Fields like `apiKey` and `database` are `private` with no getters — completely hidden. Protected methods in a `public` abstract class `PaymentGateway` allow payment providers (customers' subclasses) to implement their own gateways. By carefully controlling visibility, the library's authors can refactor internals, fix bugs, and optimize without breaking client code that depends only on the public API.

=== END FILE ===

=== FILE: src/content/core-java/09-exception-handling.mdx ===
## Understanding Exceptions and Error Handling

An **exception** is an event that disrupts normal program flow — like trying to divide by zero, accessing a null object, or opening a missing file. **Exception handling** lets you detect these problems and respond gracefully instead of crashing. Java's exception system separates error handling code from business logic, making programs more robust and readable. Proper exception handling is essential for production code.

## Try-Catch-Finally: The Basics

Use a **`try` block** to wrap code that might throw an exception. A **`catch` block** handles the exception if one occurs. A **`finally` block** (optional) runs whether an exception occurred or not — use it for cleanup. This structure lets you separate risky code from error handling.

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ExceptionHandling {
    public static void main(String[] args) {
        try {
            // Risky code that might throw an exception
            File file = new File("nonexistent.txt");
            Scanner scanner = new Scanner(file);
            String line = scanner.nextLine();
            System.out.println(line);
            
        } catch (FileNotFoundException e) {
            // Handle this specific exception
            System.out.println("File not found: " + e.getMessage());
            
        } finally {
            // Runs regardless: cleanup code
            System.out.println("Attempt to read file completed");
        }
    }
}
```

## Checked vs Unchecked Exceptions

**Checked exceptions** (subclasses of `Exception`) must be caught or declared with `throws`; the compiler enforces this. Common checked exceptions: `IOException`, `SQLException`, `FileNotFoundException`. **Unchecked exceptions** (subclasses of `RuntimeException`) occur at runtime and don't require explicit handling. Common unchecked exceptions: `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException`.

```java
public class ExceptionTypes {
    // Method that throws a checked exception
    public void readFile(String filename) throws FileNotFoundException {
        File file = new File(filename);
        Scanner scanner = new Scanner(file);  // throws FileNotFoundException
    }
    
    // Caller must handle checked exception
    public void callReadFile() {
        try {
            readFile("data.txt");
        } catch (FileNotFoundException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
    
    // Unchecked exception example
    public int divide(int a, int b) {
        return a / b;  // throws ArithmeticException if b is 0
    }
    
    public static void main(String[] args) {
        ExceptionTypes handler = new ExceptionTypes();
        
        // Checked: must handle
        handler.callReadFile();
        
        // Unchecked: handling is optional (but recommended)
        try {
            int result = handler.divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}
```

## Multiple Catch Blocks and Exception Hierarchy

You can catch multiple exceptions in separate `catch` blocks. Java tries them in order, so place more specific exceptions before general ones. Java 7+ allows catching multiple exceptions in a single `catch` with the pipe operator `|`.

```java
public class MultiCatchExample {
    public void processUserInput(String[] data) {
        try {
            // Multiple risky operations
            String name = data[0];         // ArrayIndexOutOfBoundsException
            int age = Integer.parseInt(name);  // NumberFormatException
            System.out.println("Name: " + name + ", Age: " + age);
            
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Missing data: " + e.getMessage());
            
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format: " + e.getMessage());
            
        } catch (Exception e) {
            // General fallback: must be last
            System.out.println("Unexpected error: " + e.getMessage());
        }
    }
    
    // Java 7+: catch multiple exceptions at once
    public void processInput(String[] data) {
        try {
            String name = data[0];
            int age = Integer.parseInt(name);
            
        } catch (ArrayIndexOutOfBoundsException | NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

## Throwing Exceptions: Creating Your Own Errors

Use the **`throw` keyword** to explicitly throw an exception. This is useful when you detect invalid conditions and want to alert callers. You can throw built-in exceptions or create custom exceptions by extending `Exception` or `RuntimeException`.

```java
public class UserValidator {
    public void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Age must be between 0 and 150");
        }
        System.out.println("Age valid: " + age);
    }
    
    public void validateEmail(String email) throws InvalidEmailException {
        if (!email.contains("@")) {
            throw new InvalidEmailException("Email must contain @");
        }
        System.out.println("Email valid: " + email);
    }
}

// Custom exception
public class InvalidEmailException extends Exception {
    public InvalidEmailException(String message) {
        super(message);
    }
}

public class ValidationDemo {
    public static void main(String[] args) {
        UserValidator validator = new UserValidator();
        
        try {
            validator.validateAge(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
        
        try {
            validator.validateEmail("invalid-email");
        } catch (InvalidEmailException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}
```

## Try-With-Resources: Automatic Resource Management

The **try-with-resources** statement (Java 7+) automatically closes resources (files, connections, streams) even if an exception occurs. Any resource implementing `AutoCloseable` can be used. This eliminates the need for explicit `finally` blocks just for cleanup.

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class TryWithResourcesExample {
    public void readFile(String filename) {
        // try-with-resources: automatically closes BufferedReader
        try (BufferedReader reader = new BufferedReader(new FileReader(filename))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("Error reading file: " + e.getMessage());
        }
        // reader is automatically closed here
    }
    
    public static void main(String[] args) {
        TryWithResourcesExample app = new TryWithResourcesExample();
        app.readFile("data.txt");
    }
}
```

| Exception Type | Checked? | When it Occurs | Examples |
|---|---|---|---|
| **Checked** | Yes, must handle | Known, predictable problems | `IOException`, `SQLException`, `FileNotFoundException` |
| **Unchecked (Runtime)** | No, optional | Logic errors, unexpected conditions | `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException` |
| **Error** | No | Serious JVM problems | `OutOfMemoryError`, `StackOverflowError` |

> **Common Mistake:** Catching `Exception` too broadly. `catch (Exception e) { }` silently swallows all errors, making debugging impossible. Catch specific exceptions instead. If you need a general fallback, log it and re-throw: `catch (Exception e) { log.error(e); throw e; }`. Also, avoid empty catch blocks — always log or handle somehow.

## Best Practices for Exception Handling

- **Catch specific exceptions**, not generic `Exception`
- **Provide meaningful error messages**: help yourself and others debug
- **Use try-with-resources** for files, connections, streams (Java 7+)
- **Don't ignore exceptions**: always log or handle them
- **Use unchecked exceptions for programming errors** (conditions callers can't fix)
- **Use checked exceptions for recoverable conditions** (callers can retry)
- **Log at the point where you handle**, not at every level
- **Clean up in `finally` blocks or try-with-resources**, not in catch blocks

## Real-World Example: Database Operation Handler

A banking system wraps database operations in try-catch-finally: the `try` block executes a transaction, `catch` blocks handle `SQLException` (database down), `DataNotFoundException` (account not found), and log each differently. The `finally` block closes the database connection. When an error occurs, the system logs it with full context (account ID, operation type), notifies the user with a user-friendly message, and maintains data integrity. By properly handling exceptions, the bank's systems stay reliable and trustworthy even when things go wrong.

=== END FILE ===

=== FILE: src/content/core-java/10-multithreading.mdx ===
## Concurrency: Running Code in Parallel

**Multithreading** allows multiple tasks to run concurrently (seemingly at the same time) within a single program. A **thread** is a lightweight process. On multi-core processors, threads truly run in parallel; on single cores, the OS switches between threads rapidly. Multithreading is essential for responsive applications, server handling multiple clients, and performing time-consuming tasks without blocking the UI.

## Creating Threads: Two Approaches

**Method 1**: Extend the **`Thread` class** and override the `run()` method. **Method 2**: Implement the **`Runnable` interface** and pass it to a `Thread` constructor. The Runnable approach is preferred because Java doesn't support multiple inheritance — implementing Runnable leaves room for extending another class.

```java
// Method 1: Extend Thread
public class MyThread extends Thread {
    private String name;
    
    public MyThread(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);  // Pause for 1 second
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

// Method 2: Implement Runnable (preferred)
public class MyRunnable implements Runnable {
    private String name;
    
    public MyRunnable(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        // Method 1: Using Thread subclass
        MyThread thread1 = new MyThread("Thread-1");
        thread1.start();  // Call start(), not run()!
        
        // Method 2: Using Runnable
        Thread thread2 = new Thread(new MyRunnable("Thread-2"));
        thread2.start();
        
        // Both threads run concurrently
        System.out.println("Main thread continues");
    }
}
```

## Thread States and Lifecycle

Threads go through several states: **New** (created, not started), **Runnable** (running or waiting to run), **Blocked** (waiting for a resource), **Waiting** (waiting for another thread), and **Terminated** (finished). Understanding these states helps you debug concurrent issues and control thread behavior.

```java
public class ThreadLifecycle {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            System.out.println("Worker thread started");
            try {
                Thread.sleep(2000);  // Simulating work
            } catch (InterruptedException e) {
                System.out.println("Worker interrupted");
            }
            System.out.println("Worker thread finished");
        });
        
        System.out.println("State before start: " + worker.getState());  // NEW
        
        worker.start();
        System.out.println("State after start: " + worker.getState());   // RUNNABLE
        
        Thread.sleep(1000);
        System.out.println("State during sleep: " + worker.getState());  // TIMED_WAITING
        
        worker.join();  // Main thread waits for worker to finish
        System.out.println("State after finish: " + worker.getState());  // TERMINATED
    }
}
```

## Thread Synchronization: Managing Shared Data

When multiple threads access the same data, race conditions occur — unpredictable results from interleaved access. Use the **`synchronized` keyword** to ensure only one thread accesses a method or block at a time. This protects shared state but can impact performance.

```java
public class Counter {
    private int count = 0;
    
    // Synchronized method: only one thread at a time
    public synchronized void increment() {
        count++;
    }
    
    public synchronized int getCount() {
        return count;
    }
    
    // Alternative: synchronized block (more fine-grained)
    public void incrementWithBlock() {
        synchronized (this) {
            count++;
        }
    }
}

public class SynchronizationDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        
        // Create 10 threads, each incrementing 1000 times
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    counter.increment();
                }
            
```


## License: unknown
https://github.com/ggupta78/bmu-java-2025/blob/22ffbdde1983c82a40b33f59c93e90a9d9d93b1c/samples/multithreading/SynchronizedMethodDemo.java

```
=== FILE: src/content/core-java/07-types-of-class.mdx ===
## Understanding Different Types of Classes

Java provides several class types beyond regular classes, each designed for specific purposes. **Static classes**, **abstract classes**, **inner classes**, **anonymous classes**, and **records** (Java 16+) solve different problems in different contexts. Knowing when and how to use each type makes your code more organized and expressive. Most code uses regular classes, but understanding these variations helps you write more elegant, efficient solutions.

## Static Nested Classes: Classes Within Classes

A **static nested class** is defined inside another class but behaves like a regular class with an important difference: it can be accessed without creating an instance of the outer class. Use static nested classes to logically group related classes and improve code organization. Static nested classes can access only static members of the outer class, not instance variables.

```java
public class OuterClass {
    private static String outerStaticMessage = "Shared message";
    private String outerInstanceMessage = "Instance-specific";
    
    // Static nested class
    public static class StaticNestedClass {
        public void display() {
            System.out.println("Static nested class");
            System.out.println(outerStaticMessage);
            // System.out.println(outerInstanceMessage);  // ERROR: can't access instance members
        }
    }
    
    public static void main(String[] args) {
        // Create static nested class without outer instance
        OuterClass.StaticNestedClass nested = new OuterClass.StaticNestedClass();
        nested.display();
    }
}
```

## Inner Classes: Nested with Access to Outer Scope

An **inner class** (non-static nested class) has full access to the outer class's members, including private ones. Inner classes are tightly coupled to an outer class instance — you must create an outer instance first. Use inner classes when the class is tightly related to the outer class and needs access to its private data.

```java
public class OuterClass {
    private String outerMessage = "Hello from outer";
    
    public class InnerClass {
        private String innerMessage = "Hello from inner";
        
        public void display() {
            System.out.println(innerMessage);
            System.out.println(outerMessage);  // Can access outer's private members
        }
    }
    
    public static void main(String[] args) {
        // Must create outer instance first
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        inner.display();
    }
}
```

## Anonymous Classes: Quick Implementations on the Fly

An **anonymous class** is a class without a name, defined and instantiated in a single expression. Use anonymous classes for simple, one-off implementations, especially when implementing interfaces or extending classes with minimal customization. They're common in event listeners, callbacks, and testing.

```java
public interface Greeting {
    void greet(String name);
}

public class AnonymousClassExample {
    public static void main(String[] args) {
        // Anonymous class implementing interface
        Greeting formalGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Good day, " + name);
            }
        };
        
        formalGreeting.greet("Alice");  // Good day, Alice
        
        // Another anonymous class with different behavior
        Greeting casualGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Hey " + name + "!");
            }
        };
        
        casualGreeting.greet("Bob");  // Hey Bob!
    }
}
```

## Records: Immutable Data Carriers (Java 16+)

**Records** are a concise way to create immutable classes that primarily carry data. A record automatically generates constructor, getters, `equals()`, `hashCode()`, and `toString()` methods. Use records for simple data holders like DTOs (Data Transfer Objects), configuration objects, or return types. Records are final and cannot be extended.

```java
// Record: compact syntax for immutable data class
public record Person(String name, int age) {
    // Automatically generates:
    // - constructor: Person(String name, int age)
    // - getters: name() and age()
    // - equals(), hashCode(), toString()
}

public class RecordExample {
    public static void main(String[] args) {
        Person person = new Person("Charlie", 28);
        
        System.out.println(person.name());   // Charlie
        System.out.println(person.age());    // 28
        System.out.println(person);          // Person[name=Charlie, age=28]
        
        Person person2 = new Person("Charlie", 28);
        System.out.println(person.equals(person2));  // true (auto-generated equals)
    }
}
```

## Enum Classes: Representing Fixed Sets of Constants

An **enum** (enumeration) is a special class representing a fixed set of constants. Enums are type-safe — the compiler catches invalid values. Use enums for fixed sets of related values like status codes, directions, colors, or days of the week. Enums can have attributes and methods.

```java
public enum Color {
    RED("FF0000"),
    GREEN("00FF00"),
    BLUE("0000FF"),
    YELLOW("FFFF00");
    
    private final String hexCode;
    
    // Constructor
    Color(String hexCode) {
        this.hexCode = hexCode;
    }
    
    public String getHexCode() {
        return hexCode;
    }
}

public class EnumExample {
    public static void main(String[] args) {
        Color selectedColor = Color.RED;
        System.out.println("Color: " + selectedColor);
        System.out.println("Hex code: " + selectedColor.getHexCode());
        
        // Iterate all values
        for (Color color : Color.values()) {
            System.out.println(color + " -> " + color.getHexCode());
        }
        
        // Type-safe: Color color = Color.PURPLE;  // ERROR: PURPLE doesn't exist
    }
}
```

| Class Type | Definition | Access | Use Case | Example |
|-----------|-----------|--------|----------|---------|
| **Regular Class** | Top-level, standalone | Via instance | General purpose | `class Dog { }` |
| **Static Nested** | Inside another class, static | Without outer instance | Logical grouping | `OuterClass.NestedClass nested = new OuterClass.NestedClass()` |
| **Inner Class** | Inside another class, non-static | Requires outer instance | Tight coupling needed | `Outer o = new Outer(); Outer.Inner i = o.new Inner()` |
| **Anonymous Class** | Unnamed, one-off | Inline instantiation | Listeners, callbacks | `new Interface() { @Override ... }` |
| **Record** | Immutable data carrier | Via auto-generated accessors | DTOs, data holders | `record Point(int x, int y)` |
| **Enum** | Fixed set of constants | Static constants | Status, fixed options | `enum Status { ACTIVE, INACTIVE }` |

> **Common Mistake:** Using inner classes when static nested classes would work. Inner classes create unnecessary dependencies on outer class instances and can cause memory leaks if the outer instance is long-lived. If your nested class doesn't need outer instance access, make it `static`. This decouples the classes and improves garbage collection.

## Best Practices for Different Class Types

- **Prefer regular classes** for most code; they're straightforward and flexible
- **Use static nested classes** to organize related classes without creating instance dependencies
- **Use inner classes only when necessary** — they increase coupling and memory usage
- **Replace anonymous classes with lambdas** (Java 8+) for simpler, cleaner code
- **Use records for data holders**: they're type-safe and reduce boilerplate
- **Use enums for fixed sets of values**: they're safer than string/int constants
- **Avoid nested classes getting too deep**: 2-3 levels is usually the limit for readability

## Real-World Example: Game Development with Mixed Class Types

A game engine uses an **outer class** `Game` managing the game state, an **inner class** `Player` tightly coupled to game logic with direct access to game variables, an **enum** `Direction` for movement (UP, DOWN, LEFT, RIGHT), and **records** `Position(int x, int y)` and `GameEvent(String type, long timestamp)` for immutable data. Anonymous classes handle button click listeners in the UI. A **static nested class** `GameConfig` holds configuration constants like difficulty levels. By choosing the right class type for each responsibility, the codebase is organized, type-safe, and maintainable.

=== END FILE ===

=== FILE: src/content/core-java/08-access-modifiers.mdx ===
## Controlling Access with Modifiers

**Access modifiers** control where code can access a class, method, or field from. Java provides four levels: `public` (accessible everywhere), `protected` (accessible in same package and subclasses), **package-private** (accessible only in same package, the default), and `private` (accessible only in the same class). Proper use of access modifiers is fundamental to encapsulation and prevents other code from misusing your classes.

## Public: Accessible from Anywhere

The **`public`** modifier means any code anywhere can access the class, method, or field. Use `public` for your main API — the interfaces others depend on. A `public` class must be in its own file with the same name. Every `public` class, method, and field is part of your code's contract; changing them later breaks other code relying on them.

```java
// File: Calculator.java
public class Calculator {
    // Public method: anyone can call this
    public int add(int a, int b) {
        return a + b;
    }
    
    public int multiply(int a, int b) {
        return a * b;
    }
}

// File: MyApp.java
public class MyApp {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        int result = calc.add(5, 3);
        System.out.println(result);  // 8 - works fine
    }
}
```

## Private: Hidden from Outside Access

The **`private`** modifier is the most restrictive — only the class itself can access it. Use `private` for implementation details you don't want others using directly. Private methods and fields give you freedom to change internal logic without breaking other code. This is the core of encapsulation.

```java
public class BankAccount {
    private double balance;  // Private: others can't access directly
    private String accountNumber;
    
    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }
    
    // Private method: internal helper, not part of public API
    private void validateAmount(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
    }
    
    // Public method: controlled access to balance
    public double getBalance() {
        return balance;
    }
    
    public void deposit(double amount) {
        validateAmount(amount);  // Call private helper
        balance += amount;
    }
    
    public void withdraw(double amount) {
        validateAmount(amount);
        if (amount > balance) {
            throw new IllegalArgumentException("Insufficient funds");
        }
        balance -= amount;
    }
}
```

## Protected: For Subclasses and Same Package

The **`protected`** modifier allows access from the same package and from any subclass, even if the subclass is in a different package. Use `protected` for methods and fields meant for subclasses to override or use. It's less restrictive than private but more controlled than public.

```java
public class Animal {
    protected String name;  // Protected: subclasses can access
    protected int age;
    
    protected void makeSound() {  // Protected: subclasses can override
        System.out.println(name + " makes a sound");
    }
}

public class Dog extends Animal {
    public Dog(String name, int age) {
        this.name = name;  // Can access protected from parent
        this.age = age;
    }
    
    @Override
    protected void makeSound() {  // Override protected method
        System.out.println(name + " barks");
    }
}
```

## Package-Private: Default Access Within a Package

When you don't specify any modifier (the default), a class or member is **package-private** — accessible only within its package. This is useful for internal classes you don't want exposed publicly. Use package-private for implementation details within a package.

```java
// File: com/example/database/Database.java
package com.example.database;

// No modifier = package-private, can't be used outside this package
class DatabaseConnection {  // package-private class
    void connect() {
        System.out.println("Connecting to database");
    }
}

// File: com/example/database/UserRepository.java
package com.example.database;

public class UserRepository {  // public class
    private DatabaseConnection connection;  // package-private class
    
    void getUser(int id) {  // package-private method
        connection.connect();  // Can access within package
    }
}

// File: com/example/Main.java
package com.example;

public class Main {
    public static void main(String[] args) {
        // UserRepository repo = new UserRepository();  // OK: public class
        // DatabaseConnection conn = new DatabaseConnection();  // ERROR: not accessible
    }
}
```

| Modifier | Same Class | Same Package | Subclass (Different Package) | Outside Package |
|----------|-----------|--------------|------|----------|
| `private` | ✓ | ✗ | ✗ | ✗ |
| (package-private) | ✓ | ✓ | ✗ | ✗ |
| `protected` | ✓ | ✓ | ✓ | ✗ |
| `public` | ✓ | ✓ | ✓ | ✓ |

## Access Modifier Rules and Restrictions

Every class member must have an access level. For **classes**, you can use only `public` or package-private (default). For **methods and fields**, you can use all four. Nested classes can use all four. A public class's public methods cannot return or accept private inner classes as parameters — that would violate access rules. Plan your API carefully: exposing something as public is hard to take back.

```java
public class APIDesign {
    // Good: private implementation class
    private static class InternalProcessor {
        void process() { }
    }
    
    // Good: public interface/method is the contract
    public void doWork() {
        InternalProcessor processor = new InternalProcessor();
        processor.process();
    }
}

// Client code sees only the public method, not the internal implementation
class ClientCode {
    public static void main(String[] args) {
        APIDesign api = new APIDesign();
        api.doWork();  // Only this is accessible
    }
}
```

> **Common Mistake:** Making everything public for convenience. It seems easier now ("they might need it"), but pollutes your API and locks you into backward compatibility. Future changes risk breaking client code. Be conservative: start `private`, expose as `protected` or `public` only when needed. You can always loosen restrictions later, but tightening them breaks existing code.

## Best Practices for Access Modifiers

- **Make fields `private` by default**: expose through getters/setters only if needed
- **Make methods `public` only if they're part of your intended API**
- **Use `protected` for methods subclasses should override**: not for random access
- **Prefer package-private for internal implementation classes**: keeps public API small
- **A public class should have few public members**: reduces coupling and surface area
- **Follow the principle of least privilege**: give minimum access needed
- **Document why access levels were chosen**: helps maintainers understand intent

## Real-World Example: E-Commerce Library

A payment processing library has a `public` `PaymentProcessor` class with a `public` `processPayment()` method as its API. Internally, it uses package-private `PaymentValidator`, `EncryptionHandler`, and `DatabaseConnector` classes hidden from users. Fields like `apiKey` and `database` are `private` with no getters — completely hidden. Protected methods in a `public` abstract class `PaymentGateway` allow payment providers (customers' subclasses) to implement their own gateways. By carefully controlling visibility, the library's authors can refactor internals, fix bugs, and optimize without breaking client code that depends only on the public API.

=== END FILE ===

=== FILE: src/content/core-java/09-exception-handling.mdx ===
## Understanding Exceptions and Error Handling

An **exception** is an event that disrupts normal program flow — like trying to divide by zero, accessing a null object, or opening a missing file. **Exception handling** lets you detect these problems and respond gracefully instead of crashing. Java's exception system separates error handling code from business logic, making programs more robust and readable. Proper exception handling is essential for production code.

## Try-Catch-Finally: The Basics

Use a **`try` block** to wrap code that might throw an exception. A **`catch` block** handles the exception if one occurs. A **`finally` block** (optional) runs whether an exception occurred or not — use it for cleanup. This structure lets you separate risky code from error handling.

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ExceptionHandling {
    public static void main(String[] args) {
        try {
            // Risky code that might throw an exception
            File file = new File("nonexistent.txt");
            Scanner scanner = new Scanner(file);
            String line = scanner.nextLine();
            System.out.println(line);
            
        } catch (FileNotFoundException e) {
            // Handle this specific exception
            System.out.println("File not found: " + e.getMessage());
            
        } finally {
            // Runs regardless: cleanup code
            System.out.println("Attempt to read file completed");
        }
    }
}
```

## Checked vs Unchecked Exceptions

**Checked exceptions** (subclasses of `Exception`) must be caught or declared with `throws`; the compiler enforces this. Common checked exceptions: `IOException`, `SQLException`, `FileNotFoundException`. **Unchecked exceptions** (subclasses of `RuntimeException`) occur at runtime and don't require explicit handling. Common unchecked exceptions: `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException`.

```java
public class ExceptionTypes {
    // Method that throws a checked exception
    public void readFile(String filename) throws FileNotFoundException {
        File file = new File(filename);
        Scanner scanner = new Scanner(file);  // throws FileNotFoundException
    }
    
    // Caller must handle checked exception
    public void callReadFile() {
        try {
            readFile("data.txt");
        } catch (FileNotFoundException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
    
    // Unchecked exception example
    public int divide(int a, int b) {
        return a / b;  // throws ArithmeticException if b is 0
    }
    
    public static void main(String[] args) {
        ExceptionTypes handler = new ExceptionTypes();
        
        // Checked: must handle
        handler.callReadFile();
        
        // Unchecked: handling is optional (but recommended)
        try {
            int result = handler.divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}
```

## Multiple Catch Blocks and Exception Hierarchy

You can catch multiple exceptions in separate `catch` blocks. Java tries them in order, so place more specific exceptions before general ones. Java 7+ allows catching multiple exceptions in a single `catch` with the pipe operator `|`.

```java
public class MultiCatchExample {
    public void processUserInput(String[] data) {
        try {
            // Multiple risky operations
            String name = data[0];         // ArrayIndexOutOfBoundsException
            int age = Integer.parseInt(name);  // NumberFormatException
            System.out.println("Name: " + name + ", Age: " + age);
            
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Missing data: " + e.getMessage());
            
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format: " + e.getMessage());
            
        } catch (Exception e) {
            // General fallback: must be last
            System.out.println("Unexpected error: " + e.getMessage());
        }
    }
    
    // Java 7+: catch multiple exceptions at once
    public void processInput(String[] data) {
        try {
            String name = data[0];
            int age = Integer.parseInt(name);
            
        } catch (ArrayIndexOutOfBoundsException | NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

## Throwing Exceptions: Creating Your Own Errors

Use the **`throw` keyword** to explicitly throw an exception. This is useful when you detect invalid conditions and want to alert callers. You can throw built-in exceptions or create custom exceptions by extending `Exception` or `RuntimeException`.

```java
public class UserValidator {
    public void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Age must be between 0 and 150");
        }
        System.out.println("Age valid: " + age);
    }
    
    public void validateEmail(String email) throws InvalidEmailException {
        if (!email.contains("@")) {
            throw new InvalidEmailException("Email must contain @");
        }
        System.out.println("Email valid: " + email);
    }
}

// Custom exception
public class InvalidEmailException extends Exception {
    public InvalidEmailException(String message) {
        super(message);
    }
}

public class ValidationDemo {
    public static void main(String[] args) {
        UserValidator validator = new UserValidator();
        
        try {
            validator.validateAge(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
        
        try {
            validator.validateEmail("invalid-email");
        } catch (InvalidEmailException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}
```

## Try-With-Resources: Automatic Resource Management

The **try-with-resources** statement (Java 7+) automatically closes resources (files, connections, streams) even if an exception occurs. Any resource implementing `AutoCloseable` can be used. This eliminates the need for explicit `finally` blocks just for cleanup.

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class TryWithResourcesExample {
    public void readFile(String filename) {
        // try-with-resources: automatically closes BufferedReader
        try (BufferedReader reader = new BufferedReader(new FileReader(filename))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("Error reading file: " + e.getMessage());
        }
        // reader is automatically closed here
    }
    
    public static void main(String[] args) {
        TryWithResourcesExample app = new TryWithResourcesExample();
        app.readFile("data.txt");
    }
}
```

| Exception Type | Checked? | When it Occurs | Examples |
|---|---|---|---|
| **Checked** | Yes, must handle | Known, predictable problems | `IOException`, `SQLException`, `FileNotFoundException` |
| **Unchecked (Runtime)** | No, optional | Logic errors, unexpected conditions | `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException` |
| **Error** | No | Serious JVM problems | `OutOfMemoryError`, `StackOverflowError` |

> **Common Mistake:** Catching `Exception` too broadly. `catch (Exception e) { }` silently swallows all errors, making debugging impossible. Catch specific exceptions instead. If you need a general fallback, log it and re-throw: `catch (Exception e) { log.error(e); throw e; }`. Also, avoid empty catch blocks — always log or handle somehow.

## Best Practices for Exception Handling

- **Catch specific exceptions**, not generic `Exception`
- **Provide meaningful error messages**: help yourself and others debug
- **Use try-with-resources** for files, connections, streams (Java 7+)
- **Don't ignore exceptions**: always log or handle them
- **Use unchecked exceptions for programming errors** (conditions callers can't fix)
- **Use checked exceptions for recoverable conditions** (callers can retry)
- **Log at the point where you handle**, not at every level
- **Clean up in `finally` blocks or try-with-resources**, not in catch blocks

## Real-World Example: Database Operation Handler

A banking system wraps database operations in try-catch-finally: the `try` block executes a transaction, `catch` blocks handle `SQLException` (database down), `DataNotFoundException` (account not found), and log each differently. The `finally` block closes the database connection. When an error occurs, the system logs it with full context (account ID, operation type), notifies the user with a user-friendly message, and maintains data integrity. By properly handling exceptions, the bank's systems stay reliable and trustworthy even when things go wrong.

=== END FILE ===

=== FILE: src/content/core-java/10-multithreading.mdx ===
## Concurrency: Running Code in Parallel

**Multithreading** allows multiple tasks to run concurrently (seemingly at the same time) within a single program. A **thread** is a lightweight process. On multi-core processors, threads truly run in parallel; on single cores, the OS switches between threads rapidly. Multithreading is essential for responsive applications, server handling multiple clients, and performing time-consuming tasks without blocking the UI.

## Creating Threads: Two Approaches

**Method 1**: Extend the **`Thread` class** and override the `run()` method. **Method 2**: Implement the **`Runnable` interface** and pass it to a `Thread` constructor. The Runnable approach is preferred because Java doesn't support multiple inheritance — implementing Runnable leaves room for extending another class.

```java
// Method 1: Extend Thread
public class MyThread extends Thread {
    private String name;
    
    public MyThread(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);  // Pause for 1 second
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

// Method 2: Implement Runnable (preferred)
public class MyRunnable implements Runnable {
    private String name;
    
    public MyRunnable(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        // Method 1: Using Thread subclass
        MyThread thread1 = new MyThread("Thread-1");
        thread1.start();  // Call start(), not run()!
        
        // Method 2: Using Runnable
        Thread thread2 = new Thread(new MyRunnable("Thread-2"));
        thread2.start();
        
        // Both threads run concurrently
        System.out.println("Main thread continues");
    }
}
```

## Thread States and Lifecycle

Threads go through several states: **New** (created, not started), **Runnable** (running or waiting to run), **Blocked** (waiting for a resource), **Waiting** (waiting for another thread), and **Terminated** (finished). Understanding these states helps you debug concurrent issues and control thread behavior.

```java
public class ThreadLifecycle {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            System.out.println("Worker thread started");
            try {
                Thread.sleep(2000);  // Simulating work
            } catch (InterruptedException e) {
                System.out.println("Worker interrupted");
            }
            System.out.println("Worker thread finished");
        });
        
        System.out.println("State before start: " + worker.getState());  // NEW
        
        worker.start();
        System.out.println("State after start: " + worker.getState());   // RUNNABLE
        
        Thread.sleep(1000);
        System.out.println("State during sleep: " + worker.getState());  // TIMED_WAITING
        
        worker.join();  // Main thread waits for worker to finish
        System.out.println("State after finish: " + worker.getState());  // TERMINATED
    }
}
```

## Thread Synchronization: Managing Shared Data

When multiple threads access the same data, race conditions occur — unpredictable results from interleaved access. Use the **`synchronized` keyword** to ensure only one thread accesses a method or block at a time. This protects shared state but can impact performance.

```java
public class Counter {
    private int count = 0;
    
    // Synchronized method: only one thread at a time
    public synchronized void increment() {
        count++;
    }
    
    public synchronized int getCount() {
        return count;
    }
    
    // Alternative: synchronized block (more fine-grained)
    public void incrementWithBlock() {
        synchronized (this) {
            count++;
        }
    }
}

public class SynchronizationDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        
        // Create 10 threads, each incrementing 1000 times
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    counter.increment();
                }
            });
            threads[i].start();
        }
        
        // Wait for all threads to finish
        for (Thread thread : threads) {
            thread.join();
        }
        
        System
```


## License: unknown
https://github.com/Giddy202/CodePathAcademy/blob/d5743461342c7d034487136c29d77b8a995bfd87/CodePathAcademy/kidzcode/public/java-5-topic-3.md

```
=== FILE: src/content/core-java/07-types-of-class.mdx ===
## Understanding Different Types of Classes

Java provides several class types beyond regular classes, each designed for specific purposes. **Static classes**, **abstract classes**, **inner classes**, **anonymous classes**, and **records** (Java 16+) solve different problems in different contexts. Knowing when and how to use each type makes your code more organized and expressive. Most code uses regular classes, but understanding these variations helps you write more elegant, efficient solutions.

## Static Nested Classes: Classes Within Classes

A **static nested class** is defined inside another class but behaves like a regular class with an important difference: it can be accessed without creating an instance of the outer class. Use static nested classes to logically group related classes and improve code organization. Static nested classes can access only static members of the outer class, not instance variables.

```java
public class OuterClass {
    private static String outerStaticMessage = "Shared message";
    private String outerInstanceMessage = "Instance-specific";
    
    // Static nested class
    public static class StaticNestedClass {
        public void display() {
            System.out.println("Static nested class");
            System.out.println(outerStaticMessage);
            // System.out.println(outerInstanceMessage);  // ERROR: can't access instance members
        }
    }
    
    public static void main(String[] args) {
        // Create static nested class without outer instance
        OuterClass.StaticNestedClass nested = new OuterClass.StaticNestedClass();
        nested.display();
    }
}
```

## Inner Classes: Nested with Access to Outer Scope

An **inner class** (non-static nested class) has full access to the outer class's members, including private ones. Inner classes are tightly coupled to an outer class instance — you must create an outer instance first. Use inner classes when the class is tightly related to the outer class and needs access to its private data.

```java
public class OuterClass {
    private String outerMessage = "Hello from outer";
    
    public class InnerClass {
        private String innerMessage = "Hello from inner";
        
        public void display() {
            System.out.println(innerMessage);
            System.out.println(outerMessage);  // Can access outer's private members
        }
    }
    
    public static void main(String[] args) {
        // Must create outer instance first
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        inner.display();
    }
}
```

## Anonymous Classes: Quick Implementations on the Fly

An **anonymous class** is a class without a name, defined and instantiated in a single expression. Use anonymous classes for simple, one-off implementations, especially when implementing interfaces or extending classes with minimal customization. They're common in event listeners, callbacks, and testing.

```java
public interface Greeting {
    void greet(String name);
}

public class AnonymousClassExample {
    public static void main(String[] args) {
        // Anonymous class implementing interface
        Greeting formalGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Good day, " + name);
            }
        };
        
        formalGreeting.greet("Alice");  // Good day, Alice
        
        // Another anonymous class with different behavior
        Greeting casualGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Hey " + name + "!");
            }
        };
        
        casualGreeting.greet("Bob");  // Hey Bob!
    }
}
```

## Records: Immutable Data Carriers (Java 16+)

**Records** are a concise way to create immutable classes that primarily carry data. A record automatically generates constructor, getters, `equals()`, `hashCode()`, and `toString()` methods. Use records for simple data holders like DTOs (Data Transfer Objects), configuration objects, or return types. Records are final and cannot be extended.

```java
// Record: compact syntax for immutable data class
public record Person(String name, int age) {
    // Automatically generates:
    // - constructor: Person(String name, int age)
    // - getters: name() and age()
    // - equals(), hashCode(), toString()
}

public class RecordExample {
    public static void main(String[] args) {
        Person person = new Person("Charlie", 28);
        
        System.out.println(person.name());   // Charlie
        System.out.println(person.age());    // 28
        System.out.println(person);          // Person[name=Charlie, age=28]
        
        Person person2 = new Person("Charlie", 28);
        System.out.println(person.equals(person2));  // true (auto-generated equals)
    }
}
```

## Enum Classes: Representing Fixed Sets of Constants

An **enum** (enumeration) is a special class representing a fixed set of constants. Enums are type-safe — the compiler catches invalid values. Use enums for fixed sets of related values like status codes, directions, colors, or days of the week. Enums can have attributes and methods.

```java
public enum Color {
    RED("FF0000"),
    GREEN("00FF00"),
    BLUE("0000FF"),
    YELLOW("FFFF00");
    
    private final String hexCode;
    
    // Constructor
    Color(String hexCode) {
        this.hexCode = hexCode;
    }
    
    public String getHexCode() {
        return hexCode;
    }
}

public class EnumExample {
    public static void main(String[] args) {
        Color selectedColor = Color.RED;
        System.out.println("Color: " + selectedColor);
        System.out.println("Hex code: " + selectedColor.getHexCode());
        
        // Iterate all values
        for (Color color : Color.values()) {
            System.out.println(color + " -> " + color.getHexCode());
        }
        
        // Type-safe: Color color = Color.PURPLE;  // ERROR: PURPLE doesn't exist
    }
}
```

| Class Type | Definition | Access | Use Case | Example |
|-----------|-----------|--------|----------|---------|
| **Regular Class** | Top-level, standalone | Via instance | General purpose | `class Dog { }` |
| **Static Nested** | Inside another class, static | Without outer instance | Logical grouping | `OuterClass.NestedClass nested = new OuterClass.NestedClass()` |
| **Inner Class** | Inside another class, non-static | Requires outer instance | Tight coupling needed | `Outer o = new Outer(); Outer.Inner i = o.new Inner()` |
| **Anonymous Class** | Unnamed, one-off | Inline instantiation | Listeners, callbacks | `new Interface() { @Override ... }` |
| **Record** | Immutable data carrier | Via auto-generated accessors | DTOs, data holders | `record Point(int x, int y)` |
| **Enum** | Fixed set of constants | Static constants | Status, fixed options | `enum Status { ACTIVE, INACTIVE }` |

> **Common Mistake:** Using inner classes when static nested classes would work. Inner classes create unnecessary dependencies on outer class instances and can cause memory leaks if the outer instance is long-lived. If your nested class doesn't need outer instance access, make it `static`. This decouples the classes and improves garbage collection.

## Best Practices for Different Class Types

- **Prefer regular classes** for most code; they're straightforward and flexible
- **Use static nested classes** to organize related classes without creating instance dependencies
- **Use inner classes only when necessary** — they increase coupling and memory usage
- **Replace anonymous classes with lambdas** (Java 8+) for simpler, cleaner code
- **Use records for data holders**: they're type-safe and reduce boilerplate
- **Use enums for fixed sets of values**: they're safer than string/int constants
- **Avoid nested classes getting too deep**: 2-3 levels is usually the limit for readability

## Real-World Example: Game Development with Mixed Class Types

A game engine uses an **outer class** `Game` managing the game state, an **inner class** `Player` tightly coupled to game logic with direct access to game variables, an **enum** `Direction` for movement (UP, DOWN, LEFT, RIGHT), and **records** `Position(int x, int y)` and `GameEvent(String type, long timestamp)` for immutable data. Anonymous classes handle button click listeners in the UI. A **static nested class** `GameConfig` holds configuration constants like difficulty levels. By choosing the right class type for each responsibility, the codebase is organized, type-safe, and maintainable.

=== END FILE ===

=== FILE: src/content/core-java/08-access-modifiers.mdx ===
## Controlling Access with Modifiers

**Access modifiers** control where code can access a class, method, or field from. Java provides four levels: `public` (accessible everywhere), `protected` (accessible in same package and subclasses), **package-private** (accessible only in same package, the default), and `private` (accessible only in the same class). Proper use of access modifiers is fundamental to encapsulation and prevents other code from misusing your classes.

## Public: Accessible from Anywhere

The **`public`** modifier means any code anywhere can access the class, method, or field. Use `public` for your main API — the interfaces others depend on. A `public` class must be in its own file with the same name. Every `public` class, method, and field is part of your code's contract; changing them later breaks other code relying on them.

```java
// File: Calculator.java
public class Calculator {
    // Public method: anyone can call this
    public int add(int a, int b) {
        return a + b;
    }
    
    public int multiply(int a, int b) {
        return a * b;
    }
}

// File: MyApp.java
public class MyApp {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        int result = calc.add(5, 3);
        System.out.println(result);  // 8 - works fine
    }
}
```

## Private: Hidden from Outside Access

The **`private`** modifier is the most restrictive — only the class itself can access it. Use `private` for implementation details you don't want others using directly. Private methods and fields give you freedom to change internal logic without breaking other code. This is the core of encapsulation.

```java
public class BankAccount {
    private double balance;  // Private: others can't access directly
    private String accountNumber;
    
    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }
    
    // Private method: internal helper, not part of public API
    private void validateAmount(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
    }
    
    // Public method: controlled access to balance
    public double getBalance() {
        return balance;
    }
    
    public void deposit(double amount) {
        validateAmount(amount);  // Call private helper
        balance += amount;
    }
    
    public void withdraw(double amount) {
        validateAmount(amount);
        if (amount > balance) {
            throw new IllegalArgumentException("Insufficient funds");
        }
        balance -= amount;
    }
}
```

## Protected: For Subclasses and Same Package

The **`protected`** modifier allows access from the same package and from any subclass, even if the subclass is in a different package. Use `protected` for methods and fields meant for subclasses to override or use. It's less restrictive than private but more controlled than public.

```java
public class Animal {
    protected String name;  // Protected: subclasses can access
    protected int age;
    
    protected void makeSound() {  // Protected: subclasses can override
        System.out.println(name + " makes a sound");
    }
}

public class Dog extends Animal {
    public Dog(String name, int age) {
        this.name = name;  // Can access protected from parent
        this.age = age;
    }
    
    @Override
    protected void makeSound() {  // Override protected method
        System.out.println(name + " barks");
    }
}
```

## Package-Private: Default Access Within a Package

When you don't specify any modifier (the default), a class or member is **package-private** — accessible only within its package. This is useful for internal classes you don't want exposed publicly. Use package-private for implementation details within a package.

```java
// File: com/example/database/Database.java
package com.example.database;

// No modifier = package-private, can't be used outside this package
class DatabaseConnection {  // package-private class
    void connect() {
        System.out.println("Connecting to database");
    }
}

// File: com/example/database/UserRepository.java
package com.example.database;

public class UserRepository {  // public class
    private DatabaseConnection connection;  // package-private class
    
    void getUser(int id) {  // package-private method
        connection.connect();  // Can access within package
    }
}

// File: com/example/Main.java
package com.example;

public class Main {
    public static void main(String[] args) {
        // UserRepository repo = new UserRepository();  // OK: public class
        // DatabaseConnection conn = new DatabaseConnection();  // ERROR: not accessible
    }
}
```

| Modifier | Same Class | Same Package | Subclass (Different Package) | Outside Package |
|----------|-----------|--------------|------|----------|
| `private` | ✓ | ✗ | ✗ | ✗ |
| (package-private) | ✓ | ✓ | ✗ | ✗ |
| `protected` | ✓ | ✓ | ✓ | ✗ |
| `public` | ✓ | ✓ | ✓ | ✓ |

## Access Modifier Rules and Restrictions

Every class member must have an access level. For **classes**, you can use only `public` or package-private (default). For **methods and fields**, you can use all four. Nested classes can use all four. A public class's public methods cannot return or accept private inner classes as parameters — that would violate access rules. Plan your API carefully: exposing something as public is hard to take back.

```java
public class APIDesign {
    // Good: private implementation class
    private static class InternalProcessor {
        void process() { }
    }
    
    // Good: public interface/method is the contract
    public void doWork() {
        InternalProcessor processor = new InternalProcessor();
        processor.process();
    }
}

// Client code sees only the public method, not the internal implementation
class ClientCode {
    public static void main(String[] args) {
        APIDesign api = new APIDesign();
        api.doWork();  // Only this is accessible
    }
}
```

> **Common Mistake:** Making everything public for convenience. It seems easier now ("they might need it"), but pollutes your API and locks you into backward compatibility. Future changes risk breaking client code. Be conservative: start `private`, expose as `protected` or `public` only when needed. You can always loosen restrictions later, but tightening them breaks existing code.

## Best Practices for Access Modifiers

- **Make fields `private` by default**: expose through getters/setters only if needed
- **Make methods `public` only if they're part of your intended API**
- **Use `protected` for methods subclasses should override**: not for random access
- **Prefer package-private for internal implementation classes**: keeps public API small
- **A public class should have few public members**: reduces coupling and surface area
- **Follow the principle of least privilege**: give minimum access needed
- **Document why access levels were chosen**: helps maintainers understand intent

## Real-World Example: E-Commerce Library

A payment processing library has a `public` `PaymentProcessor` class with a `public` `processPayment()` method as its API. Internally, it uses package-private `PaymentValidator`, `EncryptionHandler`, and `DatabaseConnector` classes hidden from users. Fields like `apiKey` and `database` are `private` with no getters — completely hidden. Protected methods in a `public` abstract class `PaymentGateway` allow payment providers (customers' subclasses) to implement their own gateways. By carefully controlling visibility, the library's authors can refactor internals, fix bugs, and optimize without breaking client code that depends only on the public API.

=== END FILE ===

=== FILE: src/content/core-java/09-exception-handling.mdx ===
## Understanding Exceptions and Error Handling

An **exception** is an event that disrupts normal program flow — like trying to divide by zero, accessing a null object, or opening a missing file. **Exception handling** lets you detect these problems and respond gracefully instead of crashing. Java's exception system separates error handling code from business logic, making programs more robust and readable. Proper exception handling is essential for production code.

## Try-Catch-Finally: The Basics

Use a **`try` block** to wrap code that might throw an exception. A **`catch` block** handles the exception if one occurs. A **`finally` block** (optional) runs whether an exception occurred or not — use it for cleanup. This structure lets you separate risky code from error handling.

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ExceptionHandling {
    public static void main(String[] args) {
        try {
            // Risky code that might throw an exception
            File file = new File("nonexistent.txt");
            Scanner scanner = new Scanner(file);
            String line = scanner.nextLine();
            System.out.println(line);
            
        } catch (FileNotFoundException e) {
            // Handle this specific exception
            System.out.println("File not found: " + e.getMessage());
            
        } finally {
            // Runs regardless: cleanup code
            System.out.println("Attempt to read file completed");
        }
    }
}
```

## Checked vs Unchecked Exceptions

**Checked exceptions** (subclasses of `Exception`) must be caught or declared with `throws`; the compiler enforces this. Common checked exceptions: `IOException`, `SQLException`, `FileNotFoundException`. **Unchecked exceptions** (subclasses of `RuntimeException`) occur at runtime and don't require explicit handling. Common unchecked exceptions: `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException`.

```java
public class ExceptionTypes {
    // Method that throws a checked exception
    public void readFile(String filename) throws FileNotFoundException {
        File file = new File(filename);
        Scanner scanner = new Scanner(file);  // throws FileNotFoundException
    }
    
    // Caller must handle checked exception
    public void callReadFile() {
        try {
            readFile("data.txt");
        } catch (FileNotFoundException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
    
    // Unchecked exception example
    public int divide(int a, int b) {
        return a / b;  // throws ArithmeticException if b is 0
    }
    
    public static void main(String[] args) {
        ExceptionTypes handler = new ExceptionTypes();
        
        // Checked: must handle
        handler.callReadFile();
        
        // Unchecked: handling is optional (but recommended)
        try {
            int result = handler.divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}
```

## Multiple Catch Blocks and Exception Hierarchy

You can catch multiple exceptions in separate `catch` blocks. Java tries them in order, so place more specific exceptions before general ones. Java 7+ allows catching multiple exceptions in a single `catch` with the pipe operator `|`.

```java
public class MultiCatchExample {
    public void processUserInput(String[] data) {
        try {
            // Multiple risky operations
            String name = data[0];         // ArrayIndexOutOfBoundsException
            int age = Integer.parseInt(name);  // NumberFormatException
            System.out.println("Name: " + name + ", Age: " + age);
            
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Missing data: " + e.getMessage());
            
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format: " + e.getMessage());
            
        } catch (Exception e) {
            // General fallback: must be last
            System.out.println("Unexpected error: " + e.getMessage());
        }
    }
    
    // Java 7+: catch multiple exceptions at once
    public void processInput(String[] data) {
        try {
            String name = data[0];
            int age = Integer.parseInt(name);
            
        } catch (ArrayIndexOutOfBoundsException | NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

## Throwing Exceptions: Creating Your Own Errors

Use the **`throw` keyword** to explicitly throw an exception. This is useful when you detect invalid conditions and want to alert callers. You can throw built-in exceptions or create custom exceptions by extending `Exception` or `RuntimeException`.

```java
public class UserValidator {
    public void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Age must be between 0 and 150");
        }
        System.out.println("Age valid: " + age);
    }
    
    public void validateEmail(String email) throws InvalidEmailException {
        if (!email.contains("@")) {
            throw new InvalidEmailException("Email must contain @");
        }
        System.out.println("Email valid: " + email);
    }
}

// Custom exception
public class InvalidEmailException extends Exception {
    public InvalidEmailException(String message) {
        super(message);
    }
}

public class ValidationDemo {
    public static void main(String[] args) {
        UserValidator validator = new UserValidator();
        
        try {
            validator.validateAge(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
        
        try {
            validator.validateEmail("invalid-email");
        } catch (InvalidEmailException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}
```

## Try-With-Resources: Automatic Resource Management

The **try-with-resources** statement (Java 7+) automatically closes resources (files, connections, streams) even if an exception occurs. Any resource implementing `AutoCloseable` can be used. This eliminates the need for explicit `finally` blocks just for cleanup.

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class TryWithResourcesExample {
    public void readFile(String filename) {
        // try-with-resources: automatically closes BufferedReader
        try (BufferedReader reader = new BufferedReader(new FileReader(filename))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("Error reading file: " + e.getMessage());
        }
        // reader is automatically closed here
    }
    
    public static void main(String[] args) {
        TryWithResourcesExample app = new TryWithResourcesExample();
        app.readFile("data.txt");
    }
}
```

| Exception Type | Checked? | When it Occurs | Examples |
|---|---|---|---|
| **Checked** | Yes, must handle | Known, predictable problems | `IOException`, `SQLException`, `FileNotFoundException` |
| **Unchecked (Runtime)** | No, optional | Logic errors, unexpected conditions | `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException` |
| **Error** | No | Serious JVM problems | `OutOfMemoryError`, `StackOverflowError` |

> **Common Mistake:** Catching `Exception` too broadly. `catch (Exception e) { }` silently swallows all errors, making debugging impossible. Catch specific exceptions instead. If you need a general fallback, log it and re-throw: `catch (Exception e) { log.error(e); throw e; }`. Also, avoid empty catch blocks — always log or handle somehow.

## Best Practices for Exception Handling

- **Catch specific exceptions**, not generic `Exception`
- **Provide meaningful error messages**: help yourself and others debug
- **Use try-with-resources** for files, connections, streams (Java 7+)
- **Don't ignore exceptions**: always log or handle them
- **Use unchecked exceptions for programming errors** (conditions callers can't fix)
- **Use checked exceptions for recoverable conditions** (callers can retry)
- **Log at the point where you handle**, not at every level
- **Clean up in `finally` blocks or try-with-resources**, not in catch blocks

## Real-World Example: Database Operation Handler

A banking system wraps database operations in try-catch-finally: the `try` block executes a transaction, `catch` blocks handle `SQLException` (database down), `DataNotFoundException` (account not found), and log each differently. The `finally` block closes the database connection. When an error occurs, the system logs it with full context (account ID, operation type), notifies the user with a user-friendly message, and maintains data integrity. By properly handling exceptions, the bank's systems stay reliable and trustworthy even when things go wrong.

=== END FILE ===

=== FILE: src/content/core-java/10-multithreading.mdx ===
## Concurrency: Running Code in Parallel

**Multithreading** allows multiple tasks to run concurrently (seemingly at the same time) within a single program. A **thread** is a lightweight process. On multi-core processors, threads truly run in parallel; on single cores, the OS switches between threads rapidly. Multithreading is essential for responsive applications, server handling multiple clients, and performing time-consuming tasks without blocking the UI.

## Creating Threads: Two Approaches

**Method 1**: Extend the **`Thread` class** and override the `run()` method. **Method 2**: Implement the **`Runnable` interface** and pass it to a `Thread` constructor. The Runnable approach is preferred because Java doesn't support multiple inheritance — implementing Runnable leaves room for extending another class.

```java
// Method 1: Extend Thread
public class MyThread extends Thread {
    private String name;
    
    public MyThread(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);  // Pause for 1 second
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

// Method 2: Implement Runnable (preferred)
public class MyRunnable implements Runnable {
    private String name;
    
    public MyRunnable(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        // Method 1: Using Thread subclass
        MyThread thread1 = new MyThread("Thread-1");
        thread1.start();  // Call start(), not run()!
        
        // Method 2: Using Runnable
        Thread thread2 = new Thread(new MyRunnable("Thread-2"));
        thread2.start();
        
        // Both threads run concurrently
        System.out.println("Main thread continues");
    }
}
```

## Thread States and Lifecycle

Threads go through several states: **New** (created, not started), **Runnable** (running or waiting to run), **Blocked** (waiting for a resource), **Waiting** (waiting for another thread), and **Terminated** (finished). Understanding these states helps you debug concurrent issues and control thread behavior.

```java
public class ThreadLifecycle {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            System.out.println("Worker thread started");
            try {
                Thread.sleep(2000);  // Simulating work
            } catch (InterruptedException e) {
                System.out.println("Worker interrupted");
            }
            System.out.println("Worker thread finished");
        });
        
        System.out.println("State before start: " + worker.getState());  // NEW
        
        worker.start();
        System.out.println("State after start: " + worker.getState());   // RUNNABLE
        
        Thread.sleep(1000);
        System.out.println("State during sleep: " + worker.getState());  // TIMED_WAITING
        
        worker.join();  // Main thread waits for worker to finish
        System.out.println("State after finish: " + worker.getState());  // TERMINATED
    }
}
```

## Thread Synchronization: Managing Shared Data

When multiple threads access the same data, race conditions occur — unpredictable results from interleaved access. Use the **`synchronized` keyword** to ensure only one thread accesses a method or block at a time. This protects shared state but can impact performance.

```java
public class Counter {
    private int count = 0;
    
    // Synchronized method: only one thread at a time
    public synchronized void increment() {
        count++;
    }
    
    public synchronized int getCount() {
        return count;
    }
    
    // Alternative: synchronized block (more fine-grained)
    public void incrementWithBlock() {
        synchronized (this) {
            count++;
        }
    }
}

public class SynchronizationDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        
        // Create 10 threads, each incrementing 1000 times
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    counter.increment();
                }
            });
            threads[i].start();
        }
        
        // Wait for all threads to finish
        for (Thread thread : threads) {
            thread.join();
        }
        
        System
```


## License: unknown
https://github.com/Giddy202/CodePathAcademy/blob/d5743461342c7d034487136c29d77b8a995bfd87/CodePathAcademy/kidzcode/public/java-5-topic-3.md

```
=== FILE: src/content/core-java/07-types-of-class.mdx ===
## Understanding Different Types of Classes

Java provides several class types beyond regular classes, each designed for specific purposes. **Static classes**, **abstract classes**, **inner classes**, **anonymous classes**, and **records** (Java 16+) solve different problems in different contexts. Knowing when and how to use each type makes your code more organized and expressive. Most code uses regular classes, but understanding these variations helps you write more elegant, efficient solutions.

## Static Nested Classes: Classes Within Classes

A **static nested class** is defined inside another class but behaves like a regular class with an important difference: it can be accessed without creating an instance of the outer class. Use static nested classes to logically group related classes and improve code organization. Static nested classes can access only static members of the outer class, not instance variables.

```java
public class OuterClass {
    private static String outerStaticMessage = "Shared message";
    private String outerInstanceMessage = "Instance-specific";
    
    // Static nested class
    public static class StaticNestedClass {
        public void display() {
            System.out.println("Static nested class");
            System.out.println(outerStaticMessage);
            // System.out.println(outerInstanceMessage);  // ERROR: can't access instance members
        }
    }
    
    public static void main(String[] args) {
        // Create static nested class without outer instance
        OuterClass.StaticNestedClass nested = new OuterClass.StaticNestedClass();
        nested.display();
    }
}
```

## Inner Classes: Nested with Access to Outer Scope

An **inner class** (non-static nested class) has full access to the outer class's members, including private ones. Inner classes are tightly coupled to an outer class instance — you must create an outer instance first. Use inner classes when the class is tightly related to the outer class and needs access to its private data.

```java
public class OuterClass {
    private String outerMessage = "Hello from outer";
    
    public class InnerClass {
        private String innerMessage = "Hello from inner";
        
        public void display() {
            System.out.println(innerMessage);
            System.out.println(outerMessage);  // Can access outer's private members
        }
    }
    
    public static void main(String[] args) {
        // Must create outer instance first
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        inner.display();
    }
}
```

## Anonymous Classes: Quick Implementations on the Fly

An **anonymous class** is a class without a name, defined and instantiated in a single expression. Use anonymous classes for simple, one-off implementations, especially when implementing interfaces or extending classes with minimal customization. They're common in event listeners, callbacks, and testing.

```java
public interface Greeting {
    void greet(String name);
}

public class AnonymousClassExample {
    public static void main(String[] args) {
        // Anonymous class implementing interface
        Greeting formalGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Good day, " + name);
            }
        };
        
        formalGreeting.greet("Alice");  // Good day, Alice
        
        // Another anonymous class with different behavior
        Greeting casualGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Hey " + name + "!");
            }
        };
        
        casualGreeting.greet("Bob");  // Hey Bob!
    }
}
```

## Records: Immutable Data Carriers (Java 16+)

**Records** are a concise way to create immutable classes that primarily carry data. A record automatically generates constructor, getters, `equals()`, `hashCode()`, and `toString()` methods. Use records for simple data holders like DTOs (Data Transfer Objects), configuration objects, or return types. Records are final and cannot be extended.

```java
// Record: compact syntax for immutable data class
public record Person(String name, int age) {
    // Automatically generates:
    // - constructor: Person(String name, int age)
    // - getters: name() and age()
    // - equals(), hashCode(), toString()
}

public class RecordExample {
    public static void main(String[] args) {
        Person person = new Person("Charlie", 28);
        
        System.out.println(person.name());   // Charlie
        System.out.println(person.age());    // 28
        System.out.println(person);          // Person[name=Charlie, age=28]
        
        Person person2 = new Person("Charlie", 28);
        System.out.println(person.equals(person2));  // true (auto-generated equals)
    }
}
```

## Enum Classes: Representing Fixed Sets of Constants

An **enum** (enumeration) is a special class representing a fixed set of constants. Enums are type-safe — the compiler catches invalid values. Use enums for fixed sets of related values like status codes, directions, colors, or days of the week. Enums can have attributes and methods.

```java
public enum Color {
    RED("FF0000"),
    GREEN("00FF00"),
    BLUE("0000FF"),
    YELLOW("FFFF00");
    
    private final String hexCode;
    
    // Constructor
    Color(String hexCode) {
        this.hexCode = hexCode;
    }
    
    public String getHexCode() {
        return hexCode;
    }
}

public class EnumExample {
    public static void main(String[] args) {
        Color selectedColor = Color.RED;
        System.out.println("Color: " + selectedColor);
        System.out.println("Hex code: " + selectedColor.getHexCode());
        
        // Iterate all values
        for (Color color : Color.values()) {
            System.out.println(color + " -> " + color.getHexCode());
        }
        
        // Type-safe: Color color = Color.PURPLE;  // ERROR: PURPLE doesn't exist
    }
}
```

| Class Type | Definition | Access | Use Case | Example |
|-----------|-----------|--------|----------|---------|
| **Regular Class** | Top-level, standalone | Via instance | General purpose | `class Dog { }` |
| **Static Nested** | Inside another class, static | Without outer instance | Logical grouping | `OuterClass.NestedClass nested = new OuterClass.NestedClass()` |
| **Inner Class** | Inside another class, non-static | Requires outer instance | Tight coupling needed | `Outer o = new Outer(); Outer.Inner i = o.new Inner()` |
| **Anonymous Class** | Unnamed, one-off | Inline instantiation | Listeners, callbacks | `new Interface() { @Override ... }` |
| **Record** | Immutable data carrier | Via auto-generated accessors | DTOs, data holders | `record Point(int x, int y)` |
| **Enum** | Fixed set of constants | Static constants | Status, fixed options | `enum Status { ACTIVE, INACTIVE }` |

> **Common Mistake:** Using inner classes when static nested classes would work. Inner classes create unnecessary dependencies on outer class instances and can cause memory leaks if the outer instance is long-lived. If your nested class doesn't need outer instance access, make it `static`. This decouples the classes and improves garbage collection.

## Best Practices for Different Class Types

- **Prefer regular classes** for most code; they're straightforward and flexible
- **Use static nested classes** to organize related classes without creating instance dependencies
- **Use inner classes only when necessary** — they increase coupling and memory usage
- **Replace anonymous classes with lambdas** (Java 8+) for simpler, cleaner code
- **Use records for data holders**: they're type-safe and reduce boilerplate
- **Use enums for fixed sets of values**: they're safer than string/int constants
- **Avoid nested classes getting too deep**: 2-3 levels is usually the limit for readability

## Real-World Example: Game Development with Mixed Class Types

A game engine uses an **outer class** `Game` managing the game state, an **inner class** `Player` tightly coupled to game logic with direct access to game variables, an **enum** `Direction` for movement (UP, DOWN, LEFT, RIGHT), and **records** `Position(int x, int y)` and `GameEvent(String type, long timestamp)` for immutable data. Anonymous classes handle button click listeners in the UI. A **static nested class** `GameConfig` holds configuration constants like difficulty levels. By choosing the right class type for each responsibility, the codebase is organized, type-safe, and maintainable.

=== END FILE ===

=== FILE: src/content/core-java/08-access-modifiers.mdx ===
## Controlling Access with Modifiers

**Access modifiers** control where code can access a class, method, or field from. Java provides four levels: `public` (accessible everywhere), `protected` (accessible in same package and subclasses), **package-private** (accessible only in same package, the default), and `private` (accessible only in the same class). Proper use of access modifiers is fundamental to encapsulation and prevents other code from misusing your classes.

## Public: Accessible from Anywhere

The **`public`** modifier means any code anywhere can access the class, method, or field. Use `public` for your main API — the interfaces others depend on. A `public` class must be in its own file with the same name. Every `public` class, method, and field is part of your code's contract; changing them later breaks other code relying on them.

```java
// File: Calculator.java
public class Calculator {
    // Public method: anyone can call this
    public int add(int a, int b) {
        return a + b;
    }
    
    public int multiply(int a, int b) {
        return a * b;
    }
}

// File: MyApp.java
public class MyApp {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        int result = calc.add(5, 3);
        System.out.println(result);  // 8 - works fine
    }
}
```

## Private: Hidden from Outside Access

The **`private`** modifier is the most restrictive — only the class itself can access it. Use `private` for implementation details you don't want others using directly. Private methods and fields give you freedom to change internal logic without breaking other code. This is the core of encapsulation.

```java
public class BankAccount {
    private double balance;  // Private: others can't access directly
    private String accountNumber;
    
    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }
    
    // Private method: internal helper, not part of public API
    private void validateAmount(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
    }
    
    // Public method: controlled access to balance
    public double getBalance() {
        return balance;
    }
    
    public void deposit(double amount) {
        validateAmount(amount);  // Call private helper
        balance += amount;
    }
    
    public void withdraw(double amount) {
        validateAmount(amount);
        if (amount > balance) {
            throw new IllegalArgumentException("Insufficient funds");
        }
        balance -= amount;
    }
}
```

## Protected: For Subclasses and Same Package

The **`protected`** modifier allows access from the same package and from any subclass, even if the subclass is in a different package. Use `protected` for methods and fields meant for subclasses to override or use. It's less restrictive than private but more controlled than public.

```java
public class Animal {
    protected String name;  // Protected: subclasses can access
    protected int age;
    
    protected void makeSound() {  // Protected: subclasses can override
        System.out.println(name + " makes a sound");
    }
}

public class Dog extends Animal {
    public Dog(String name, int age) {
        this.name = name;  // Can access protected from parent
        this.age = age;
    }
    
    @Override
    protected void makeSound() {  // Override protected method
        System.out.println(name + " barks");
    }
}
```

## Package-Private: Default Access Within a Package

When you don't specify any modifier (the default), a class or member is **package-private** — accessible only within its package. This is useful for internal classes you don't want exposed publicly. Use package-private for implementation details within a package.

```java
// File: com/example/database/Database.java
package com.example.database;

// No modifier = package-private, can't be used outside this package
class DatabaseConnection {  // package-private class
    void connect() {
        System.out.println("Connecting to database");
    }
}

// File: com/example/database/UserRepository.java
package com.example.database;

public class UserRepository {  // public class
    private DatabaseConnection connection;  // package-private class
    
    void getUser(int id) {  // package-private method
        connection.connect();  // Can access within package
    }
}

// File: com/example/Main.java
package com.example;

public class Main {
    public static void main(String[] args) {
        // UserRepository repo = new UserRepository();  // OK: public class
        // DatabaseConnection conn = new DatabaseConnection();  // ERROR: not accessible
    }
}
```

| Modifier | Same Class | Same Package | Subclass (Different Package) | Outside Package |
|----------|-----------|--------------|------|----------|
| `private` | ✓ | ✗ | ✗ | ✗ |
| (package-private) | ✓ | ✓ | ✗ | ✗ |
| `protected` | ✓ | ✓ | ✓ | ✗ |
| `public` | ✓ | ✓ | ✓ | ✓ |

## Access Modifier Rules and Restrictions

Every class member must have an access level. For **classes**, you can use only `public` or package-private (default). For **methods and fields**, you can use all four. Nested classes can use all four. A public class's public methods cannot return or accept private inner classes as parameters — that would violate access rules. Plan your API carefully: exposing something as public is hard to take back.

```java
public class APIDesign {
    // Good: private implementation class
    private static class InternalProcessor {
        void process() { }
    }
    
    // Good: public interface/method is the contract
    public void doWork() {
        InternalProcessor processor = new InternalProcessor();
        processor.process();
    }
}

// Client code sees only the public method, not the internal implementation
class ClientCode {
    public static void main(String[] args) {
        APIDesign api = new APIDesign();
        api.doWork();  // Only this is accessible
    }
}
```

> **Common Mistake:** Making everything public for convenience. It seems easier now ("they might need it"), but pollutes your API and locks you into backward compatibility. Future changes risk breaking client code. Be conservative: start `private`, expose as `protected` or `public` only when needed. You can always loosen restrictions later, but tightening them breaks existing code.

## Best Practices for Access Modifiers

- **Make fields `private` by default**: expose through getters/setters only if needed
- **Make methods `public` only if they're part of your intended API**
- **Use `protected` for methods subclasses should override**: not for random access
- **Prefer package-private for internal implementation classes**: keeps public API small
- **A public class should have few public members**: reduces coupling and surface area
- **Follow the principle of least privilege**: give minimum access needed
- **Document why access levels were chosen**: helps maintainers understand intent

## Real-World Example: E-Commerce Library

A payment processing library has a `public` `PaymentProcessor` class with a `public` `processPayment()` method as its API. Internally, it uses package-private `PaymentValidator`, `EncryptionHandler`, and `DatabaseConnector` classes hidden from users. Fields like `apiKey` and `database` are `private` with no getters — completely hidden. Protected methods in a `public` abstract class `PaymentGateway` allow payment providers (customers' subclasses) to implement their own gateways. By carefully controlling visibility, the library's authors can refactor internals, fix bugs, and optimize without breaking client code that depends only on the public API.

=== END FILE ===

=== FILE: src/content/core-java/09-exception-handling.mdx ===
## Understanding Exceptions and Error Handling

An **exception** is an event that disrupts normal program flow — like trying to divide by zero, accessing a null object, or opening a missing file. **Exception handling** lets you detect these problems and respond gracefully instead of crashing. Java's exception system separates error handling code from business logic, making programs more robust and readable. Proper exception handling is essential for production code.

## Try-Catch-Finally: The Basics

Use a **`try` block** to wrap code that might throw an exception. A **`catch` block** handles the exception if one occurs. A **`finally` block** (optional) runs whether an exception occurred or not — use it for cleanup. This structure lets you separate risky code from error handling.

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ExceptionHandling {
    public static void main(String[] args) {
        try {
            // Risky code that might throw an exception
            File file = new File("nonexistent.txt");
            Scanner scanner = new Scanner(file);
            String line = scanner.nextLine();
            System.out.println(line);
            
        } catch (FileNotFoundException e) {
            // Handle this specific exception
            System.out.println("File not found: " + e.getMessage());
            
        } finally {
            // Runs regardless: cleanup code
            System.out.println("Attempt to read file completed");
        }
    }
}
```

## Checked vs Unchecked Exceptions

**Checked exceptions** (subclasses of `Exception`) must be caught or declared with `throws`; the compiler enforces this. Common checked exceptions: `IOException`, `SQLException`, `FileNotFoundException`. **Unchecked exceptions** (subclasses of `RuntimeException`) occur at runtime and don't require explicit handling. Common unchecked exceptions: `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException`.

```java
public class ExceptionTypes {
    // Method that throws a checked exception
    public void readFile(String filename) throws FileNotFoundException {
        File file = new File(filename);
        Scanner scanner = new Scanner(file);  // throws FileNotFoundException
    }
    
    // Caller must handle checked exception
    public void callReadFile() {
        try {
            readFile("data.txt");
        } catch (FileNotFoundException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
    
    // Unchecked exception example
    public int divide(int a, int b) {
        return a / b;  // throws ArithmeticException if b is 0
    }
    
    public static void main(String[] args) {
        ExceptionTypes handler = new ExceptionTypes();
        
        // Checked: must handle
        handler.callReadFile();
        
        // Unchecked: handling is optional (but recommended)
        try {
            int result = handler.divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}
```

## Multiple Catch Blocks and Exception Hierarchy

You can catch multiple exceptions in separate `catch` blocks. Java tries them in order, so place more specific exceptions before general ones. Java 7+ allows catching multiple exceptions in a single `catch` with the pipe operator `|`.

```java
public class MultiCatchExample {
    public void processUserInput(String[] data) {
        try {
            // Multiple risky operations
            String name = data[0];         // ArrayIndexOutOfBoundsException
            int age = Integer.parseInt(name);  // NumberFormatException
            System.out.println("Name: " + name + ", Age: " + age);
            
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Missing data: " + e.getMessage());
            
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format: " + e.getMessage());
            
        } catch (Exception e) {
            // General fallback: must be last
            System.out.println("Unexpected error: " + e.getMessage());
        }
    }
    
    // Java 7+: catch multiple exceptions at once
    public void processInput(String[] data) {
        try {
            String name = data[0];
            int age = Integer.parseInt(name);
            
        } catch (ArrayIndexOutOfBoundsException | NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

## Throwing Exceptions: Creating Your Own Errors

Use the **`throw` keyword** to explicitly throw an exception. This is useful when you detect invalid conditions and want to alert callers. You can throw built-in exceptions or create custom exceptions by extending `Exception` or `RuntimeException`.

```java
public class UserValidator {
    public void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Age must be between 0 and 150");
        }
        System.out.println("Age valid: " + age);
    }
    
    public void validateEmail(String email) throws InvalidEmailException {
        if (!email.contains("@")) {
            throw new InvalidEmailException("Email must contain @");
        }
        System.out.println("Email valid: " + email);
    }
}

// Custom exception
public class InvalidEmailException extends Exception {
    public InvalidEmailException(String message) {
        super(message);
    }
}

public class ValidationDemo {
    public static void main(String[] args) {
        UserValidator validator = new UserValidator();
        
        try {
            validator.validateAge(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
        
        try {
            validator.validateEmail("invalid-email");
        } catch (InvalidEmailException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}
```

## Try-With-Resources: Automatic Resource Management

The **try-with-resources** statement (Java 7+) automatically closes resources (files, connections, streams) even if an exception occurs. Any resource implementing `AutoCloseable` can be used. This eliminates the need for explicit `finally` blocks just for cleanup.

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class TryWithResourcesExample {
    public void readFile(String filename) {
        // try-with-resources: automatically closes BufferedReader
        try (BufferedReader reader = new BufferedReader(new FileReader(filename))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("Error reading file: " + e.getMessage());
        }
        // reader is automatically closed here
    }
    
    public static void main(String[] args) {
        TryWithResourcesExample app = new TryWithResourcesExample();
        app.readFile("data.txt");
    }
}
```

| Exception Type | Checked? | When it Occurs | Examples |
|---|---|---|---|
| **Checked** | Yes, must handle | Known, predictable problems | `IOException`, `SQLException`, `FileNotFoundException` |
| **Unchecked (Runtime)** | No, optional | Logic errors, unexpected conditions | `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException` |
| **Error** | No | Serious JVM problems | `OutOfMemoryError`, `StackOverflowError` |

> **Common Mistake:** Catching `Exception` too broadly. `catch (Exception e) { }` silently swallows all errors, making debugging impossible. Catch specific exceptions instead. If you need a general fallback, log it and re-throw: `catch (Exception e) { log.error(e); throw e; }`. Also, avoid empty catch blocks — always log or handle somehow.

## Best Practices for Exception Handling

- **Catch specific exceptions**, not generic `Exception`
- **Provide meaningful error messages**: help yourself and others debug
- **Use try-with-resources** for files, connections, streams (Java 7+)
- **Don't ignore exceptions**: always log or handle them
- **Use unchecked exceptions for programming errors** (conditions callers can't fix)
- **Use checked exceptions for recoverable conditions** (callers can retry)
- **Log at the point where you handle**, not at every level
- **Clean up in `finally` blocks or try-with-resources**, not in catch blocks

## Real-World Example: Database Operation Handler

A banking system wraps database operations in try-catch-finally: the `try` block executes a transaction, `catch` blocks handle `SQLException` (database down), `DataNotFoundException` (account not found), and log each differently. The `finally` block closes the database connection. When an error occurs, the system logs it with full context (account ID, operation type), notifies the user with a user-friendly message, and maintains data integrity. By properly handling exceptions, the bank's systems stay reliable and trustworthy even when things go wrong.

=== END FILE ===

=== FILE: src/content/core-java/10-multithreading.mdx ===
## Concurrency: Running Code in Parallel

**Multithreading** allows multiple tasks to run concurrently (seemingly at the same time) within a single program. A **thread** is a lightweight process. On multi-core processors, threads truly run in parallel; on single cores, the OS switches between threads rapidly. Multithreading is essential for responsive applications, server handling multiple clients, and performing time-consuming tasks without blocking the UI.

## Creating Threads: Two Approaches

**Method 1**: Extend the **`Thread` class** and override the `run()` method. **Method 2**: Implement the **`Runnable` interface** and pass it to a `Thread` constructor. The Runnable approach is preferred because Java doesn't support multiple inheritance — implementing Runnable leaves room for extending another class.

```java
// Method 1: Extend Thread
public class MyThread extends Thread {
    private String name;
    
    public MyThread(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);  // Pause for 1 second
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

// Method 2: Implement Runnable (preferred)
public class MyRunnable implements Runnable {
    private String name;
    
    public MyRunnable(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        // Method 1: Using Thread subclass
        MyThread thread1 = new MyThread("Thread-1");
        thread1.start();  // Call start(), not run()!
        
        // Method 2: Using Runnable
        Thread thread2 = new Thread(new MyRunnable("Thread-2"));
        thread2.start();
        
        // Both threads run concurrently
        System.out.println("Main thread continues");
    }
}
```

## Thread States and Lifecycle

Threads go through several states: **New** (created, not started), **Runnable** (running or waiting to run), **Blocked** (waiting for a resource), **Waiting** (waiting for another thread), and **Terminated** (finished). Understanding these states helps you debug concurrent issues and control thread behavior.

```java
public class ThreadLifecycle {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            System.out.println("Worker thread started");
            try {
                Thread.sleep(2000);  // Simulating work
            } catch (InterruptedException e) {
                System.out.println("Worker interrupted");
            }
            System.out.println("Worker thread finished");
        });
        
        System.out.println("State before start: " + worker.getState());  // NEW
        
        worker.start();
        System.out.println("State after start: " + worker.getState());   // RUNNABLE
        
        Thread.sleep(1000);
        System.out.println("State during sleep: " + worker.getState());  // TIMED_WAITING
        
        worker.join();  // Main thread waits for worker to finish
        System.out.println("State after finish: " + worker.getState());  // TERMINATED
    }
}
```

## Thread Synchronization: Managing Shared Data

When multiple threads access the same data, race conditions occur — unpredictable results from interleaved access. Use the **`synchronized` keyword** to ensure only one thread accesses a method or block at a time. This protects shared state but can impact performance.

```java
public class Counter {
    private int count = 0;
    
    // Synchronized method: only one thread at a time
    public synchronized void increment() {
        count++;
    }
    
    public synchronized int getCount() {
        return count;
    }
    
    // Alternative: synchronized block (more fine-grained)
    public void incrementWithBlock() {
        synchronized (this) {
            count++;
        }
    }
}

public class SynchronizationDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        
        // Create 10 threads, each incrementing 1000 times
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    counter.increment();
                }
            });
            threads[i].start();
        }
        
        // Wait for all threads to finish
        for (Thread thread : threads) {
            thread.join();
        }
        
        System.out.println("Final count: " + counter.getCount());  // 10000
    }
}
```

## Thread Communication: wait() and notify()

Threads often
```


## License: unknown
https://github.com/ggupta78/bmu-java-2025/blob/22ffbdde1983c82a40b33f59c93e90a9d9d93b1c/samples/multithreading/SynchronizedMethodDemo.java

```
=== FILE: src/content/core-java/07-types-of-class.mdx ===
## Understanding Different Types of Classes

Java provides several class types beyond regular classes, each designed for specific purposes. **Static classes**, **abstract classes**, **inner classes**, **anonymous classes**, and **records** (Java 16+) solve different problems in different contexts. Knowing when and how to use each type makes your code more organized and expressive. Most code uses regular classes, but understanding these variations helps you write more elegant, efficient solutions.

## Static Nested Classes: Classes Within Classes

A **static nested class** is defined inside another class but behaves like a regular class with an important difference: it can be accessed without creating an instance of the outer class. Use static nested classes to logically group related classes and improve code organization. Static nested classes can access only static members of the outer class, not instance variables.

```java
public class OuterClass {
    private static String outerStaticMessage = "Shared message";
    private String outerInstanceMessage = "Instance-specific";
    
    // Static nested class
    public static class StaticNestedClass {
        public void display() {
            System.out.println("Static nested class");
            System.out.println(outerStaticMessage);
            // System.out.println(outerInstanceMessage);  // ERROR: can't access instance members
        }
    }
    
    public static void main(String[] args) {
        // Create static nested class without outer instance
        OuterClass.StaticNestedClass nested = new OuterClass.StaticNestedClass();
        nested.display();
    }
}
```

## Inner Classes: Nested with Access to Outer Scope

An **inner class** (non-static nested class) has full access to the outer class's members, including private ones. Inner classes are tightly coupled to an outer class instance — you must create an outer instance first. Use inner classes when the class is tightly related to the outer class and needs access to its private data.

```java
public class OuterClass {
    private String outerMessage = "Hello from outer";
    
    public class InnerClass {
        private String innerMessage = "Hello from inner";
        
        public void display() {
            System.out.println(innerMessage);
            System.out.println(outerMessage);  // Can access outer's private members
        }
    }
    
    public static void main(String[] args) {
        // Must create outer instance first
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        inner.display();
    }
}
```

## Anonymous Classes: Quick Implementations on the Fly

An **anonymous class** is a class without a name, defined and instantiated in a single expression. Use anonymous classes for simple, one-off implementations, especially when implementing interfaces or extending classes with minimal customization. They're common in event listeners, callbacks, and testing.

```java
public interface Greeting {
    void greet(String name);
}

public class AnonymousClassExample {
    public static void main(String[] args) {
        // Anonymous class implementing interface
        Greeting formalGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Good day, " + name);
            }
        };
        
        formalGreeting.greet("Alice");  // Good day, Alice
        
        // Another anonymous class with different behavior
        Greeting casualGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Hey " + name + "!");
            }
        };
        
        casualGreeting.greet("Bob");  // Hey Bob!
    }
}
```

## Records: Immutable Data Carriers (Java 16+)

**Records** are a concise way to create immutable classes that primarily carry data. A record automatically generates constructor, getters, `equals()`, `hashCode()`, and `toString()` methods. Use records for simple data holders like DTOs (Data Transfer Objects), configuration objects, or return types. Records are final and cannot be extended.

```java
// Record: compact syntax for immutable data class
public record Person(String name, int age) {
    // Automatically generates:
    // - constructor: Person(String name, int age)
    // - getters: name() and age()
    // - equals(), hashCode(), toString()
}

public class RecordExample {
    public static void main(String[] args) {
        Person person = new Person("Charlie", 28);
        
        System.out.println(person.name());   // Charlie
        System.out.println(person.age());    // 28
        System.out.println(person);          // Person[name=Charlie, age=28]
        
        Person person2 = new Person("Charlie", 28);
        System.out.println(person.equals(person2));  // true (auto-generated equals)
    }
}
```

## Enum Classes: Representing Fixed Sets of Constants

An **enum** (enumeration) is a special class representing a fixed set of constants. Enums are type-safe — the compiler catches invalid values. Use enums for fixed sets of related values like status codes, directions, colors, or days of the week. Enums can have attributes and methods.

```java
public enum Color {
    RED("FF0000"),
    GREEN("00FF00"),
    BLUE("0000FF"),
    YELLOW("FFFF00");
    
    private final String hexCode;
    
    // Constructor
    Color(String hexCode) {
        this.hexCode = hexCode;
    }
    
    public String getHexCode() {
        return hexCode;
    }
}

public class EnumExample {
    public static void main(String[] args) {
        Color selectedColor = Color.RED;
        System.out.println("Color: " + selectedColor);
        System.out.println("Hex code: " + selectedColor.getHexCode());
        
        // Iterate all values
        for (Color color : Color.values()) {
            System.out.println(color + " -> " + color.getHexCode());
        }
        
        // Type-safe: Color color = Color.PURPLE;  // ERROR: PURPLE doesn't exist
    }
}
```

| Class Type | Definition | Access | Use Case | Example |
|-----------|-----------|--------|----------|---------|
| **Regular Class** | Top-level, standalone | Via instance | General purpose | `class Dog { }` |
| **Static Nested** | Inside another class, static | Without outer instance | Logical grouping | `OuterClass.NestedClass nested = new OuterClass.NestedClass()` |
| **Inner Class** | Inside another class, non-static | Requires outer instance | Tight coupling needed | `Outer o = new Outer(); Outer.Inner i = o.new Inner()` |
| **Anonymous Class** | Unnamed, one-off | Inline instantiation | Listeners, callbacks | `new Interface() { @Override ... }` |
| **Record** | Immutable data carrier | Via auto-generated accessors | DTOs, data holders | `record Point(int x, int y)` |
| **Enum** | Fixed set of constants | Static constants | Status, fixed options | `enum Status { ACTIVE, INACTIVE }` |

> **Common Mistake:** Using inner classes when static nested classes would work. Inner classes create unnecessary dependencies on outer class instances and can cause memory leaks if the outer instance is long-lived. If your nested class doesn't need outer instance access, make it `static`. This decouples the classes and improves garbage collection.

## Best Practices for Different Class Types

- **Prefer regular classes** for most code; they're straightforward and flexible
- **Use static nested classes** to organize related classes without creating instance dependencies
- **Use inner classes only when necessary** — they increase coupling and memory usage
- **Replace anonymous classes with lambdas** (Java 8+) for simpler, cleaner code
- **Use records for data holders**: they're type-safe and reduce boilerplate
- **Use enums for fixed sets of values**: they're safer than string/int constants
- **Avoid nested classes getting too deep**: 2-3 levels is usually the limit for readability

## Real-World Example: Game Development with Mixed Class Types

A game engine uses an **outer class** `Game` managing the game state, an **inner class** `Player` tightly coupled to game logic with direct access to game variables, an **enum** `Direction` for movement (UP, DOWN, LEFT, RIGHT), and **records** `Position(int x, int y)` and `GameEvent(String type, long timestamp)` for immutable data. Anonymous classes handle button click listeners in the UI. A **static nested class** `GameConfig` holds configuration constants like difficulty levels. By choosing the right class type for each responsibility, the codebase is organized, type-safe, and maintainable.

=== END FILE ===

=== FILE: src/content/core-java/08-access-modifiers.mdx ===
## Controlling Access with Modifiers

**Access modifiers** control where code can access a class, method, or field from. Java provides four levels: `public` (accessible everywhere), `protected` (accessible in same package and subclasses), **package-private** (accessible only in same package, the default), and `private` (accessible only in the same class). Proper use of access modifiers is fundamental to encapsulation and prevents other code from misusing your classes.

## Public: Accessible from Anywhere

The **`public`** modifier means any code anywhere can access the class, method, or field. Use `public` for your main API — the interfaces others depend on. A `public` class must be in its own file with the same name. Every `public` class, method, and field is part of your code's contract; changing them later breaks other code relying on them.

```java
// File: Calculator.java
public class Calculator {
    // Public method: anyone can call this
    public int add(int a, int b) {
        return a + b;
    }
    
    public int multiply(int a, int b) {
        return a * b;
    }
}

// File: MyApp.java
public class MyApp {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        int result = calc.add(5, 3);
        System.out.println(result);  // 8 - works fine
    }
}
```

## Private: Hidden from Outside Access

The **`private`** modifier is the most restrictive — only the class itself can access it. Use `private` for implementation details you don't want others using directly. Private methods and fields give you freedom to change internal logic without breaking other code. This is the core of encapsulation.

```java
public class BankAccount {
    private double balance;  // Private: others can't access directly
    private String accountNumber;
    
    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }
    
    // Private method: internal helper, not part of public API
    private void validateAmount(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
    }
    
    // Public method: controlled access to balance
    public double getBalance() {
        return balance;
    }
    
    public void deposit(double amount) {
        validateAmount(amount);  // Call private helper
        balance += amount;
    }
    
    public void withdraw(double amount) {
        validateAmount(amount);
        if (amount > balance) {
            throw new IllegalArgumentException("Insufficient funds");
        }
        balance -= amount;
    }
}
```

## Protected: For Subclasses and Same Package

The **`protected`** modifier allows access from the same package and from any subclass, even if the subclass is in a different package. Use `protected` for methods and fields meant for subclasses to override or use. It's less restrictive than private but more controlled than public.

```java
public class Animal {
    protected String name;  // Protected: subclasses can access
    protected int age;
    
    protected void makeSound() {  // Protected: subclasses can override
        System.out.println(name + " makes a sound");
    }
}

public class Dog extends Animal {
    public Dog(String name, int age) {
        this.name = name;  // Can access protected from parent
        this.age = age;
    }
    
    @Override
    protected void makeSound() {  // Override protected method
        System.out.println(name + " barks");
    }
}
```

## Package-Private: Default Access Within a Package

When you don't specify any modifier (the default), a class or member is **package-private** — accessible only within its package. This is useful for internal classes you don't want exposed publicly. Use package-private for implementation details within a package.

```java
// File: com/example/database/Database.java
package com.example.database;

// No modifier = package-private, can't be used outside this package
class DatabaseConnection {  // package-private class
    void connect() {
        System.out.println("Connecting to database");
    }
}

// File: com/example/database/UserRepository.java
package com.example.database;

public class UserRepository {  // public class
    private DatabaseConnection connection;  // package-private class
    
    void getUser(int id) {  // package-private method
        connection.connect();  // Can access within package
    }
}

// File: com/example/Main.java
package com.example;

public class Main {
    public static void main(String[] args) {
        // UserRepository repo = new UserRepository();  // OK: public class
        // DatabaseConnection conn = new DatabaseConnection();  // ERROR: not accessible
    }
}
```

| Modifier | Same Class | Same Package | Subclass (Different Package) | Outside Package |
|----------|-----------|--------------|------|----------|
| `private` | ✓ | ✗ | ✗ | ✗ |
| (package-private) | ✓ | ✓ | ✗ | ✗ |
| `protected` | ✓ | ✓ | ✓ | ✗ |
| `public` | ✓ | ✓ | ✓ | ✓ |

## Access Modifier Rules and Restrictions

Every class member must have an access level. For **classes**, you can use only `public` or package-private (default). For **methods and fields**, you can use all four. Nested classes can use all four. A public class's public methods cannot return or accept private inner classes as parameters — that would violate access rules. Plan your API carefully: exposing something as public is hard to take back.

```java
public class APIDesign {
    // Good: private implementation class
    private static class InternalProcessor {
        void process() { }
    }
    
    // Good: public interface/method is the contract
    public void doWork() {
        InternalProcessor processor = new InternalProcessor();
        processor.process();
    }
}

// Client code sees only the public method, not the internal implementation
class ClientCode {
    public static void main(String[] args) {
        APIDesign api = new APIDesign();
        api.doWork();  // Only this is accessible
    }
}
```

> **Common Mistake:** Making everything public for convenience. It seems easier now ("they might need it"), but pollutes your API and locks you into backward compatibility. Future changes risk breaking client code. Be conservative: start `private`, expose as `protected` or `public` only when needed. You can always loosen restrictions later, but tightening them breaks existing code.

## Best Practices for Access Modifiers

- **Make fields `private` by default**: expose through getters/setters only if needed
- **Make methods `public` only if they're part of your intended API**
- **Use `protected` for methods subclasses should override**: not for random access
- **Prefer package-private for internal implementation classes**: keeps public API small
- **A public class should have few public members**: reduces coupling and surface area
- **Follow the principle of least privilege**: give minimum access needed
- **Document why access levels were chosen**: helps maintainers understand intent

## Real-World Example: E-Commerce Library

A payment processing library has a `public` `PaymentProcessor` class with a `public` `processPayment()` method as its API. Internally, it uses package-private `PaymentValidator`, `EncryptionHandler`, and `DatabaseConnector` classes hidden from users. Fields like `apiKey` and `database` are `private` with no getters — completely hidden. Protected methods in a `public` abstract class `PaymentGateway` allow payment providers (customers' subclasses) to implement their own gateways. By carefully controlling visibility, the library's authors can refactor internals, fix bugs, and optimize without breaking client code that depends only on the public API.

=== END FILE ===

=== FILE: src/content/core-java/09-exception-handling.mdx ===
## Understanding Exceptions and Error Handling

An **exception** is an event that disrupts normal program flow — like trying to divide by zero, accessing a null object, or opening a missing file. **Exception handling** lets you detect these problems and respond gracefully instead of crashing. Java's exception system separates error handling code from business logic, making programs more robust and readable. Proper exception handling is essential for production code.

## Try-Catch-Finally: The Basics

Use a **`try` block** to wrap code that might throw an exception. A **`catch` block** handles the exception if one occurs. A **`finally` block** (optional) runs whether an exception occurred or not — use it for cleanup. This structure lets you separate risky code from error handling.

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ExceptionHandling {
    public static void main(String[] args) {
        try {
            // Risky code that might throw an exception
            File file = new File("nonexistent.txt");
            Scanner scanner = new Scanner(file);
            String line = scanner.nextLine();
            System.out.println(line);
            
        } catch (FileNotFoundException e) {
            // Handle this specific exception
            System.out.println("File not found: " + e.getMessage());
            
        } finally {
            // Runs regardless: cleanup code
            System.out.println("Attempt to read file completed");
        }
    }
}
```

## Checked vs Unchecked Exceptions

**Checked exceptions** (subclasses of `Exception`) must be caught or declared with `throws`; the compiler enforces this. Common checked exceptions: `IOException`, `SQLException`, `FileNotFoundException`. **Unchecked exceptions** (subclasses of `RuntimeException`) occur at runtime and don't require explicit handling. Common unchecked exceptions: `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException`.

```java
public class ExceptionTypes {
    // Method that throws a checked exception
    public void readFile(String filename) throws FileNotFoundException {
        File file = new File(filename);
        Scanner scanner = new Scanner(file);  // throws FileNotFoundException
    }
    
    // Caller must handle checked exception
    public void callReadFile() {
        try {
            readFile("data.txt");
        } catch (FileNotFoundException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
    
    // Unchecked exception example
    public int divide(int a, int b) {
        return a / b;  // throws ArithmeticException if b is 0
    }
    
    public static void main(String[] args) {
        ExceptionTypes handler = new ExceptionTypes();
        
        // Checked: must handle
        handler.callReadFile();
        
        // Unchecked: handling is optional (but recommended)
        try {
            int result = handler.divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}
```

## Multiple Catch Blocks and Exception Hierarchy

You can catch multiple exceptions in separate `catch` blocks. Java tries them in order, so place more specific exceptions before general ones. Java 7+ allows catching multiple exceptions in a single `catch` with the pipe operator `|`.

```java
public class MultiCatchExample {
    public void processUserInput(String[] data) {
        try {
            // Multiple risky operations
            String name = data[0];         // ArrayIndexOutOfBoundsException
            int age = Integer.parseInt(name);  // NumberFormatException
            System.out.println("Name: " + name + ", Age: " + age);
            
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Missing data: " + e.getMessage());
            
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format: " + e.getMessage());
            
        } catch (Exception e) {
            // General fallback: must be last
            System.out.println("Unexpected error: " + e.getMessage());
        }
    }
    
    // Java 7+: catch multiple exceptions at once
    public void processInput(String[] data) {
        try {
            String name = data[0];
            int age = Integer.parseInt(name);
            
        } catch (ArrayIndexOutOfBoundsException | NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

## Throwing Exceptions: Creating Your Own Errors

Use the **`throw` keyword** to explicitly throw an exception. This is useful when you detect invalid conditions and want to alert callers. You can throw built-in exceptions or create custom exceptions by extending `Exception` or `RuntimeException`.

```java
public class UserValidator {
    public void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Age must be between 0 and 150");
        }
        System.out.println("Age valid: " + age);
    }
    
    public void validateEmail(String email) throws InvalidEmailException {
        if (!email.contains("@")) {
            throw new InvalidEmailException("Email must contain @");
        }
        System.out.println("Email valid: " + email);
    }
}

// Custom exception
public class InvalidEmailException extends Exception {
    public InvalidEmailException(String message) {
        super(message);
    }
}

public class ValidationDemo {
    public static void main(String[] args) {
        UserValidator validator = new UserValidator();
        
        try {
            validator.validateAge(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
        
        try {
            validator.validateEmail("invalid-email");
        } catch (InvalidEmailException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}
```

## Try-With-Resources: Automatic Resource Management

The **try-with-resources** statement (Java 7+) automatically closes resources (files, connections, streams) even if an exception occurs. Any resource implementing `AutoCloseable` can be used. This eliminates the need for explicit `finally` blocks just for cleanup.

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class TryWithResourcesExample {
    public void readFile(String filename) {
        // try-with-resources: automatically closes BufferedReader
        try (BufferedReader reader = new BufferedReader(new FileReader(filename))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("Error reading file: " + e.getMessage());
        }
        // reader is automatically closed here
    }
    
    public static void main(String[] args) {
        TryWithResourcesExample app = new TryWithResourcesExample();
        app.readFile("data.txt");
    }
}
```

| Exception Type | Checked? | When it Occurs | Examples |
|---|---|---|---|
| **Checked** | Yes, must handle | Known, predictable problems | `IOException`, `SQLException`, `FileNotFoundException` |
| **Unchecked (Runtime)** | No, optional | Logic errors, unexpected conditions | `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException` |
| **Error** | No | Serious JVM problems | `OutOfMemoryError`, `StackOverflowError` |

> **Common Mistake:** Catching `Exception` too broadly. `catch (Exception e) { }` silently swallows all errors, making debugging impossible. Catch specific exceptions instead. If you need a general fallback, log it and re-throw: `catch (Exception e) { log.error(e); throw e; }`. Also, avoid empty catch blocks — always log or handle somehow.

## Best Practices for Exception Handling

- **Catch specific exceptions**, not generic `Exception`
- **Provide meaningful error messages**: help yourself and others debug
- **Use try-with-resources** for files, connections, streams (Java 7+)
- **Don't ignore exceptions**: always log or handle them
- **Use unchecked exceptions for programming errors** (conditions callers can't fix)
- **Use checked exceptions for recoverable conditions** (callers can retry)
- **Log at the point where you handle**, not at every level
- **Clean up in `finally` blocks or try-with-resources**, not in catch blocks

## Real-World Example: Database Operation Handler

A banking system wraps database operations in try-catch-finally: the `try` block executes a transaction, `catch` blocks handle `SQLException` (database down), `DataNotFoundException` (account not found), and log each differently. The `finally` block closes the database connection. When an error occurs, the system logs it with full context (account ID, operation type), notifies the user with a user-friendly message, and maintains data integrity. By properly handling exceptions, the bank's systems stay reliable and trustworthy even when things go wrong.

=== END FILE ===

=== FILE: src/content/core-java/10-multithreading.mdx ===
## Concurrency: Running Code in Parallel

**Multithreading** allows multiple tasks to run concurrently (seemingly at the same time) within a single program. A **thread** is a lightweight process. On multi-core processors, threads truly run in parallel; on single cores, the OS switches between threads rapidly. Multithreading is essential for responsive applications, server handling multiple clients, and performing time-consuming tasks without blocking the UI.

## Creating Threads: Two Approaches

**Method 1**: Extend the **`Thread` class** and override the `run()` method. **Method 2**: Implement the **`Runnable` interface** and pass it to a `Thread` constructor. The Runnable approach is preferred because Java doesn't support multiple inheritance — implementing Runnable leaves room for extending another class.

```java
// Method 1: Extend Thread
public class MyThread extends Thread {
    private String name;
    
    public MyThread(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);  // Pause for 1 second
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

// Method 2: Implement Runnable (preferred)
public class MyRunnable implements Runnable {
    private String name;
    
    public MyRunnable(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        // Method 1: Using Thread subclass
        MyThread thread1 = new MyThread("Thread-1");
        thread1.start();  // Call start(), not run()!
        
        // Method 2: Using Runnable
        Thread thread2 = new Thread(new MyRunnable("Thread-2"));
        thread2.start();
        
        // Both threads run concurrently
        System.out.println("Main thread continues");
    }
}
```

## Thread States and Lifecycle

Threads go through several states: **New** (created, not started), **Runnable** (running or waiting to run), **Blocked** (waiting for a resource), **Waiting** (waiting for another thread), and **Terminated** (finished). Understanding these states helps you debug concurrent issues and control thread behavior.

```java
public class ThreadLifecycle {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            System.out.println("Worker thread started");
            try {
                Thread.sleep(2000);  // Simulating work
            } catch (InterruptedException e) {
                System.out.println("Worker interrupted");
            }
            System.out.println("Worker thread finished");
        });
        
        System.out.println("State before start: " + worker.getState());  // NEW
        
        worker.start();
        System.out.println("State after start: " + worker.getState());   // RUNNABLE
        
        Thread.sleep(1000);
        System.out.println("State during sleep: " + worker.getState());  // TIMED_WAITING
        
        worker.join();  // Main thread waits for worker to finish
        System.out.println("State after finish: " + worker.getState());  // TERMINATED
    }
}
```

## Thread Synchronization: Managing Shared Data

When multiple threads access the same data, race conditions occur — unpredictable results from interleaved access. Use the **`synchronized` keyword** to ensure only one thread accesses a method or block at a time. This protects shared state but can impact performance.

```java
public class Counter {
    private int count = 0;
    
    // Synchronized method: only one thread at a time
    public synchronized void increment() {
        count++;
    }
    
    public synchronized int getCount() {
        return count;
    }
    
    // Alternative: synchronized block (more fine-grained)
    public void incrementWithBlock() {
        synchronized (this) {
            count++;
        }
    }
}

public class SynchronizationDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        
        // Create 10 threads, each incrementing 1000 times
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    counter.increment();
                }
            });
            threads[i].start();
        }
        
        // Wait for all threads to finish
        for (Thread thread : threads) {
            thread.join();
        }
        
        System.out.println("Final count: " + counter.getCount());  // 10000
    }
}
```

## Thread Communication: wait() and notify()

Threads often
```


## License: unknown
https://github.com/Amit2me/masterjavaproject/blob/566cbf86af0f8e4f9435997598294257b7dbd21d/src/main/java/com/masterjava/core/collections/CollectionsDemo.java

```
=== FILE: src/content/core-java/07-types-of-class.mdx ===
## Understanding Different Types of Classes

Java provides several class types beyond regular classes, each designed for specific purposes. **Static classes**, **abstract classes**, **inner classes**, **anonymous classes**, and **records** (Java 16+) solve different problems in different contexts. Knowing when and how to use each type makes your code more organized and expressive. Most code uses regular classes, but understanding these variations helps you write more elegant, efficient solutions.

## Static Nested Classes: Classes Within Classes

A **static nested class** is defined inside another class but behaves like a regular class with an important difference: it can be accessed without creating an instance of the outer class. Use static nested classes to logically group related classes and improve code organization. Static nested classes can access only static members of the outer class, not instance variables.

```java
public class OuterClass {
    private static String outerStaticMessage = "Shared message";
    private String outerInstanceMessage = "Instance-specific";
    
    // Static nested class
    public static class StaticNestedClass {
        public void display() {
            System.out.println("Static nested class");
            System.out.println(outerStaticMessage);
            // System.out.println(outerInstanceMessage);  // ERROR: can't access instance members
        }
    }
    
    public static void main(String[] args) {
        // Create static nested class without outer instance
        OuterClass.StaticNestedClass nested = new OuterClass.StaticNestedClass();
        nested.display();
    }
}
```

## Inner Classes: Nested with Access to Outer Scope

An **inner class** (non-static nested class) has full access to the outer class's members, including private ones. Inner classes are tightly coupled to an outer class instance — you must create an outer instance first. Use inner classes when the class is tightly related to the outer class and needs access to its private data.

```java
public class OuterClass {
    private String outerMessage = "Hello from outer";
    
    public class InnerClass {
        private String innerMessage = "Hello from inner";
        
        public void display() {
            System.out.println(innerMessage);
            System.out.println(outerMessage);  // Can access outer's private members
        }
    }
    
    public static void main(String[] args) {
        // Must create outer instance first
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        inner.display();
    }
}
```

## Anonymous Classes: Quick Implementations on the Fly

An **anonymous class** is a class without a name, defined and instantiated in a single expression. Use anonymous classes for simple, one-off implementations, especially when implementing interfaces or extending classes with minimal customization. They're common in event listeners, callbacks, and testing.

```java
public interface Greeting {
    void greet(String name);
}

public class AnonymousClassExample {
    public static void main(String[] args) {
        // Anonymous class implementing interface
        Greeting formalGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Good day, " + name);
            }
        };
        
        formalGreeting.greet("Alice");  // Good day, Alice
        
        // Another anonymous class with different behavior
        Greeting casualGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Hey " + name + "!");
            }
        };
        
        casualGreeting.greet("Bob");  // Hey Bob!
    }
}
```

## Records: Immutable Data Carriers (Java 16+)

**Records** are a concise way to create immutable classes that primarily carry data. A record automatically generates constructor, getters, `equals()`, `hashCode()`, and `toString()` methods. Use records for simple data holders like DTOs (Data Transfer Objects), configuration objects, or return types. Records are final and cannot be extended.

```java
// Record: compact syntax for immutable data class
public record Person(String name, int age) {
    // Automatically generates:
    // - constructor: Person(String name, int age)
    // - getters: name() and age()
    // - equals(), hashCode(), toString()
}

public class RecordExample {
    public static void main(String[] args) {
        Person person = new Person("Charlie", 28);
        
        System.out.println(person.name());   // Charlie
        System.out.println(person.age());    // 28
        System.out.println(person);          // Person[name=Charlie, age=28]
        
        Person person2 = new Person("Charlie", 28);
        System.out.println(person.equals(person2));  // true (auto-generated equals)
    }
}
```

## Enum Classes: Representing Fixed Sets of Constants

An **enum** (enumeration) is a special class representing a fixed set of constants. Enums are type-safe — the compiler catches invalid values. Use enums for fixed sets of related values like status codes, directions, colors, or days of the week. Enums can have attributes and methods.

```java
public enum Color {
    RED("FF0000"),
    GREEN("00FF00"),
    BLUE("0000FF"),
    YELLOW("FFFF00");
    
    private final String hexCode;
    
    // Constructor
    Color(String hexCode) {
        this.hexCode = hexCode;
    }
    
    public String getHexCode() {
        return hexCode;
    }
}

public class EnumExample {
    public static void main(String[] args) {
        Color selectedColor = Color.RED;
        System.out.println("Color: " + selectedColor);
        System.out.println("Hex code: " + selectedColor.getHexCode());
        
        // Iterate all values
        for (Color color : Color.values()) {
            System.out.println(color + " -> " + color.getHexCode());
        }
        
        // Type-safe: Color color = Color.PURPLE;  // ERROR: PURPLE doesn't exist
    }
}
```

| Class Type | Definition | Access | Use Case | Example |
|-----------|-----------|--------|----------|---------|
| **Regular Class** | Top-level, standalone | Via instance | General purpose | `class Dog { }` |
| **Static Nested** | Inside another class, static | Without outer instance | Logical grouping | `OuterClass.NestedClass nested = new OuterClass.NestedClass()` |
| **Inner Class** | Inside another class, non-static | Requires outer instance | Tight coupling needed | `Outer o = new Outer(); Outer.Inner i = o.new Inner()` |
| **Anonymous Class** | Unnamed, one-off | Inline instantiation | Listeners, callbacks | `new Interface() { @Override ... }` |
| **Record** | Immutable data carrier | Via auto-generated accessors | DTOs, data holders | `record Point(int x, int y)` |
| **Enum** | Fixed set of constants | Static constants | Status, fixed options | `enum Status { ACTIVE, INACTIVE }` |

> **Common Mistake:** Using inner classes when static nested classes would work. Inner classes create unnecessary dependencies on outer class instances and can cause memory leaks if the outer instance is long-lived. If your nested class doesn't need outer instance access, make it `static`. This decouples the classes and improves garbage collection.

## Best Practices for Different Class Types

- **Prefer regular classes** for most code; they're straightforward and flexible
- **Use static nested classes** to organize related classes without creating instance dependencies
- **Use inner classes only when necessary** — they increase coupling and memory usage
- **Replace anonymous classes with lambdas** (Java 8+) for simpler, cleaner code
- **Use records for data holders**: they're type-safe and reduce boilerplate
- **Use enums for fixed sets of values**: they're safer than string/int constants
- **Avoid nested classes getting too deep**: 2-3 levels is usually the limit for readability

## Real-World Example: Game Development with Mixed Class Types

A game engine uses an **outer class** `Game` managing the game state, an **inner class** `Player` tightly coupled to game logic with direct access to game variables, an **enum** `Direction` for movement (UP, DOWN, LEFT, RIGHT), and **records** `Position(int x, int y)` and `GameEvent(String type, long timestamp)` for immutable data. Anonymous classes handle button click listeners in the UI. A **static nested class** `GameConfig` holds configuration constants like difficulty levels. By choosing the right class type for each responsibility, the codebase is organized, type-safe, and maintainable.

=== END FILE ===

=== FILE: src/content/core-java/08-access-modifiers.mdx ===
## Controlling Access with Modifiers

**Access modifiers** control where code can access a class, method, or field from. Java provides four levels: `public` (accessible everywhere), `protected` (accessible in same package and subclasses), **package-private** (accessible only in same package, the default), and `private` (accessible only in the same class). Proper use of access modifiers is fundamental to encapsulation and prevents other code from misusing your classes.

## Public: Accessible from Anywhere

The **`public`** modifier means any code anywhere can access the class, method, or field. Use `public` for your main API — the interfaces others depend on. A `public` class must be in its own file with the same name. Every `public` class, method, and field is part of your code's contract; changing them later breaks other code relying on them.

```java
// File: Calculator.java
public class Calculator {
    // Public method: anyone can call this
    public int add(int a, int b) {
        return a + b;
    }
    
    public int multiply(int a, int b) {
        return a * b;
    }
}

// File: MyApp.java
public class MyApp {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        int result = calc.add(5, 3);
        System.out.println(result);  // 8 - works fine
    }
}
```

## Private: Hidden from Outside Access

The **`private`** modifier is the most restrictive — only the class itself can access it. Use `private` for implementation details you don't want others using directly. Private methods and fields give you freedom to change internal logic without breaking other code. This is the core of encapsulation.

```java
public class BankAccount {
    private double balance;  // Private: others can't access directly
    private String accountNumber;
    
    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }
    
    // Private method: internal helper, not part of public API
    private void validateAmount(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
    }
    
    // Public method: controlled access to balance
    public double getBalance() {
        return balance;
    }
    
    public void deposit(double amount) {
        validateAmount(amount);  // Call private helper
        balance += amount;
    }
    
    public void withdraw(double amount) {
        validateAmount(amount);
        if (amount > balance) {
            throw new IllegalArgumentException("Insufficient funds");
        }
        balance -= amount;
    }
}
```

## Protected: For Subclasses and Same Package

The **`protected`** modifier allows access from the same package and from any subclass, even if the subclass is in a different package. Use `protected` for methods and fields meant for subclasses to override or use. It's less restrictive than private but more controlled than public.

```java
public class Animal {
    protected String name;  // Protected: subclasses can access
    protected int age;
    
    protected void makeSound() {  // Protected: subclasses can override
        System.out.println(name + " makes a sound");
    }
}

public class Dog extends Animal {
    public Dog(String name, int age) {
        this.name = name;  // Can access protected from parent
        this.age = age;
    }
    
    @Override
    protected void makeSound() {  // Override protected method
        System.out.println(name + " barks");
    }
}
```

## Package-Private: Default Access Within a Package

When you don't specify any modifier (the default), a class or member is **package-private** — accessible only within its package. This is useful for internal classes you don't want exposed publicly. Use package-private for implementation details within a package.

```java
// File: com/example/database/Database.java
package com.example.database;

// No modifier = package-private, can't be used outside this package
class DatabaseConnection {  // package-private class
    void connect() {
        System.out.println("Connecting to database");
    }
}

// File: com/example/database/UserRepository.java
package com.example.database;

public class UserRepository {  // public class
    private DatabaseConnection connection;  // package-private class
    
    void getUser(int id) {  // package-private method
        connection.connect();  // Can access within package
    }
}

// File: com/example/Main.java
package com.example;

public class Main {
    public static void main(String[] args) {
        // UserRepository repo = new UserRepository();  // OK: public class
        // DatabaseConnection conn = new DatabaseConnection();  // ERROR: not accessible
    }
}
```

| Modifier | Same Class | Same Package | Subclass (Different Package) | Outside Package |
|----------|-----------|--------------|------|----------|
| `private` | ✓ | ✗ | ✗ | ✗ |
| (package-private) | ✓ | ✓ | ✗ | ✗ |
| `protected` | ✓ | ✓ | ✓ | ✗ |
| `public` | ✓ | ✓ | ✓ | ✓ |

## Access Modifier Rules and Restrictions

Every class member must have an access level. For **classes**, you can use only `public` or package-private (default). For **methods and fields**, you can use all four. Nested classes can use all four. A public class's public methods cannot return or accept private inner classes as parameters — that would violate access rules. Plan your API carefully: exposing something as public is hard to take back.

```java
public class APIDesign {
    // Good: private implementation class
    private static class InternalProcessor {
        void process() { }
    }
    
    // Good: public interface/method is the contract
    public void doWork() {
        InternalProcessor processor = new InternalProcessor();
        processor.process();
    }
}

// Client code sees only the public method, not the internal implementation
class ClientCode {
    public static void main(String[] args) {
        APIDesign api = new APIDesign();
        api.doWork();  // Only this is accessible
    }
}
```

> **Common Mistake:** Making everything public for convenience. It seems easier now ("they might need it"), but pollutes your API and locks you into backward compatibility. Future changes risk breaking client code. Be conservative: start `private`, expose as `protected` or `public` only when needed. You can always loosen restrictions later, but tightening them breaks existing code.

## Best Practices for Access Modifiers

- **Make fields `private` by default**: expose through getters/setters only if needed
- **Make methods `public` only if they're part of your intended API**
- **Use `protected` for methods subclasses should override**: not for random access
- **Prefer package-private for internal implementation classes**: keeps public API small
- **A public class should have few public members**: reduces coupling and surface area
- **Follow the principle of least privilege**: give minimum access needed
- **Document why access levels were chosen**: helps maintainers understand intent

## Real-World Example: E-Commerce Library

A payment processing library has a `public` `PaymentProcessor` class with a `public` `processPayment()` method as its API. Internally, it uses package-private `PaymentValidator`, `EncryptionHandler`, and `DatabaseConnector` classes hidden from users. Fields like `apiKey` and `database` are `private` with no getters — completely hidden. Protected methods in a `public` abstract class `PaymentGateway` allow payment providers (customers' subclasses) to implement their own gateways. By carefully controlling visibility, the library's authors can refactor internals, fix bugs, and optimize without breaking client code that depends only on the public API.

=== END FILE ===

=== FILE: src/content/core-java/09-exception-handling.mdx ===
## Understanding Exceptions and Error Handling

An **exception** is an event that disrupts normal program flow — like trying to divide by zero, accessing a null object, or opening a missing file. **Exception handling** lets you detect these problems and respond gracefully instead of crashing. Java's exception system separates error handling code from business logic, making programs more robust and readable. Proper exception handling is essential for production code.

## Try-Catch-Finally: The Basics

Use a **`try` block** to wrap code that might throw an exception. A **`catch` block** handles the exception if one occurs. A **`finally` block** (optional) runs whether an exception occurred or not — use it for cleanup. This structure lets you separate risky code from error handling.

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ExceptionHandling {
    public static void main(String[] args) {
        try {
            // Risky code that might throw an exception
            File file = new File("nonexistent.txt");
            Scanner scanner = new Scanner(file);
            String line = scanner.nextLine();
            System.out.println(line);
            
        } catch (FileNotFoundException e) {
            // Handle this specific exception
            System.out.println("File not found: " + e.getMessage());
            
        } finally {
            // Runs regardless: cleanup code
            System.out.println("Attempt to read file completed");
        }
    }
}
```

## Checked vs Unchecked Exceptions

**Checked exceptions** (subclasses of `Exception`) must be caught or declared with `throws`; the compiler enforces this. Common checked exceptions: `IOException`, `SQLException`, `FileNotFoundException`. **Unchecked exceptions** (subclasses of `RuntimeException`) occur at runtime and don't require explicit handling. Common unchecked exceptions: `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException`.

```java
public class ExceptionTypes {
    // Method that throws a checked exception
    public void readFile(String filename) throws FileNotFoundException {
        File file = new File(filename);
        Scanner scanner = new Scanner(file);  // throws FileNotFoundException
    }
    
    // Caller must handle checked exception
    public void callReadFile() {
        try {
            readFile("data.txt");
        } catch (FileNotFoundException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
    
    // Unchecked exception example
    public int divide(int a, int b) {
        return a / b;  // throws ArithmeticException if b is 0
    }
    
    public static void main(String[] args) {
        ExceptionTypes handler = new ExceptionTypes();
        
        // Checked: must handle
        handler.callReadFile();
        
        // Unchecked: handling is optional (but recommended)
        try {
            int result = handler.divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}
```

## Multiple Catch Blocks and Exception Hierarchy

You can catch multiple exceptions in separate `catch` blocks. Java tries them in order, so place more specific exceptions before general ones. Java 7+ allows catching multiple exceptions in a single `catch` with the pipe operator `|`.

```java
public class MultiCatchExample {
    public void processUserInput(String[] data) {
        try {
            // Multiple risky operations
            String name = data[0];         // ArrayIndexOutOfBoundsException
            int age = Integer.parseInt(name);  // NumberFormatException
            System.out.println("Name: " + name + ", Age: " + age);
            
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Missing data: " + e.getMessage());
            
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format: " + e.getMessage());
            
        } catch (Exception e) {
            // General fallback: must be last
            System.out.println("Unexpected error: " + e.getMessage());
        }
    }
    
    // Java 7+: catch multiple exceptions at once
    public void processInput(String[] data) {
        try {
            String name = data[0];
            int age = Integer.parseInt(name);
            
        } catch (ArrayIndexOutOfBoundsException | NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

## Throwing Exceptions: Creating Your Own Errors

Use the **`throw` keyword** to explicitly throw an exception. This is useful when you detect invalid conditions and want to alert callers. You can throw built-in exceptions or create custom exceptions by extending `Exception` or `RuntimeException`.

```java
public class UserValidator {
    public void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Age must be between 0 and 150");
        }
        System.out.println("Age valid: " + age);
    }
    
    public void validateEmail(String email) throws InvalidEmailException {
        if (!email.contains("@")) {
            throw new InvalidEmailException("Email must contain @");
        }
        System.out.println("Email valid: " + email);
    }
}

// Custom exception
public class InvalidEmailException extends Exception {
    public InvalidEmailException(String message) {
        super(message);
    }
}

public class ValidationDemo {
    public static void main(String[] args) {
        UserValidator validator = new UserValidator();
        
        try {
            validator.validateAge(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
        
        try {
            validator.validateEmail("invalid-email");
        } catch (InvalidEmailException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}
```

## Try-With-Resources: Automatic Resource Management

The **try-with-resources** statement (Java 7+) automatically closes resources (files, connections, streams) even if an exception occurs. Any resource implementing `AutoCloseable` can be used. This eliminates the need for explicit `finally` blocks just for cleanup.

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class TryWithResourcesExample {
    public void readFile(String filename) {
        // try-with-resources: automatically closes BufferedReader
        try (BufferedReader reader = new BufferedReader(new FileReader(filename))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("Error reading file: " + e.getMessage());
        }
        // reader is automatically closed here
    }
    
    public static void main(String[] args) {
        TryWithResourcesExample app = new TryWithResourcesExample();
        app.readFile("data.txt");
    }
}
```

| Exception Type | Checked? | When it Occurs | Examples |
|---|---|---|---|
| **Checked** | Yes, must handle | Known, predictable problems | `IOException`, `SQLException`, `FileNotFoundException` |
| **Unchecked (Runtime)** | No, optional | Logic errors, unexpected conditions | `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException` |
| **Error** | No | Serious JVM problems | `OutOfMemoryError`, `StackOverflowError` |

> **Common Mistake:** Catching `Exception` too broadly. `catch (Exception e) { }` silently swallows all errors, making debugging impossible. Catch specific exceptions instead. If you need a general fallback, log it and re-throw: `catch (Exception e) { log.error(e); throw e; }`. Also, avoid empty catch blocks — always log or handle somehow.

## Best Practices for Exception Handling

- **Catch specific exceptions**, not generic `Exception`
- **Provide meaningful error messages**: help yourself and others debug
- **Use try-with-resources** for files, connections, streams (Java 7+)
- **Don't ignore exceptions**: always log or handle them
- **Use unchecked exceptions for programming errors** (conditions callers can't fix)
- **Use checked exceptions for recoverable conditions** (callers can retry)
- **Log at the point where you handle**, not at every level
- **Clean up in `finally` blocks or try-with-resources**, not in catch blocks

## Real-World Example: Database Operation Handler

A banking system wraps database operations in try-catch-finally: the `try` block executes a transaction, `catch` blocks handle `SQLException` (database down), `DataNotFoundException` (account not found), and log each differently. The `finally` block closes the database connection. When an error occurs, the system logs it with full context (account ID, operation type), notifies the user with a user-friendly message, and maintains data integrity. By properly handling exceptions, the bank's systems stay reliable and trustworthy even when things go wrong.

=== END FILE ===

=== FILE: src/content/core-java/10-multithreading.mdx ===
## Concurrency: Running Code in Parallel

**Multithreading** allows multiple tasks to run concurrently (seemingly at the same time) within a single program. A **thread** is a lightweight process. On multi-core processors, threads truly run in parallel; on single cores, the OS switches between threads rapidly. Multithreading is essential for responsive applications, server handling multiple clients, and performing time-consuming tasks without blocking the UI.

## Creating Threads: Two Approaches

**Method 1**: Extend the **`Thread` class** and override the `run()` method. **Method 2**: Implement the **`Runnable` interface** and pass it to a `Thread` constructor. The Runnable approach is preferred because Java doesn't support multiple inheritance — implementing Runnable leaves room for extending another class.

```java
// Method 1: Extend Thread
public class MyThread extends Thread {
    private String name;
    
    public MyThread(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);  // Pause for 1 second
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

// Method 2: Implement Runnable (preferred)
public class MyRunnable implements Runnable {
    private String name;
    
    public MyRunnable(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        // Method 1: Using Thread subclass
        MyThread thread1 = new MyThread("Thread-1");
        thread1.start();  // Call start(), not run()!
        
        // Method 2: Using Runnable
        Thread thread2 = new Thread(new MyRunnable("Thread-2"));
        thread2.start();
        
        // Both threads run concurrently
        System.out.println("Main thread continues");
    }
}
```

## Thread States and Lifecycle

Threads go through several states: **New** (created, not started), **Runnable** (running or waiting to run), **Blocked** (waiting for a resource), **Waiting** (waiting for another thread), and **Terminated** (finished). Understanding these states helps you debug concurrent issues and control thread behavior.

```java
public class ThreadLifecycle {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            System.out.println("Worker thread started");
            try {
                Thread.sleep(2000);  // Simulating work
            } catch (InterruptedException e) {
                System.out.println("Worker interrupted");
            }
            System.out.println("Worker thread finished");
        });
        
        System.out.println("State before start: " + worker.getState());  // NEW
        
        worker.start();
        System.out.println("State after start: " + worker.getState());   // RUNNABLE
        
        Thread.sleep(1000);
        System.out.println("State during sleep: " + worker.getState());  // TIMED_WAITING
        
        worker.join();  // Main thread waits for worker to finish
        System.out.println("State after finish: " + worker.getState());  // TERMINATED
    }
}
```

## Thread Synchronization: Managing Shared Data

When multiple threads access the same data, race conditions occur — unpredictable results from interleaved access. Use the **`synchronized` keyword** to ensure only one thread accesses a method or block at a time. This protects shared state but can impact performance.

```java
public class Counter {
    private int count = 0;
    
    // Synchronized method: only one thread at a time
    public synchronized void increment() {
        count++;
    }
    
    public synchronized int getCount() {
        return count;
    }
    
    // Alternative: synchronized block (more fine-grained)
    public void incrementWithBlock() {
        synchronized (this) {
            count++;
        }
    }
}

public class SynchronizationDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        
        // Create 10 threads, each incrementing 1000 times
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    counter.increment();
                }
            });
            threads[i].start();
        }
        
        // Wait for all threads to finish
        for (Thread thread : threads) {
            thread.join();
        }
        
        System.out.println("Final count: " + counter.getCount());  // 10000
    }
}
```

## Thread Communication: wait() and notify()

Threads often need to coordinate — one thread waits while another prepares data. Use **`wait()`** to pause a thread until notified, and **`notify()`** or **`notifyAll()`** to wake waiting threads. This avoids busy-waiting (constantly checking) and improves efficiency.

```java
public class Producer implements Runnable {
    private DataBuffer buffer;
    
    public Producer(DataBuffer buffer) {
        this.buffer = buffer;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            buffer.produce("Item-" + i);
            try {
                Thread.sleep(500);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
    }
}

public class Consumer implements Runnable {
    private DataBuffer buffer;
    
    public Consumer(DataBuffer buffer) {
        this.buffer = buffer;
    }
    
    @Override
    public void run() {
        for (int i = 0; i < 5; i++) {
            buffer.consume();
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
    }
}

public class DataBuffer {
    private String data = null;
    private boolean hasData = false;
    
    public synchronized void produce(String item) {
        while (hasData) {
            try {
                wait();  // Wait until consumer reads
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
        this.data = item;
        this.hasData = true;
        System.out.println("Produced: " + item);
        notify();  // Wake consumer
    }
    
    public synchronized String consume() {
        while (!hasData) {
            try {
                wait();  // Wait until producer writes
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
        String item = this.data;
        this.hasData = false;
        System.out.println("Consumed: " + item);
        notify();  // Wake producer
        return item;
    }
}
```

> **Common Mistake:** Calling `run()` instead of `start()`. `thread.run()` executes immediately in the current thread (not concurrent). Always call `thread.start()`, which spawns a new thread. Also, modifying shared data without synchronization causes unpredictable bugs — if multiple threads touch the same object, protect it with `synchronized`.

## Best Practices for Multithreading

- **Prefer `Runnable` over extending `Thread`**: leaves room for inheritance
- **Use `Thread.sleep()` for delays**, not busy loops: saves CPU
- **Synchronize access to shared mutable state**: prevents race conditions
- **Use `synchronized` blocks (not methods)** for better performance
- **Use `join()` to wait** for threads to finish before continuing
- **Handle `InterruptedException` gracefully**: stop threads cleanly
- **Avoid deadlocks**: acquire locks in consistent order across threads
- **Consider higher-level concurrency utilities** (ExecutorService, Locks) for complex scenarios

## Real-World Example: Web Server Handling Multiple Clients

A Java web server creates a new thread for each client connection. The main thread runs a loop accepting connections, spawning a `ClientHandler` thread for each. Multiple threads run concurrently, handling requests independently — if one client is slow, others aren't blocked. Shared resources like a thread-safe connection pool use `synchronized` access. When a request requires data from a database, threads wait for the response without blocking others. This architecture allows a single server to serve hundreds or thousands of clients efficiently.

=== END FILE ===

=== FILE: src/content/core-java/11-synchronization.mdx ===
## Deep Dive: Synchronization and Thread Safety

**Synchronization** ensures that when multiple threads access shared data, they do so in an orderly, predictable way without corrupting that data. Without synchronization, threads can interfere with each other, causing data corruption, missed updates, and non-deterministic bugs. This lesson explores advanced synchronization patterns beyond basic `synchronized` keywords — including locks, atomic operations, and concurrent collections.

## The Problem: Race Conditions and Data Corruption

A **race condition** occurs when the outcome depends on the timing of thread execution. Consider a simple counter: if two threads increment simultaneously, both might read the same value, increment it, and write back the same result — a lost update. This is why shared data access must be controlled.

```java
public class RaceConditionExample {
    private int counter = 0;  // Shared data
    
    // UNSAFE: no synchronization
    public void unsafeIncrement() {
        counter++;  // This is NOT atomic: read, modify, write
    }
    
    // SAFE: synchronized
    public synchronized void safeIncrement() {
        counter++;
    }
    
    public int getCounter() {
        return counter;
    }
    
    public static void main(String[] args) throws InterruptedException {
        RaceConditionExample example = new RaceConditionExample();
        
        // 100 threads, each incrementing 1000 times
        Thread[] threads = new Thread[100];
        for (int i = 0; i < 100; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    example.unsafeIncrement();  // Without sync: often < 100,000
                    // example.safeIncrement();  // With sync: always 100,000
                }
            });
            threads[i].start();
        }
        
        for (Thread t : threads) {
            t.join();
        }
        
        System.out.println("Counter: " + example.getCounter());
    }
}
```

## Synchronized Methods and Blocks

The **`synchronized` keyword** prevents concurrent access. A synchronized method locks the entire object; only one thread can execute it at a time. A **synchronized block** locks just a portion of code, offering finer-grained control and better performance. Always synchronize at the right granularity.

```java
public class BankAccount {
    private double balance;
    private int transactionCount = 0;
    
    // Synchronized method: locks entire method
    public synchronized void withdraw(double amount) {
        if (balance >= amount) {
            balance -= amount;
            transactionCount++;
        }
    }
    
    // Synchronized block: locks just this critical section
    public void transfer(BankAccount target, double amount) {
        synchronized (this) {  // Lock source account
            if (this.balance >= amount) {
                this.balance -= amount;
                synchronized (target) {  // Lock target account
                    target.balance += amount;
                }
            }
        }
    }
    
    public synchronized double getBalance() {
        return balance;
    }
}
```

## Locks: Beyond Synchronized

The **`Lock` interface** (java.util.concurrent.locks) provides more control than `synchronized`. `ReentrantLock` allows a thread to acquire the same lock multiple times, supports timeout-based locking, and can be interrupted. Use locks for complex locking scenarios.

```java
import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;

public class LockExample {
    private int count = 0;
    private Lock lock = new ReentrantLock();
    
    public void increment() {
        lock.lock();
        try {
            count++;
        } finally {
            lock.unlock();  // Always unlock in finally
        }
    }
    
    // Try lock with timeout
    public boolean tryIncrementWithTimeout() {
        try {
            if (lock.tryLock(1, java.util.concurrent.TimeUnit.SECONDS)) {
                try {
                    count++;
                    return true;
                } finally {
                    lock.unlock();
                }
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        return false;
    }
    
    public int getCount() {
        lock.lock();
        try {
            return count;
        } finally {
            lock.unlock();
        }
    }
}
```

## Atomic Operations: Lightweight Thread Safety

**Atomic classes** (AtomicInteger, AtomicLong, AtomicReference) provide thread-safe operations without explicit locking. They use hardware-level atomic instructions, making them faster than synchronization for simple operations. Use atomic classes for counters, flags, and other simple shared values.

```java
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicBoolean;

public class AtomicExample {
    private AtomicInteger counter = new AtomicInteger(0);
    private AtomicBoolean running = new AtomicBoolean(true);
    
    public void increment() {
        counter.incrementAndGet();  // Atomic operation
    }
    
    public int getCount() {
        return counter.get();
    }
    
    public void stop() {
        running.set(false);
    }
    
    public boolean isRunning() {
        return running.get();
    }
    
    public void compareAndSwap(int expectedValue, int newValue) {
        // Atomic: only sets if current value equals expected
        counter.compareAndSet(expectedValue, newValue);
    }
    
    public static void main(String[] args) throws InterruptedException {
        AtomicExample example = new AtomicExample();
        
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 10000; j++) {
                    example.increment();
                }
            });
            threads[i].start();
        }
        
        for (Thread t : threads) {
            t.join();
        }
        
        System.out.println("Final count: " + example.getCount());  // 100,000
    }
}
```

## Concurrent Collections: Thread-Safe Data Structures

**Concurrent collections** (CopyOnWriteArrayList, ConcurrentHashMap, BlockingQueue) are designed for multithreading. They handle synchronization internally, avoiding the need for explicit locks. Use them instead of synchronizing standard collections.

```java
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;

public class ConcurrentCollectionsExample {
    public static void main(String[] args) throws InterruptedException {
        // ConcurrentHashMap: thread-safe map without full locking
        ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
        map.put("count", 0);
        
        // CopyOnWriteArrayList: thread-safe list (good for read-heavy)
        CopyOnWriteArrayList<String> list = new CopyOnWriteArrayList<>();
        list.add("Item 1");
        
        // BlockingQueue: thread-safe queue with blocking operations
        BlockingQueue<String> queue = new LinkedBlockingQueue<>();
        
        // Producer thread
        Thread producer = new Thread(() -> {
            for (int i = 1; i <= 5; i++) {
                try {
                    queue.put("Message-" + i);
                    System.out.println("Produced: Message-" + i);
                    Thread.sleep(500);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            }
        });
        
        // Consumer thread
        Thread consumer = new Thread(() -> {
            for (int i = 0; i < 5; i++) {
                try {
                    String msg = queue.take();  // Blocks if empty
                    System.out.println("Consumed: " + msg);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            }
        });
        
        producer.start();
        consumer.start();
        
        producer.join();
        consumer.join();
    }
}
```

| Synchronization Mechanism | Use Case | Performance | Complexity |
|---|---|---|---|
| **synchronized** | Simple shared state | Good | Low |
| **ReentrantLock** | Complex locking needs | Good | Medium |
| **AtomicInteger** | Simple counters, flags | Excellent | Low |
| **ConcurrentHashMap** | Shared maps | Excellent | Low |
| **BlockingQueue** | Producer-consumer | Good | Medium |

> **Common Mistake:** Synchronizing everything out of paranoia. Over-synchronization causes performance bottlenecks, deadlocks, and makes code harder to understand. Synchronize only the critical sections where data is actually shared. Also, be careful with lock ordering: if thread A locks X then Y, and thread B locks Y then X, deadlock occurs. Always acquire locks in the same order.

## Best Practices for Synchronization

- **Minimize synchronized regions**: lock only what you need, as briefly as possible
- **Use `AtomicInteger` for simple counters** instead of synchronized methods
- **Use concurrent collections** instead of manually synchronizing standard ones
- **Acquire locks in consistent order** to prevent deadlocks
- **Always release locks** (use try-finally or try-with-resources)
- **Prefer immutability**: immutable objects are inherently thread-safe
- **Document which fields are protected by which locks**: helps others understand
- **Use `volatile` for flags** that don't need full synchronization

## Real-World Example: Scalable Web Cache

A web caching layer stores frequently accessed data. Instead of synchronizing the entire cache (which would be slow), it uses `ConcurrentHashMap` for thread-safe lookups. Cache entries are immutable records, requiring no synchronization. When entries expire, background threads use `ReentrantLock` to safely update the eviction list. Atomic counters track cache hits and misses. This design scales well: hundreds of threads can read from the cache concurrently, and updates happen without blocking readers. By choosing the right synchronization tool for each part, the system achieves both safety and high performance.

=== END FILE ===

=== FILE: src/content/core-java/12-collections-framework.mdx ===
## Collections: Organizing and Managing Data

The **Java Collections Framework** is a unified architecture for storing, retrieving, and manipulating groups of objects. Instead of using arrays (fixed size) or rolling your own data structures, you use built-in collections optimized for different purposes. Collections include **Lists** (ordered, duplicates allowed), **Sets** (unique elements), **Maps** (key-value pairs), and **Queues** (ordered for retrieval). Mastering collections is essential — you'll use them constantly.

## Lists: Ordered Collections with Duplicates

A **List** maintains insertion order and allows duplicates. **ArrayList** is a resizable array (fast random access); **LinkedList** is a doubly-linked list (fast insertion/deletion at ends). Use ArrayList for most cases; use LinkedList if you frequently insert/delete at the beginning.

```java
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

public class ListExample {
    public static void main(String[] args) {
        // ArrayList: fast random access
        List<String> fruits = new ArrayList<>();
        fruits.add("Apple");
        fruits.add("Banana");
        fruits.add("Cherry");
        fruits.add("Apple");  // Duplicates allowed
        
        System.out.println("ArrayList: " + fruits);
        System.out.println("First fruit: " + fruits.get(0));
        System.out.println("Contains Banana: " + fruits.contains("Banana"));
        
        // LinkedList: efficient insertion/deletion at ends
        List<Integer> numbers = new LinkedList<>();
        numbers.add(10);
        numbers.add(20);
        numbers.add(30);
        numbers.addFirst(5);   // Insert at beginning
        numbers.addLast(40);   // Insert at end
        
        System.out.println("LinkedList: " + numbers);
        
        // Iteration
        System.out.println("Iterating:");
        for (String fruit : fruits) {
            System.out.println("  " + fruit);
        }
        
        // Remove
        fruits.remove("Apple");  // Removes first occurrence
        System.out.println("After removing Apple: " + fruits);
    }
}
```

## Sets: Unique Elements Only

A **Set** contains only unique elements (no duplicates). **HashSet** offers fast lookups (unordered); **TreeSet** keeps elements sorted; **LinkedHashSet** maintains insertion order. Use HashSet for general purposes, TreeSet when you need sorting.

```java
import java.util.HashSet;
import java.util.TreeSet;
import java.util.LinkedHashSet;
import java.util.Set;

public class SetExample {
    public static void main(String[] args) {
        // HashSet: fast, unordered
        Set<String> uniqueFruits = new HashSet<>();
        uniqueFruits.add("Apple");
        uniqueFruits.add("Banana");
        uniqueFruits.add("Cherry");
        uniqueFruits.add("Apple");  // Duplicate: ignored
        
        System.out.println("HashSet: " + uniqueFruits);  // Order unpredictable
        System.out.println("Size: " + uniqueFruits.size());  // 3
        
        // TreeSet: sorted
        Set<Integer> sortedNumbers = new TreeSet<>();
        sortedNumbers.add(30);
        sortedNumbers.add(10);
        sortedNumbers.add(20);
        sortedNumbers.add(10);  // Duplicate: ignored
        
        System.out.println("TreeSet: " + sortedNumbers);  // [10, 20, 30]
        
        // LinkedHashSet: insertion order maintained
        Set<String> linkedFruits = new LinkedHashSet<>();
        linkedFruits.add("Mango");
        linkedFruits.add("Grape");
        linkedFruits.add("Pear");
        
        System.out.println("LinkedHashSet: " + linkedFruits);
    }
}
```

## Maps: Key-Value Associations

A **Map** stores key-value pairs. **HashMap** is fast and unordered; **TreeMap** keeps keys sorted; **LinkedHashMap** maintains insertion order. Use HashMap for lookups; use TreeMap if you need keys in sorted order.

```java
import java.util.HashMap;
import java.util.TreeMap;
import java.util.Map;

public class MapExample {
    public static void main(String[] args) {
        // HashMap: fast lookups, unordered
        Map<String, Integer> studentScores = new HashMap<>();
        studentScores.put("Alice", 95);
        studentScores.put("Bob", 87);
        studentScores.put("Charlie", 92);
        
        System.out.println("HashMap: " + studentScores);
        System.out.println("Alice's score: " + studentScores.get("Alice"));
        System.out.println("Contains Bob: " + studentScores.containsKey("Bob"));
        
        // TreeMap: sorted by keys
        Map<String, String> sortedCountries = new TreeMap<>();
        sortedCountries.put("India", "New Delhi");
        sortedCountries.put("Brazil", "Brasília");
        sortedCountries.put("Canada", "Ottawa");
        
        System.out.println("TreeMap: " + sortedCountries);  // Sorted by key
        
        // Iteration
        System.out.println("All scores:");
        for (String name : studentScores.keySet()) {
            System.out.println("  " + name + ": " + studentScores.get(name));
        }
        
        // Iteration with entrySet (more efficient)
        System.out.println("Using entrySet:");
        for (Map.Entry<String, Integer> entry : studentScores.entrySet()) {
            System.out.println("  " + entry.getKey() + ": " + entry.getValue());
        }
        
        // Remove
        studentScores.remove("Bob");
        System.out.println("After removing Bob: " + studentScores);
    }
}
```

## Queues and Deques: Sequential Access

A **Queue** maintains FIFO (First-In-First-Out) order — elements are added at the end and removed from the front. A **Deque** (double-ended queue) allows insertion/removal at both ends. Use queues for tasks needing sequential processing; use deques for flexible access patterns.

```java
import java.util.Queue;
import java.util.Deque;
import java.util.LinkedList;

public class QueueExample {
    public static void main(String[] args) {
        // Queue: FIFO
        Queue<String> taskQueue = new LinkedList<>();
        taskQueue.offer("Task 1");
        taskQueue.offer("Task 2");
        taskQueue.offer("Task 3");
        
        System.out.println("Queue: " + taskQueue);
        System.out.println("Next task: " + taskQueue.poll());  // Remove from front
        System.out.println("Peek: " + taskQueue.peek());       // View front without removing
        
        // Deque: double-ended
        Deque<Integer> deque = new LinkedList<>();
        deque.addFirst(1);
        deque.addLast(2);
        deque.addFirst(0);
        
        System.out.println("Deque: " + deque);
        System.out.println("Remove first: " + deque.removeFirst());
        System.out.println("Remove last: " + deque.removeLast());
    }
}
```

## Common Collection Algorithms

Java provides utility methods for common operations: **sorting**, **searching**, **reversing**, **shuffling**. The **Collections** class (note: singular "Collection" for interface, plural for utility) provides these static methods.

```java
import java.util.Collections;
import java.util.ArrayList;
import java.util.List;

public class CollectionAlgorithms {
    public static void main(String[] args) {
        List<Integer> numbers = new ArrayList<>();
        numbers.add(5);
        numbers.add(2);
        numbers.add(8);
        numbers.add(1);
        numbers.add(9);
        
        System.out.println("Original: " + numbers);
        
        // Sort
        Collections.sort(numbers);
        System.out.
```


## License: unknown
https://github.com/Amit2me/masterjavaproject/blob/566cbf86af0f8e4f9435997598294257b7dbd21d/src/main/java/com/masterjava/core/collections/CollectionsDemo.java

```
=== FILE: src/content/core-java/07-types-of-class.mdx ===
## Understanding Different Types of Classes

Java provides several class types beyond regular classes, each designed for specific purposes. **Static classes**, **abstract classes**, **inner classes**, **anonymous classes**, and **records** (Java 16+) solve different problems in different contexts. Knowing when and how to use each type makes your code more organized and expressive. Most code uses regular classes, but understanding these variations helps you write more elegant, efficient solutions.

## Static Nested Classes: Classes Within Classes

A **static nested class** is defined inside another class but behaves like a regular class with an important difference: it can be accessed without creating an instance of the outer class. Use static nested classes to logically group related classes and improve code organization. Static nested classes can access only static members of the outer class, not instance variables.

```java
public class OuterClass {
    private static String outerStaticMessage = "Shared message";
    private String outerInstanceMessage = "Instance-specific";
    
    // Static nested class
    public static class StaticNestedClass {
        public void display() {
            System.out.println("Static nested class");
            System.out.println(outerStaticMessage);
            // System.out.println(outerInstanceMessage);  // ERROR: can't access instance members
        }
    }
    
    public static void main(String[] args) {
        // Create static nested class without outer instance
        OuterClass.StaticNestedClass nested = new OuterClass.StaticNestedClass();
        nested.display();
    }
}
```

## Inner Classes: Nested with Access to Outer Scope

An **inner class** (non-static nested class) has full access to the outer class's members, including private ones. Inner classes are tightly coupled to an outer class instance — you must create an outer instance first. Use inner classes when the class is tightly related to the outer class and needs access to its private data.

```java
public class OuterClass {
    private String outerMessage = "Hello from outer";
    
    public class InnerClass {
        private String innerMessage = "Hello from inner";
        
        public void display() {
            System.out.println(innerMessage);
            System.out.println(outerMessage);  // Can access outer's private members
        }
    }
    
    public static void main(String[] args) {
        // Must create outer instance first
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        inner.display();
    }
}
```

## Anonymous Classes: Quick Implementations on the Fly

An **anonymous class** is a class without a name, defined and instantiated in a single expression. Use anonymous classes for simple, one-off implementations, especially when implementing interfaces or extending classes with minimal customization. They're common in event listeners, callbacks, and testing.

```java
public interface Greeting {
    void greet(String name);
}

public class AnonymousClassExample {
    public static void main(String[] args) {
        // Anonymous class implementing interface
        Greeting formalGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Good day, " + name);
            }
        };
        
        formalGreeting.greet("Alice");  // Good day, Alice
        
        // Another anonymous class with different behavior
        Greeting casualGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Hey " + name + "!");
            }
        };
        
        casualGreeting.greet("Bob");  // Hey Bob!
    }
}
```

## Records: Immutable Data Carriers (Java 16+)

**Records** are a concise way to create immutable classes that primarily carry data. A record automatically generates constructor, getters, `equals()`, `hashCode()`, and `toString()` methods. Use records for simple data holders like DTOs (Data Transfer Objects), configuration objects, or return types. Records are final and cannot be extended.

```java
// Record: compact syntax for immutable data class
public record Person(String name, int age) {
    // Automatically generates:
    // - constructor: Person(String name, int age)
    // - getters: name() and age()
    // - equals(), hashCode(), toString()
}

public class RecordExample {
    public static void main(String[] args) {
        Person person = new Person("Charlie", 28);
        
        System.out.println(person.name());   // Charlie
        System.out.println(person.age());    // 28
        System.out.println(person);          // Person[name=Charlie, age=28]
        
        Person person2 = new Person("Charlie", 28);
        System.out.println(person.equals(person2));  // true (auto-generated equals)
    }
}
```

## Enum Classes: Representing Fixed Sets of Constants

An **enum** (enumeration) is a special class representing a fixed set of constants. Enums are type-safe — the compiler catches invalid values. Use enums for fixed sets of related values like status codes, directions, colors, or days of the week. Enums can have attributes and methods.

```java
public enum Color {
    RED("FF0000"),
    GREEN("00FF00"),
    BLUE("0000FF"),
    YELLOW("FFFF00");
    
    private final String hexCode;
    
    // Constructor
    Color(String hexCode) {
        this.hexCode = hexCode;
    }
    
    public String getHexCode() {
        return hexCode;
    }
}

public class EnumExample {
    public static void main(String[] args) {
        Color selectedColor = Color.RED;
        System.out.println("Color: " + selectedColor);
        System.out.println("Hex code: " + selectedColor.getHexCode());
        
        // Iterate all values
        for (Color color : Color.values()) {
            System.out.println(color + " -> " + color.getHexCode());
        }
        
        // Type-safe: Color color = Color.PURPLE;  // ERROR: PURPLE doesn't exist
    }
}
```

| Class Type | Definition | Access | Use Case | Example |
|-----------|-----------|--------|----------|---------|
| **Regular Class** | Top-level, standalone | Via instance | General purpose | `class Dog { }` |
| **Static Nested** | Inside another class, static | Without outer instance | Logical grouping | `OuterClass.NestedClass nested = new OuterClass.NestedClass()` |
| **Inner Class** | Inside another class, non-static | Requires outer instance | Tight coupling needed | `Outer o = new Outer(); Outer.Inner i = o.new Inner()` |
| **Anonymous Class** | Unnamed, one-off | Inline instantiation | Listeners, callbacks | `new Interface() { @Override ... }` |
| **Record** | Immutable data carrier | Via auto-generated accessors | DTOs, data holders | `record Point(int x, int y)` |
| **Enum** | Fixed set of constants | Static constants | Status, fixed options | `enum Status { ACTIVE, INACTIVE }` |

> **Common Mistake:** Using inner classes when static nested classes would work. Inner classes create unnecessary dependencies on outer class instances and can cause memory leaks if the outer instance is long-lived. If your nested class doesn't need outer instance access, make it `static`. This decouples the classes and improves garbage collection.

## Best Practices for Different Class Types

- **Prefer regular classes** for most code; they're straightforward and flexible
- **Use static nested classes** to organize related classes without creating instance dependencies
- **Use inner classes only when necessary** — they increase coupling and memory usage
- **Replace anonymous classes with lambdas** (Java 8+) for simpler, cleaner code
- **Use records for data holders**: they're type-safe and reduce boilerplate
- **Use enums for fixed sets of values**: they're safer than string/int constants
- **Avoid nested classes getting too deep**: 2-3 levels is usually the limit for readability

## Real-World Example: Game Development with Mixed Class Types

A game engine uses an **outer class** `Game` managing the game state, an **inner class** `Player` tightly coupled to game logic with direct access to game variables, an **enum** `Direction` for movement (UP, DOWN, LEFT, RIGHT), and **records** `Position(int x, int y)` and `GameEvent(String type, long timestamp)` for immutable data. Anonymous classes handle button click listeners in the UI. A **static nested class** `GameConfig` holds configuration constants like difficulty levels. By choosing the right class type for each responsibility, the codebase is organized, type-safe, and maintainable.

=== END FILE ===

=== FILE: src/content/core-java/08-access-modifiers.mdx ===
## Controlling Access with Modifiers

**Access modifiers** control where code can access a class, method, or field from. Java provides four levels: `public` (accessible everywhere), `protected` (accessible in same package and subclasses), **package-private** (accessible only in same package, the default), and `private` (accessible only in the same class). Proper use of access modifiers is fundamental to encapsulation and prevents other code from misusing your classes.

## Public: Accessible from Anywhere

The **`public`** modifier means any code anywhere can access the class, method, or field. Use `public` for your main API — the interfaces others depend on. A `public` class must be in its own file with the same name. Every `public` class, method, and field is part of your code's contract; changing them later breaks other code relying on them.

```java
// File: Calculator.java
public class Calculator {
    // Public method: anyone can call this
    public int add(int a, int b) {
        return a + b;
    }
    
    public int multiply(int a, int b) {
        return a * b;
    }
}

// File: MyApp.java
public class MyApp {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        int result = calc.add(5, 3);
        System.out.println(result);  // 8 - works fine
    }
}
```

## Private: Hidden from Outside Access

The **`private`** modifier is the most restrictive — only the class itself can access it. Use `private` for implementation details you don't want others using directly. Private methods and fields give you freedom to change internal logic without breaking other code. This is the core of encapsulation.

```java
public class BankAccount {
    private double balance;  // Private: others can't access directly
    private String accountNumber;
    
    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }
    
    // Private method: internal helper, not part of public API
    private void validateAmount(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
    }
    
    // Public method: controlled access to balance
    public double getBalance() {
        return balance;
    }
    
    public void deposit(double amount) {
        validateAmount(amount);  // Call private helper
        balance += amount;
    }
    
    public void withdraw(double amount) {
        validateAmount(amount);
        if (amount > balance) {
            throw new IllegalArgumentException("Insufficient funds");
        }
        balance -= amount;
    }
}
```

## Protected: For Subclasses and Same Package

The **`protected`** modifier allows access from the same package and from any subclass, even if the subclass is in a different package. Use `protected` for methods and fields meant for subclasses to override or use. It's less restrictive than private but more controlled than public.

```java
public class Animal {
    protected String name;  // Protected: subclasses can access
    protected int age;
    
    protected void makeSound() {  // Protected: subclasses can override
        System.out.println(name + " makes a sound");
    }
}

public class Dog extends Animal {
    public Dog(String name, int age) {
        this.name = name;  // Can access protected from parent
        this.age = age;
    }
    
    @Override
    protected void makeSound() {  // Override protected method
        System.out.println(name + " barks");
    }
}
```

## Package-Private: Default Access Within a Package

When you don't specify any modifier (the default), a class or member is **package-private** — accessible only within its package. This is useful for internal classes you don't want exposed publicly. Use package-private for implementation details within a package.

```java
// File: com/example/database/Database.java
package com.example.database;

// No modifier = package-private, can't be used outside this package
class DatabaseConnection {  // package-private class
    void connect() {
        System.out.println("Connecting to database");
    }
}

// File: com/example/database/UserRepository.java
package com.example.database;

public class UserRepository {  // public class
    private DatabaseConnection connection;  // package-private class
    
    void getUser(int id) {  // package-private method
        connection.connect();  // Can access within package
    }
}

// File: com/example/Main.java
package com.example;

public class Main {
    public static void main(String[] args) {
        // UserRepository repo = new UserRepository();  // OK: public class
        // DatabaseConnection conn = new DatabaseConnection();  // ERROR: not accessible
    }
}
```

| Modifier | Same Class | Same Package | Subclass (Different Package) | Outside Package |
|----------|-----------|--------------|------|----------|
| `private` | ✓ | ✗ | ✗ | ✗ |
| (package-private) | ✓ | ✓ | ✗ | ✗ |
| `protected` | ✓ | ✓ | ✓ | ✗ |
| `public` | ✓ | ✓ | ✓ | ✓ |

## Access Modifier Rules and Restrictions

Every class member must have an access level. For **classes**, you can use only `public` or package-private (default). For **methods and fields**, you can use all four. Nested classes can use all four. A public class's public methods cannot return or accept private inner classes as parameters — that would violate access rules. Plan your API carefully: exposing something as public is hard to take back.

```java
public class APIDesign {
    // Good: private implementation class
    private static class InternalProcessor {
        void process() { }
    }
    
    // Good: public interface/method is the contract
    public void doWork() {
        InternalProcessor processor = new InternalProcessor();
        processor.process();
    }
}

// Client code sees only the public method, not the internal implementation
class ClientCode {
    public static void main(String[] args) {
        APIDesign api = new APIDesign();
        api.doWork();  // Only this is accessible
    }
}
```

> **Common Mistake:** Making everything public for convenience. It seems easier now ("they might need it"), but pollutes your API and locks you into backward compatibility. Future changes risk breaking client code. Be conservative: start `private`, expose as `protected` or `public` only when needed. You can always loosen restrictions later, but tightening them breaks existing code.

## Best Practices for Access Modifiers

- **Make fields `private` by default**: expose through getters/setters only if needed
- **Make methods `public` only if they're part of your intended API**
- **Use `protected` for methods subclasses should override**: not for random access
- **Prefer package-private for internal implementation classes**: keeps public API small
- **A public class should have few public members**: reduces coupling and surface area
- **Follow the principle of least privilege**: give minimum access needed
- **Document why access levels were chosen**: helps maintainers understand intent

## Real-World Example: E-Commerce Library

A payment processing library has a `public` `PaymentProcessor` class with a `public` `processPayment()` method as its API. Internally, it uses package-private `PaymentValidator`, `EncryptionHandler`, and `DatabaseConnector` classes hidden from users. Fields like `apiKey` and `database` are `private` with no getters — completely hidden. Protected methods in a `public` abstract class `PaymentGateway` allow payment providers (customers' subclasses) to implement their own gateways. By carefully controlling visibility, the library's authors can refactor internals, fix bugs, and optimize without breaking client code that depends only on the public API.

=== END FILE ===

=== FILE: src/content/core-java/09-exception-handling.mdx ===
## Understanding Exceptions and Error Handling

An **exception** is an event that disrupts normal program flow — like trying to divide by zero, accessing a null object, or opening a missing file. **Exception handling** lets you detect these problems and respond gracefully instead of crashing. Java's exception system separates error handling code from business logic, making programs more robust and readable. Proper exception handling is essential for production code.

## Try-Catch-Finally: The Basics

Use a **`try` block** to wrap code that might throw an exception. A **`catch` block** handles the exception if one occurs. A **`finally` block** (optional) runs whether an exception occurred or not — use it for cleanup. This structure lets you separate risky code from error handling.

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ExceptionHandling {
    public static void main(String[] args) {
        try {
            // Risky code that might throw an exception
            File file = new File("nonexistent.txt");
            Scanner scanner = new Scanner(file);
            String line = scanner.nextLine();
            System.out.println(line);
            
        } catch (FileNotFoundException e) {
            // Handle this specific exception
            System.out.println("File not found: " + e.getMessage());
            
        } finally {
            // Runs regardless: cleanup code
            System.out.println("Attempt to read file completed");
        }
    }
}
```

## Checked vs Unchecked Exceptions

**Checked exceptions** (subclasses of `Exception`) must be caught or declared with `throws`; the compiler enforces this. Common checked exceptions: `IOException`, `SQLException`, `FileNotFoundException`. **Unchecked exceptions** (subclasses of `RuntimeException`) occur at runtime and don't require explicit handling. Common unchecked exceptions: `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException`.

```java
public class ExceptionTypes {
    // Method that throws a checked exception
    public void readFile(String filename) throws FileNotFoundException {
        File file = new File(filename);
        Scanner scanner = new Scanner(file);  // throws FileNotFoundException
    }
    
    // Caller must handle checked exception
    public void callReadFile() {
        try {
            readFile("data.txt");
        } catch (FileNotFoundException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
    
    // Unchecked exception example
    public int divide(int a, int b) {
        return a / b;  // throws ArithmeticException if b is 0
    }
    
    public static void main(String[] args) {
        ExceptionTypes handler = new ExceptionTypes();
        
        // Checked: must handle
        handler.callReadFile();
        
        // Unchecked: handling is optional (but recommended)
        try {
            int result = handler.divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}
```

## Multiple Catch Blocks and Exception Hierarchy

You can catch multiple exceptions in separate `catch` blocks. Java tries them in order, so place more specific exceptions before general ones. Java 7+ allows catching multiple exceptions in a single `catch` with the pipe operator `|`.

```java
public class MultiCatchExample {
    public void processUserInput(String[] data) {
        try {
            // Multiple risky operations
            String name = data[0];         // ArrayIndexOutOfBoundsException
            int age = Integer.parseInt(name);  // NumberFormatException
            System.out.println("Name: " + name + ", Age: " + age);
            
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Missing data: " + e.getMessage());
            
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format: " + e.getMessage());
            
        } catch (Exception e) {
            // General fallback: must be last
            System.out.println("Unexpected error: " + e.getMessage());
        }
    }
    
    // Java 7+: catch multiple exceptions at once
    public void processInput(String[] data) {
        try {
            String name = data[0];
            int age = Integer.parseInt(name);
            
        } catch (ArrayIndexOutOfBoundsException | NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

## Throwing Exceptions: Creating Your Own Errors

Use the **`throw` keyword** to explicitly throw an exception. This is useful when you detect invalid conditions and want to alert callers. You can throw built-in exceptions or create custom exceptions by extending `Exception` or `RuntimeException`.

```java
public class UserValidator {
    public void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Age must be between 0 and 150");
        }
        System.out.println("Age valid: " + age);
    }
    
    public void validateEmail(String email) throws InvalidEmailException {
        if (!email.contains("@")) {
            throw new InvalidEmailException("Email must contain @");
        }
        System.out.println("Email valid: " + email);
    }
}

// Custom exception
public class InvalidEmailException extends Exception {
    public InvalidEmailException(String message) {
        super(message);
    }
}

public class ValidationDemo {
    public static void main(String[] args) {
        UserValidator validator = new UserValidator();
        
        try {
            validator.validateAge(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
        
        try {
            validator.validateEmail("invalid-email");
        } catch (InvalidEmailException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}
```

## Try-With-Resources: Automatic Resource Management

The **try-with-resources** statement (Java 7+) automatically closes resources (files, connections, streams) even if an exception occurs. Any resource implementing `AutoCloseable` can be used. This eliminates the need for explicit `finally` blocks just for cleanup.

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class TryWithResourcesExample {
    public void readFile(String filename) {
        // try-with-resources: automatically closes BufferedReader
        try (BufferedReader reader = new BufferedReader(new FileReader(filename))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("Error reading file: " + e.getMessage());
        }
        // reader is automatically closed here
    }
    
    public static void main(String[] args) {
        TryWithResourcesExample app = new TryWithResourcesExample();
        app.readFile("data.txt");
    }
}
```

| Exception Type | Checked? | When it Occurs | Examples |
|---|---|---|---|
| **Checked** | Yes, must handle | Known, predictable problems | `IOException`, `SQLException`, `FileNotFoundException` |
| **Unchecked (Runtime)** | No, optional | Logic errors, unexpected conditions | `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException` |
| **Error** | No | Serious JVM problems | `OutOfMemoryError`, `StackOverflowError` |

> **Common Mistake:** Catching `Exception` too broadly. `catch (Exception e) { }` silently swallows all errors, making debugging impossible. Catch specific exceptions instead. If you need a general fallback, log it and re-throw: `catch (Exception e) { log.error(e); throw e; }`. Also, avoid empty catch blocks — always log or handle somehow.

## Best Practices for Exception Handling

- **Catch specific exceptions**, not generic `Exception`
- **Provide meaningful error messages**: help yourself and others debug
- **Use try-with-resources** for files, connections, streams (Java 7+)
- **Don't ignore exceptions**: always log or handle them
- **Use unchecked exceptions for programming errors** (conditions callers can't fix)
- **Use checked exceptions for recoverable conditions** (callers can retry)
- **Log at the point where you handle**, not at every level
- **Clean up in `finally` blocks or try-with-resources**, not in catch blocks

## Real-World Example: Database Operation Handler

A banking system wraps database operations in try-catch-finally: the `try` block executes a transaction, `catch` blocks handle `SQLException` (database down), `DataNotFoundException` (account not found), and log each differently. The `finally` block closes the database connection. When an error occurs, the system logs it with full context (account ID, operation type), notifies the user with a user-friendly message, and maintains data integrity. By properly handling exceptions, the bank's systems stay reliable and trustworthy even when things go wrong.

=== END FILE ===

=== FILE: src/content/core-java/10-multithreading.mdx ===
## Concurrency: Running Code in Parallel

**Multithreading** allows multiple tasks to run concurrently (seemingly at the same time) within a single program. A **thread** is a lightweight process. On multi-core processors, threads truly run in parallel; on single cores, the OS switches between threads rapidly. Multithreading is essential for responsive applications, server handling multiple clients, and performing time-consuming tasks without blocking the UI.

## Creating Threads: Two Approaches

**Method 1**: Extend the **`Thread` class** and override the `run()` method. **Method 2**: Implement the **`Runnable` interface** and pass it to a `Thread` constructor. The Runnable approach is preferred because Java doesn't support multiple inheritance — implementing Runnable leaves room for extending another class.

```java
// Method 1: Extend Thread
public class MyThread extends Thread {
    private String name;
    
    public MyThread(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);  // Pause for 1 second
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

// Method 2: Implement Runnable (preferred)
public class MyRunnable implements Runnable {
    private String name;
    
    public MyRunnable(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        // Method 1: Using Thread subclass
        MyThread thread1 = new MyThread("Thread-1");
        thread1.start();  // Call start(), not run()!
        
        // Method 2: Using Runnable
        Thread thread2 = new Thread(new MyRunnable("Thread-2"));
        thread2.start();
        
        // Both threads run concurrently
        System.out.println("Main thread continues");
    }
}
```

## Thread States and Lifecycle

Threads go through several states: **New** (created, not started), **Runnable** (running or waiting to run), **Blocked** (waiting for a resource), **Waiting** (waiting for another thread), and **Terminated** (finished). Understanding these states helps you debug concurrent issues and control thread behavior.

```java
public class ThreadLifecycle {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            System.out.println("Worker thread started");
            try {
                Thread.sleep(2000);  // Simulating work
            } catch (InterruptedException e) {
                System.out.println("Worker interrupted");
            }
            System.out.println("Worker thread finished");
        });
        
        System.out.println("State before start: " + worker.getState());  // NEW
        
        worker.start();
        System.out.println("State after start: " + worker.getState());   // RUNNABLE
        
        Thread.sleep(1000);
        System.out.println("State during sleep: " + worker.getState());  // TIMED_WAITING
        
        worker.join();  // Main thread waits for worker to finish
        System.out.println("State after finish: " + worker.getState());  // TERMINATED
    }
}
```

## Thread Synchronization: Managing Shared Data

When multiple threads access the same data, race conditions occur — unpredictable results from interleaved access. Use the **`synchronized` keyword** to ensure only one thread accesses a method or block at a time. This protects shared state but can impact performance.

```java
public class Counter {
    private int count = 0;
    
    // Synchronized method: only one thread at a time
    public synchronized void increment() {
        count++;
    }
    
    public synchronized int getCount() {
        return count;
    }
    
    // Alternative: synchronized block (more fine-grained)
    public void incrementWithBlock() {
        synchronized (this) {
            count++;
        }
    }
}

public class SynchronizationDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        
        // Create 10 threads, each incrementing 1000 times
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    counter.increment();
                }
            });
            threads[i].start();
        }
        
        // Wait for all threads to finish
        for (Thread thread : threads) {
            thread.join();
        }
        
        System.out.println("Final count: " + counter.getCount());  // 10000
    }
}
```

## Thread Communication: wait() and notify()

Threads often need to coordinate — one thread waits while another prepares data. Use **`wait()`** to pause a thread until notified, and **`notify()`** or **`notifyAll()`** to wake waiting threads. This avoids busy-waiting (constantly checking) and improves efficiency.

```java
public class Producer implements Runnable {
    private DataBuffer buffer;
    
    public Producer(DataBuffer buffer) {
        this.buffer = buffer;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            buffer.produce("Item-" + i);
            try {
                Thread.sleep(500);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
    }
}

public class Consumer implements Runnable {
    private DataBuffer buffer;
    
    public Consumer(DataBuffer buffer) {
        this.buffer = buffer;
    }
    
    @Override
    public void run() {
        for (int i = 0; i < 5; i++) {
            buffer.consume();
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
    }
}

public class DataBuffer {
    private String data = null;
    private boolean hasData = false;
    
    public synchronized void produce(String item) {
        while (hasData) {
            try {
                wait();  // Wait until consumer reads
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
        this.data = item;
        this.hasData = true;
        System.out.println("Produced: " + item);
        notify();  // Wake consumer
    }
    
    public synchronized String consume() {
        while (!hasData) {
            try {
                wait();  // Wait until producer writes
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
        String item = this.data;
        this.hasData = false;
        System.out.println("Consumed: " + item);
        notify();  // Wake producer
        return item;
    }
}
```

> **Common Mistake:** Calling `run()` instead of `start()`. `thread.run()` executes immediately in the current thread (not concurrent). Always call `thread.start()`, which spawns a new thread. Also, modifying shared data without synchronization causes unpredictable bugs — if multiple threads touch the same object, protect it with `synchronized`.

## Best Practices for Multithreading

- **Prefer `Runnable` over extending `Thread`**: leaves room for inheritance
- **Use `Thread.sleep()` for delays**, not busy loops: saves CPU
- **Synchronize access to shared mutable state**: prevents race conditions
- **Use `synchronized` blocks (not methods)** for better performance
- **Use `join()` to wait** for threads to finish before continuing
- **Handle `InterruptedException` gracefully**: stop threads cleanly
- **Avoid deadlocks**: acquire locks in consistent order across threads
- **Consider higher-level concurrency utilities** (ExecutorService, Locks) for complex scenarios

## Real-World Example: Web Server Handling Multiple Clients

A Java web server creates a new thread for each client connection. The main thread runs a loop accepting connections, spawning a `ClientHandler` thread for each. Multiple threads run concurrently, handling requests independently — if one client is slow, others aren't blocked. Shared resources like a thread-safe connection pool use `synchronized` access. When a request requires data from a database, threads wait for the response without blocking others. This architecture allows a single server to serve hundreds or thousands of clients efficiently.

=== END FILE ===

=== FILE: src/content/core-java/11-synchronization.mdx ===
## Deep Dive: Synchronization and Thread Safety

**Synchronization** ensures that when multiple threads access shared data, they do so in an orderly, predictable way without corrupting that data. Without synchronization, threads can interfere with each other, causing data corruption, missed updates, and non-deterministic bugs. This lesson explores advanced synchronization patterns beyond basic `synchronized` keywords — including locks, atomic operations, and concurrent collections.

## The Problem: Race Conditions and Data Corruption

A **race condition** occurs when the outcome depends on the timing of thread execution. Consider a simple counter: if two threads increment simultaneously, both might read the same value, increment it, and write back the same result — a lost update. This is why shared data access must be controlled.

```java
public class RaceConditionExample {
    private int counter = 0;  // Shared data
    
    // UNSAFE: no synchronization
    public void unsafeIncrement() {
        counter++;  // This is NOT atomic: read, modify, write
    }
    
    // SAFE: synchronized
    public synchronized void safeIncrement() {
        counter++;
    }
    
    public int getCounter() {
        return counter;
    }
    
    public static void main(String[] args) throws InterruptedException {
        RaceConditionExample example = new RaceConditionExample();
        
        // 100 threads, each incrementing 1000 times
        Thread[] threads = new Thread[100];
        for (int i = 0; i < 100; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    example.unsafeIncrement();  // Without sync: often < 100,000
                    // example.safeIncrement();  // With sync: always 100,000
                }
            });
            threads[i].start();
        }
        
        for (Thread t : threads) {
            t.join();
        }
        
        System.out.println("Counter: " + example.getCounter());
    }
}
```

## Synchronized Methods and Blocks

The **`synchronized` keyword** prevents concurrent access. A synchronized method locks the entire object; only one thread can execute it at a time. A **synchronized block** locks just a portion of code, offering finer-grained control and better performance. Always synchronize at the right granularity.

```java
public class BankAccount {
    private double balance;
    private int transactionCount = 0;
    
    // Synchronized method: locks entire method
    public synchronized void withdraw(double amount) {
        if (balance >= amount) {
            balance -= amount;
            transactionCount++;
        }
    }
    
    // Synchronized block: locks just this critical section
    public void transfer(BankAccount target, double amount) {
        synchronized (this) {  // Lock source account
            if (this.balance >= amount) {
                this.balance -= amount;
                synchronized (target) {  // Lock target account
                    target.balance += amount;
                }
            }
        }
    }
    
    public synchronized double getBalance() {
        return balance;
    }
}
```

## Locks: Beyond Synchronized

The **`Lock` interface** (java.util.concurrent.locks) provides more control than `synchronized`. `ReentrantLock` allows a thread to acquire the same lock multiple times, supports timeout-based locking, and can be interrupted. Use locks for complex locking scenarios.

```java
import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;

public class LockExample {
    private int count = 0;
    private Lock lock = new ReentrantLock();
    
    public void increment() {
        lock.lock();
        try {
            count++;
        } finally {
            lock.unlock();  // Always unlock in finally
        }
    }
    
    // Try lock with timeout
    public boolean tryIncrementWithTimeout() {
        try {
            if (lock.tryLock(1, java.util.concurrent.TimeUnit.SECONDS)) {
                try {
                    count++;
                    return true;
                } finally {
                    lock.unlock();
                }
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        return false;
    }
    
    public int getCount() {
        lock.lock();
        try {
            return count;
        } finally {
            lock.unlock();
        }
    }
}
```

## Atomic Operations: Lightweight Thread Safety

**Atomic classes** (AtomicInteger, AtomicLong, AtomicReference) provide thread-safe operations without explicit locking. They use hardware-level atomic instructions, making them faster than synchronization for simple operations. Use atomic classes for counters, flags, and other simple shared values.

```java
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicBoolean;

public class AtomicExample {
    private AtomicInteger counter = new AtomicInteger(0);
    private AtomicBoolean running = new AtomicBoolean(true);
    
    public void increment() {
        counter.incrementAndGet();  // Atomic operation
    }
    
    public int getCount() {
        return counter.get();
    }
    
    public void stop() {
        running.set(false);
    }
    
    public boolean isRunning() {
        return running.get();
    }
    
    public void compareAndSwap(int expectedValue, int newValue) {
        // Atomic: only sets if current value equals expected
        counter.compareAndSet(expectedValue, newValue);
    }
    
    public static void main(String[] args) throws InterruptedException {
        AtomicExample example = new AtomicExample();
        
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 10000; j++) {
                    example.increment();
                }
            });
            threads[i].start();
        }
        
        for (Thread t : threads) {
            t.join();
        }
        
        System.out.println("Final count: " + example.getCount());  // 100,000
    }
}
```

## Concurrent Collections: Thread-Safe Data Structures

**Concurrent collections** (CopyOnWriteArrayList, ConcurrentHashMap, BlockingQueue) are designed for multithreading. They handle synchronization internally, avoiding the need for explicit locks. Use them instead of synchronizing standard collections.

```java
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;

public class ConcurrentCollectionsExample {
    public static void main(String[] args) throws InterruptedException {
        // ConcurrentHashMap: thread-safe map without full locking
        ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
        map.put("count", 0);
        
        // CopyOnWriteArrayList: thread-safe list (good for read-heavy)
        CopyOnWriteArrayList<String> list = new CopyOnWriteArrayList<>();
        list.add("Item 1");
        
        // BlockingQueue: thread-safe queue with blocking operations
        BlockingQueue<String> queue = new LinkedBlockingQueue<>();
        
        // Producer thread
        Thread producer = new Thread(() -> {
            for (int i = 1; i <= 5; i++) {
                try {
                    queue.put("Message-" + i);
                    System.out.println("Produced: Message-" + i);
                    Thread.sleep(500);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            }
        });
        
        // Consumer thread
        Thread consumer = new Thread(() -> {
            for (int i = 0; i < 5; i++) {
                try {
                    String msg = queue.take();  // Blocks if empty
                    System.out.println("Consumed: " + msg);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            }
        });
        
        producer.start();
        consumer.start();
        
        producer.join();
        consumer.join();
    }
}
```

| Synchronization Mechanism | Use Case | Performance | Complexity |
|---|---|---|---|
| **synchronized** | Simple shared state | Good | Low |
| **ReentrantLock** | Complex locking needs | Good | Medium |
| **AtomicInteger** | Simple counters, flags | Excellent | Low |
| **ConcurrentHashMap** | Shared maps | Excellent | Low |
| **BlockingQueue** | Producer-consumer | Good | Medium |

> **Common Mistake:** Synchronizing everything out of paranoia. Over-synchronization causes performance bottlenecks, deadlocks, and makes code harder to understand. Synchronize only the critical sections where data is actually shared. Also, be careful with lock ordering: if thread A locks X then Y, and thread B locks Y then X, deadlock occurs. Always acquire locks in the same order.

## Best Practices for Synchronization

- **Minimize synchronized regions**: lock only what you need, as briefly as possible
- **Use `AtomicInteger` for simple counters** instead of synchronized methods
- **Use concurrent collections** instead of manually synchronizing standard ones
- **Acquire locks in consistent order** to prevent deadlocks
- **Always release locks** (use try-finally or try-with-resources)
- **Prefer immutability**: immutable objects are inherently thread-safe
- **Document which fields are protected by which locks**: helps others understand
- **Use `volatile` for flags** that don't need full synchronization

## Real-World Example: Scalable Web Cache

A web caching layer stores frequently accessed data. Instead of synchronizing the entire cache (which would be slow), it uses `ConcurrentHashMap` for thread-safe lookups. Cache entries are immutable records, requiring no synchronization. When entries expire, background threads use `ReentrantLock` to safely update the eviction list. Atomic counters track cache hits and misses. This design scales well: hundreds of threads can read from the cache concurrently, and updates happen without blocking readers. By choosing the right synchronization tool for each part, the system achieves both safety and high performance.

=== END FILE ===

=== FILE: src/content/core-java/12-collections-framework.mdx ===
## Collections: Organizing and Managing Data

The **Java Collections Framework** is a unified architecture for storing, retrieving, and manipulating groups of objects. Instead of using arrays (fixed size) or rolling your own data structures, you use built-in collections optimized for different purposes. Collections include **Lists** (ordered, duplicates allowed), **Sets** (unique elements), **Maps** (key-value pairs), and **Queues** (ordered for retrieval). Mastering collections is essential — you'll use them constantly.

## Lists: Ordered Collections with Duplicates

A **List** maintains insertion order and allows duplicates. **ArrayList** is a resizable array (fast random access); **LinkedList** is a doubly-linked list (fast insertion/deletion at ends). Use ArrayList for most cases; use LinkedList if you frequently insert/delete at the beginning.

```java
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

public class ListExample {
    public static void main(String[] args) {
        // ArrayList: fast random access
        List<String> fruits = new ArrayList<>();
        fruits.add("Apple");
        fruits.add("Banana");
        fruits.add("Cherry");
        fruits.add("Apple");  // Duplicates allowed
        
        System.out.println("ArrayList: " + fruits);
        System.out.println("First fruit: " + fruits.get(0));
        System.out.println("Contains Banana: " + fruits.contains("Banana"));
        
        // LinkedList: efficient insertion/deletion at ends
        List<Integer> numbers = new LinkedList<>();
        numbers.add(10);
        numbers.add(20);
        numbers.add(30);
        numbers.addFirst(5);   // Insert at beginning
        numbers.addLast(40);   // Insert at end
        
        System.out.println("LinkedList: " + numbers);
        
        // Iteration
        System.out.println("Iterating:");
        for (String fruit : fruits) {
            System.out.println("  " + fruit);
        }
        
        // Remove
        fruits.remove("Apple");  // Removes first occurrence
        System.out.println("After removing Apple: " + fruits);
    }
}
```

## Sets: Unique Elements Only

A **Set** contains only unique elements (no duplicates). **HashSet** offers fast lookups (unordered); **TreeSet** keeps elements sorted; **LinkedHashSet** maintains insertion order. Use HashSet for general purposes, TreeSet when you need sorting.

```java
import java.util.HashSet;
import java.util.TreeSet;
import java.util.LinkedHashSet;
import java.util.Set;

public class SetExample {
    public static void main(String[] args) {
        // HashSet: fast, unordered
        Set<String> uniqueFruits = new HashSet<>();
        uniqueFruits.add("Apple");
        uniqueFruits.add("Banana");
        uniqueFruits.add("Cherry");
        uniqueFruits.add("Apple");  // Duplicate: ignored
        
        System.out.println("HashSet: " + uniqueFruits);  // Order unpredictable
        System.out.println("Size: " + uniqueFruits.size());  // 3
        
        // TreeSet: sorted
        Set<Integer> sortedNumbers = new TreeSet<>();
        sortedNumbers.add(30);
        sortedNumbers.add(10);
        sortedNumbers.add(20);
        sortedNumbers.add(10);  // Duplicate: ignored
        
        System.out.println("TreeSet: " + sortedNumbers);  // [10, 20, 30]
        
        // LinkedHashSet: insertion order maintained
        Set<String> linkedFruits = new LinkedHashSet<>();
        linkedFruits.add("Mango");
        linkedFruits.add("Grape");
        linkedFruits.add("Pear");
        
        System.out.println("LinkedHashSet: " + linkedFruits);
    }
}
```

## Maps: Key-Value Associations

A **Map** stores key-value pairs. **HashMap** is fast and unordered; **TreeMap** keeps keys sorted; **LinkedHashMap** maintains insertion order. Use HashMap for lookups; use TreeMap if you need keys in sorted order.

```java
import java.util.HashMap;
import java.util.TreeMap;
import java.util.Map;

public class MapExample {
    public static void main(String[] args) {
        // HashMap: fast lookups, unordered
        Map<String, Integer> studentScores = new HashMap<>();
        studentScores.put("Alice", 95);
        studentScores.put("Bob", 87);
        studentScores.put("Charlie", 92);
        
        System.out.println("HashMap: " + studentScores);
        System.out.println("Alice's score: " + studentScores.get("Alice"));
        System.out.println("Contains Bob: " + studentScores.containsKey("Bob"));
        
        // TreeMap: sorted by keys
        Map<String, String> sortedCountries = new TreeMap<>();
        sortedCountries.put("India", "New Delhi");
        sortedCountries.put("Brazil", "Brasília");
        sortedCountries.put("Canada", "Ottawa");
        
        System.out.println("TreeMap: " + sortedCountries);  // Sorted by key
        
        // Iteration
        System.out.println("All scores:");
        for (String name : studentScores.keySet()) {
            System.out.println("  " + name + ": " + studentScores.get(name));
        }
        
        // Iteration with entrySet (more efficient)
        System.out.println("Using entrySet:");
        for (Map.Entry<String, Integer> entry : studentScores.entrySet()) {
            System.out.println("  " + entry.getKey() + ": " + entry.getValue());
        }
        
        // Remove
        studentScores.remove("Bob");
        System.out.println("After removing Bob: " + studentScores);
    }
}
```

## Queues and Deques: Sequential Access

A **Queue** maintains FIFO (First-In-First-Out) order — elements are added at the end and removed from the front. A **Deque** (double-ended queue) allows insertion/removal at both ends. Use queues for tasks needing sequential processing; use deques for flexible access patterns.

```java
import java.util.Queue;
import java.util.Deque;
import java.util.LinkedList;

public class QueueExample {
    public static void main(String[] args) {
        // Queue: FIFO
        Queue<String> taskQueue = new LinkedList<>();
        taskQueue.offer("Task 1");
        taskQueue.offer("Task 2");
        taskQueue.offer("Task 3");
        
        System.out.println("Queue: " + taskQueue);
        System.out.println("Next task: " + taskQueue.poll());  // Remove from front
        System.out.println("Peek: " + taskQueue.peek());       // View front without removing
        
        // Deque: double-ended
        Deque<Integer> deque = new LinkedList<>();
        deque.addFirst(1);
        deque.addLast(2);
        deque.addFirst(0);
        
        System.out.println("Deque: " + deque);
        System.out.println("Remove first: " + deque.removeFirst());
        System.out.println("Remove last: " + deque.removeLast());
    }
}
```

## Common Collection Algorithms

Java provides utility methods for common operations: **sorting**, **searching**, **reversing**, **shuffling**. The **Collections** class (note: singular "Collection" for interface, plural for utility) provides these static methods.

```java
import java.util.Collections;
import java.util.ArrayList;
import java.util.List;

public class CollectionAlgorithms {
    public static void main(String[] args) {
        List<Integer> numbers = new ArrayList<>();
        numbers.add(5);
        numbers.add(2);
        numbers.add(8);
        numbers.add(1);
        numbers.add(9);
        
        System.out.println("Original: " + numbers);
        
        // Sort
        Collections.sort(numbers);
        System.out.println("Sorted: " + numbers);
        
        // Reverse
        Collections.reverse(numbers);
        System.out.println("Reversed: " + numbers);
        
        // Shuffle
        Collections.shuffle(numbers);
        System.out.println("Shuffled: " + numbers);
        
        // Binary search (requires sorted list)
        Collections
```


## License: unknown
https://github.com/Amit2me/masterjavaproject/blob/566cbf86af0f8e4f9435997598294257b7dbd21d/src/main/java/com/masterjava/core/collections/CollectionsDemo.java

```
=== FILE: src/content/core-java/07-types-of-class.mdx ===
## Understanding Different Types of Classes

Java provides several class types beyond regular classes, each designed for specific purposes. **Static classes**, **abstract classes**, **inner classes**, **anonymous classes**, and **records** (Java 16+) solve different problems in different contexts. Knowing when and how to use each type makes your code more organized and expressive. Most code uses regular classes, but understanding these variations helps you write more elegant, efficient solutions.

## Static Nested Classes: Classes Within Classes

A **static nested class** is defined inside another class but behaves like a regular class with an important difference: it can be accessed without creating an instance of the outer class. Use static nested classes to logically group related classes and improve code organization. Static nested classes can access only static members of the outer class, not instance variables.

```java
public class OuterClass {
    private static String outerStaticMessage = "Shared message";
    private String outerInstanceMessage = "Instance-specific";
    
    // Static nested class
    public static class StaticNestedClass {
        public void display() {
            System.out.println("Static nested class");
            System.out.println(outerStaticMessage);
            // System.out.println(outerInstanceMessage);  // ERROR: can't access instance members
        }
    }
    
    public static void main(String[] args) {
        // Create static nested class without outer instance
        OuterClass.StaticNestedClass nested = new OuterClass.StaticNestedClass();
        nested.display();
    }
}
```

## Inner Classes: Nested with Access to Outer Scope

An **inner class** (non-static nested class) has full access to the outer class's members, including private ones. Inner classes are tightly coupled to an outer class instance — you must create an outer instance first. Use inner classes when the class is tightly related to the outer class and needs access to its private data.

```java
public class OuterClass {
    private String outerMessage = "Hello from outer";
    
    public class InnerClass {
        private String innerMessage = "Hello from inner";
        
        public void display() {
            System.out.println(innerMessage);
            System.out.println(outerMessage);  // Can access outer's private members
        }
    }
    
    public static void main(String[] args) {
        // Must create outer instance first
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        inner.display();
    }
}
```

## Anonymous Classes: Quick Implementations on the Fly

An **anonymous class** is a class without a name, defined and instantiated in a single expression. Use anonymous classes for simple, one-off implementations, especially when implementing interfaces or extending classes with minimal customization. They're common in event listeners, callbacks, and testing.

```java
public interface Greeting {
    void greet(String name);
}

public class AnonymousClassExample {
    public static void main(String[] args) {
        // Anonymous class implementing interface
        Greeting formalGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Good day, " + name);
            }
        };
        
        formalGreeting.greet("Alice");  // Good day, Alice
        
        // Another anonymous class with different behavior
        Greeting casualGreeting = new Greeting() {
            @Override
            public void greet(String name) {
                System.out.println("Hey " + name + "!");
            }
        };
        
        casualGreeting.greet("Bob");  // Hey Bob!
    }
}
```

## Records: Immutable Data Carriers (Java 16+)

**Records** are a concise way to create immutable classes that primarily carry data. A record automatically generates constructor, getters, `equals()`, `hashCode()`, and `toString()` methods. Use records for simple data holders like DTOs (Data Transfer Objects), configuration objects, or return types. Records are final and cannot be extended.

```java
// Record: compact syntax for immutable data class
public record Person(String name, int age) {
    // Automatically generates:
    // - constructor: Person(String name, int age)
    // - getters: name() and age()
    // - equals(), hashCode(), toString()
}

public class RecordExample {
    public static void main(String[] args) {
        Person person = new Person("Charlie", 28);
        
        System.out.println(person.name());   // Charlie
        System.out.println(person.age());    // 28
        System.out.println(person);          // Person[name=Charlie, age=28]
        
        Person person2 = new Person("Charlie", 28);
        System.out.println(person.equals(person2));  // true (auto-generated equals)
    }
}
```

## Enum Classes: Representing Fixed Sets of Constants

An **enum** (enumeration) is a special class representing a fixed set of constants. Enums are type-safe — the compiler catches invalid values. Use enums for fixed sets of related values like status codes, directions, colors, or days of the week. Enums can have attributes and methods.

```java
public enum Color {
    RED("FF0000"),
    GREEN("00FF00"),
    BLUE("0000FF"),
    YELLOW("FFFF00");
    
    private final String hexCode;
    
    // Constructor
    Color(String hexCode) {
        this.hexCode = hexCode;
    }
    
    public String getHexCode() {
        return hexCode;
    }
}

public class EnumExample {
    public static void main(String[] args) {
        Color selectedColor = Color.RED;
        System.out.println("Color: " + selectedColor);
        System.out.println("Hex code: " + selectedColor.getHexCode());
        
        // Iterate all values
        for (Color color : Color.values()) {
            System.out.println(color + " -> " + color.getHexCode());
        }
        
        // Type-safe: Color color = Color.PURPLE;  // ERROR: PURPLE doesn't exist
    }
}
```

| Class Type | Definition | Access | Use Case | Example |
|-----------|-----------|--------|----------|---------|
| **Regular Class** | Top-level, standalone | Via instance | General purpose | `class Dog { }` |
| **Static Nested** | Inside another class, static | Without outer instance | Logical grouping | `OuterClass.NestedClass nested = new OuterClass.NestedClass()` |
| **Inner Class** | Inside another class, non-static | Requires outer instance | Tight coupling needed | `Outer o = new Outer(); Outer.Inner i = o.new Inner()` |
| **Anonymous Class** | Unnamed, one-off | Inline instantiation | Listeners, callbacks | `new Interface() { @Override ... }` |
| **Record** | Immutable data carrier | Via auto-generated accessors | DTOs, data holders | `record Point(int x, int y)` |
| **Enum** | Fixed set of constants | Static constants | Status, fixed options | `enum Status { ACTIVE, INACTIVE }` |

> **Common Mistake:** Using inner classes when static nested classes would work. Inner classes create unnecessary dependencies on outer class instances and can cause memory leaks if the outer instance is long-lived. If your nested class doesn't need outer instance access, make it `static`. This decouples the classes and improves garbage collection.

## Best Practices for Different Class Types

- **Prefer regular classes** for most code; they're straightforward and flexible
- **Use static nested classes** to organize related classes without creating instance dependencies
- **Use inner classes only when necessary** — they increase coupling and memory usage
- **Replace anonymous classes with lambdas** (Java 8+) for simpler, cleaner code
- **Use records for data holders**: they're type-safe and reduce boilerplate
- **Use enums for fixed sets of values**: they're safer than string/int constants
- **Avoid nested classes getting too deep**: 2-3 levels is usually the limit for readability

## Real-World Example: Game Development with Mixed Class Types

A game engine uses an **outer class** `Game` managing the game state, an **inner class** `Player` tightly coupled to game logic with direct access to game variables, an **enum** `Direction` for movement (UP, DOWN, LEFT, RIGHT), and **records** `Position(int x, int y)` and `GameEvent(String type, long timestamp)` for immutable data. Anonymous classes handle button click listeners in the UI. A **static nested class** `GameConfig` holds configuration constants like difficulty levels. By choosing the right class type for each responsibility, the codebase is organized, type-safe, and maintainable.

=== END FILE ===

=== FILE: src/content/core-java/08-access-modifiers.mdx ===
## Controlling Access with Modifiers

**Access modifiers** control where code can access a class, method, or field from. Java provides four levels: `public` (accessible everywhere), `protected` (accessible in same package and subclasses), **package-private** (accessible only in same package, the default), and `private` (accessible only in the same class). Proper use of access modifiers is fundamental to encapsulation and prevents other code from misusing your classes.

## Public: Accessible from Anywhere

The **`public`** modifier means any code anywhere can access the class, method, or field. Use `public` for your main API — the interfaces others depend on. A `public` class must be in its own file with the same name. Every `public` class, method, and field is part of your code's contract; changing them later breaks other code relying on them.

```java
// File: Calculator.java
public class Calculator {
    // Public method: anyone can call this
    public int add(int a, int b) {
        return a + b;
    }
    
    public int multiply(int a, int b) {
        return a * b;
    }
}

// File: MyApp.java
public class MyApp {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        int result = calc.add(5, 3);
        System.out.println(result);  // 8 - works fine
    }
}
```

## Private: Hidden from Outside Access

The **`private`** modifier is the most restrictive — only the class itself can access it. Use `private` for implementation details you don't want others using directly. Private methods and fields give you freedom to change internal logic without breaking other code. This is the core of encapsulation.

```java
public class BankAccount {
    private double balance;  // Private: others can't access directly
    private String accountNumber;
    
    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }
    
    // Private method: internal helper, not part of public API
    private void validateAmount(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
    }
    
    // Public method: controlled access to balance
    public double getBalance() {
        return balance;
    }
    
    public void deposit(double amount) {
        validateAmount(amount);  // Call private helper
        balance += amount;
    }
    
    public void withdraw(double amount) {
        validateAmount(amount);
        if (amount > balance) {
            throw new IllegalArgumentException("Insufficient funds");
        }
        balance -= amount;
    }
}
```

## Protected: For Subclasses and Same Package

The **`protected`** modifier allows access from the same package and from any subclass, even if the subclass is in a different package. Use `protected` for methods and fields meant for subclasses to override or use. It's less restrictive than private but more controlled than public.

```java
public class Animal {
    protected String name;  // Protected: subclasses can access
    protected int age;
    
    protected void makeSound() {  // Protected: subclasses can override
        System.out.println(name + " makes a sound");
    }
}

public class Dog extends Animal {
    public Dog(String name, int age) {
        this.name = name;  // Can access protected from parent
        this.age = age;
    }
    
    @Override
    protected void makeSound() {  // Override protected method
        System.out.println(name + " barks");
    }
}
```

## Package-Private: Default Access Within a Package

When you don't specify any modifier (the default), a class or member is **package-private** — accessible only within its package. This is useful for internal classes you don't want exposed publicly. Use package-private for implementation details within a package.

```java
// File: com/example/database/Database.java
package com.example.database;

// No modifier = package-private, can't be used outside this package
class DatabaseConnection {  // package-private class
    void connect() {
        System.out.println("Connecting to database");
    }
}

// File: com/example/database/UserRepository.java
package com.example.database;

public class UserRepository {  // public class
    private DatabaseConnection connection;  // package-private class
    
    void getUser(int id) {  // package-private method
        connection.connect();  // Can access within package
    }
}

// File: com/example/Main.java
package com.example;

public class Main {
    public static void main(String[] args) {
        // UserRepository repo = new UserRepository();  // OK: public class
        // DatabaseConnection conn = new DatabaseConnection();  // ERROR: not accessible
    }
}
```

| Modifier | Same Class | Same Package | Subclass (Different Package) | Outside Package |
|----------|-----------|--------------|------|----------|
| `private` | ✓ | ✗ | ✗ | ✗ |
| (package-private) | ✓ | ✓ | ✗ | ✗ |
| `protected` | ✓ | ✓ | ✓ | ✗ |
| `public` | ✓ | ✓ | ✓ | ✓ |

## Access Modifier Rules and Restrictions

Every class member must have an access level. For **classes**, you can use only `public` or package-private (default). For **methods and fields**, you can use all four. Nested classes can use all four. A public class's public methods cannot return or accept private inner classes as parameters — that would violate access rules. Plan your API carefully: exposing something as public is hard to take back.

```java
public class APIDesign {
    // Good: private implementation class
    private static class InternalProcessor {
        void process() { }
    }
    
    // Good: public interface/method is the contract
    public void doWork() {
        InternalProcessor processor = new InternalProcessor();
        processor.process();
    }
}

// Client code sees only the public method, not the internal implementation
class ClientCode {
    public static void main(String[] args) {
        APIDesign api = new APIDesign();
        api.doWork();  // Only this is accessible
    }
}
```

> **Common Mistake:** Making everything public for convenience. It seems easier now ("they might need it"), but pollutes your API and locks you into backward compatibility. Future changes risk breaking client code. Be conservative: start `private`, expose as `protected` or `public` only when needed. You can always loosen restrictions later, but tightening them breaks existing code.

## Best Practices for Access Modifiers

- **Make fields `private` by default**: expose through getters/setters only if needed
- **Make methods `public` only if they're part of your intended API**
- **Use `protected` for methods subclasses should override**: not for random access
- **Prefer package-private for internal implementation classes**: keeps public API small
- **A public class should have few public members**: reduces coupling and surface area
- **Follow the principle of least privilege**: give minimum access needed
- **Document why access levels were chosen**: helps maintainers understand intent

## Real-World Example: E-Commerce Library

A payment processing library has a `public` `PaymentProcessor` class with a `public` `processPayment()` method as its API. Internally, it uses package-private `PaymentValidator`, `EncryptionHandler`, and `DatabaseConnector` classes hidden from users. Fields like `apiKey` and `database` are `private` with no getters — completely hidden. Protected methods in a `public` abstract class `PaymentGateway` allow payment providers (customers' subclasses) to implement their own gateways. By carefully controlling visibility, the library's authors can refactor internals, fix bugs, and optimize without breaking client code that depends only on the public API.

=== END FILE ===

=== FILE: src/content/core-java/09-exception-handling.mdx ===
## Understanding Exceptions and Error Handling

An **exception** is an event that disrupts normal program flow — like trying to divide by zero, accessing a null object, or opening a missing file. **Exception handling** lets you detect these problems and respond gracefully instead of crashing. Java's exception system separates error handling code from business logic, making programs more robust and readable. Proper exception handling is essential for production code.

## Try-Catch-Finally: The Basics

Use a **`try` block** to wrap code that might throw an exception. A **`catch` block** handles the exception if one occurs. A **`finally` block** (optional) runs whether an exception occurred or not — use it for cleanup. This structure lets you separate risky code from error handling.

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ExceptionHandling {
    public static void main(String[] args) {
        try {
            // Risky code that might throw an exception
            File file = new File("nonexistent.txt");
            Scanner scanner = new Scanner(file);
            String line = scanner.nextLine();
            System.out.println(line);
            
        } catch (FileNotFoundException e) {
            // Handle this specific exception
            System.out.println("File not found: " + e.getMessage());
            
        } finally {
            // Runs regardless: cleanup code
            System.out.println("Attempt to read file completed");
        }
    }
}
```

## Checked vs Unchecked Exceptions

**Checked exceptions** (subclasses of `Exception`) must be caught or declared with `throws`; the compiler enforces this. Common checked exceptions: `IOException`, `SQLException`, `FileNotFoundException`. **Unchecked exceptions** (subclasses of `RuntimeException`) occur at runtime and don't require explicit handling. Common unchecked exceptions: `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException`.

```java
public class ExceptionTypes {
    // Method that throws a checked exception
    public void readFile(String filename) throws FileNotFoundException {
        File file = new File(filename);
        Scanner scanner = new Scanner(file);  // throws FileNotFoundException
    }
    
    // Caller must handle checked exception
    public void callReadFile() {
        try {
            readFile("data.txt");
        } catch (FileNotFoundException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
    
    // Unchecked exception example
    public int divide(int a, int b) {
        return a / b;  // throws ArithmeticException if b is 0
    }
    
    public static void main(String[] args) {
        ExceptionTypes handler = new ExceptionTypes();
        
        // Checked: must handle
        handler.callReadFile();
        
        // Unchecked: handling is optional (but recommended)
        try {
            int result = handler.divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}
```

## Multiple Catch Blocks and Exception Hierarchy

You can catch multiple exceptions in separate `catch` blocks. Java tries them in order, so place more specific exceptions before general ones. Java 7+ allows catching multiple exceptions in a single `catch` with the pipe operator `|`.

```java
public class MultiCatchExample {
    public void processUserInput(String[] data) {
        try {
            // Multiple risky operations
            String name = data[0];         // ArrayIndexOutOfBoundsException
            int age = Integer.parseInt(name);  // NumberFormatException
            System.out.println("Name: " + name + ", Age: " + age);
            
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Missing data: " + e.getMessage());
            
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format: " + e.getMessage());
            
        } catch (Exception e) {
            // General fallback: must be last
            System.out.println("Unexpected error: " + e.getMessage());
        }
    }
    
    // Java 7+: catch multiple exceptions at once
    public void processInput(String[] data) {
        try {
            String name = data[0];
            int age = Integer.parseInt(name);
            
        } catch (ArrayIndexOutOfBoundsException | NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

## Throwing Exceptions: Creating Your Own Errors

Use the **`throw` keyword** to explicitly throw an exception. This is useful when you detect invalid conditions and want to alert callers. You can throw built-in exceptions or create custom exceptions by extending `Exception` or `RuntimeException`.

```java
public class UserValidator {
    public void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Age must be between 0 and 150");
        }
        System.out.println("Age valid: " + age);
    }
    
    public void validateEmail(String email) throws InvalidEmailException {
        if (!email.contains("@")) {
            throw new InvalidEmailException("Email must contain @");
        }
        System.out.println("Email valid: " + email);
    }
}

// Custom exception
public class InvalidEmailException extends Exception {
    public InvalidEmailException(String message) {
        super(message);
    }
}

public class ValidationDemo {
    public static void main(String[] args) {
        UserValidator validator = new UserValidator();
        
        try {
            validator.validateAge(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
        
        try {
            validator.validateEmail("invalid-email");
        } catch (InvalidEmailException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}
```

## Try-With-Resources: Automatic Resource Management

The **try-with-resources** statement (Java 7+) automatically closes resources (files, connections, streams) even if an exception occurs. Any resource implementing `AutoCloseable` can be used. This eliminates the need for explicit `finally` blocks just for cleanup.

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class TryWithResourcesExample {
    public void readFile(String filename) {
        // try-with-resources: automatically closes BufferedReader
        try (BufferedReader reader = new BufferedReader(new FileReader(filename))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("Error reading file: " + e.getMessage());
        }
        // reader is automatically closed here
    }
    
    public static void main(String[] args) {
        TryWithResourcesExample app = new TryWithResourcesExample();
        app.readFile("data.txt");
    }
}
```

| Exception Type | Checked? | When it Occurs | Examples |
|---|---|---|---|
| **Checked** | Yes, must handle | Known, predictable problems | `IOException`, `SQLException`, `FileNotFoundException` |
| **Unchecked (Runtime)** | No, optional | Logic errors, unexpected conditions | `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException` |
| **Error** | No | Serious JVM problems | `OutOfMemoryError`, `StackOverflowError` |

> **Common Mistake:** Catching `Exception` too broadly. `catch (Exception e) { }` silently swallows all errors, making debugging impossible. Catch specific exceptions instead. If you need a general fallback, log it and re-throw: `catch (Exception e) { log.error(e); throw e; }`. Also, avoid empty catch blocks — always log or handle somehow.

## Best Practices for Exception Handling

- **Catch specific exceptions**, not generic `Exception`
- **Provide meaningful error messages**: help yourself and others debug
- **Use try-with-resources** for files, connections, streams (Java 7+)
- **Don't ignore exceptions**: always log or handle them
- **Use unchecked exceptions for programming errors** (conditions callers can't fix)
- **Use checked exceptions for recoverable conditions** (callers can retry)
- **Log at the point where you handle**, not at every level
- **Clean up in `finally` blocks or try-with-resources**, not in catch blocks

## Real-World Example: Database Operation Handler

A banking system wraps database operations in try-catch-finally: the `try` block executes a transaction, `catch` blocks handle `SQLException` (database down), `DataNotFoundException` (account not found), and log each differently. The `finally` block closes the database connection. When an error occurs, the system logs it with full context (account ID, operation type), notifies the user with a user-friendly message, and maintains data integrity. By properly handling exceptions, the bank's systems stay reliable and trustworthy even when things go wrong.

=== END FILE ===

=== FILE: src/content/core-java/10-multithreading.mdx ===
## Concurrency: Running Code in Parallel

**Multithreading** allows multiple tasks to run concurrently (seemingly at the same time) within a single program. A **thread** is a lightweight process. On multi-core processors, threads truly run in parallel; on single cores, the OS switches between threads rapidly. Multithreading is essential for responsive applications, server handling multiple clients, and performing time-consuming tasks without blocking the UI.

## Creating Threads: Two Approaches

**Method 1**: Extend the **`Thread` class** and override the `run()` method. **Method 2**: Implement the **`Runnable` interface** and pass it to a `Thread` constructor. The Runnable approach is preferred because Java doesn't support multiple inheritance — implementing Runnable leaves room for extending another class.

```java
// Method 1: Extend Thread
public class MyThread extends Thread {
    private String name;
    
    public MyThread(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);  // Pause for 1 second
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

// Method 2: Implement Runnable (preferred)
public class MyRunnable implements Runnable {
    private String name;
    
    public MyRunnable(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(name + " - Count: " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        // Method 1: Using Thread subclass
        MyThread thread1 = new MyThread("Thread-1");
        thread1.start();  // Call start(), not run()!
        
        // Method 2: Using Runnable
        Thread thread2 = new Thread(new MyRunnable("Thread-2"));
        thread2.start();
        
        // Both threads run concurrently
        System.out.println("Main thread continues");
    }
}
```

## Thread States and Lifecycle

Threads go through several states: **New** (created, not started), **Runnable** (running or waiting to run), **Blocked** (waiting for a resource), **Waiting** (waiting for another thread), and **Terminated** (finished). Understanding these states helps you debug concurrent issues and control thread behavior.

```java
public class ThreadLifecycle {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            System.out.println("Worker thread started");
            try {
                Thread.sleep(2000);  // Simulating work
            } catch (InterruptedException e) {
                System.out.println("Worker interrupted");
            }
            System.out.println("Worker thread finished");
        });
        
        System.out.println("State before start: " + worker.getState());  // NEW
        
        worker.start();
        System.out.println("State after start: " + worker.getState());   // RUNNABLE
        
        Thread.sleep(1000);
        System.out.println("State during sleep: " + worker.getState());  // TIMED_WAITING
        
        worker.join();  // Main thread waits for worker to finish
        System.out.println("State after finish: " + worker.getState());  // TERMINATED
    }
}
```

## Thread Synchronization: Managing Shared Data

When multiple threads access the same data, race conditions occur — unpredictable results from interleaved access. Use the **`synchronized` keyword** to ensure only one thread accesses a method or block at a time. This protects shared state but can impact performance.

```java
public class Counter {
    private int count = 0;
    
    // Synchronized method: only one thread at a time
    public synchronized void increment() {
        count++;
    }
    
    public synchronized int getCount() {
        return count;
    }
    
    // Alternative: synchronized block (more fine-grained)
    public void incrementWithBlock() {
        synchronized (this) {
            count++;
        }
    }
}

public class SynchronizationDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        
        // Create 10 threads, each incrementing 1000 times
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    counter.increment();
                }
            });
            threads[i].start();
        }
        
        // Wait for all threads to finish
        for (Thread thread : threads) {
            thread.join();
        }
        
        System.out.println("Final count: " + counter.getCount());  // 10000
    }
}
```

## Thread Communication: wait() and notify()

Threads often need to coordinate — one thread waits while another prepares data. Use **`wait()`** to pause a thread until notified, and **`notify()`** or **`notifyAll()`** to wake waiting threads. This avoids busy-waiting (constantly checking) and improves efficiency.

```java
public class Producer implements Runnable {
    private DataBuffer buffer;
    
    public Producer(DataBuffer buffer) {
        this.buffer = buffer;
    }
    
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            buffer.produce("Item-" + i);
            try {
                Thread.sleep(500);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
    }
}

public class Consumer implements Runnable {
    private DataBuffer buffer;
    
    public Consumer(DataBuffer buffer) {
        this.buffer = buffer;
    }
    
    @Override
    public void run() {
        for (int i = 0; i < 5; i++) {
            buffer.consume();
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
    }
}

public class DataBuffer {
    private String data = null;
    private boolean hasData = false;
    
    public synchronized void produce(String item) {
        while (hasData) {
            try {
                wait();  // Wait until consumer reads
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
        this.data = item;
        this.hasData = true;
        System.out.println("Produced: " + item);
        notify();  // Wake consumer
    }
    
    public synchronized String consume() {
        while (!hasData) {
            try {
                wait();  // Wait until producer writes
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
        String item = this.data;
        this.hasData = false;
        System.out.println("Consumed: " + item);
        notify();  // Wake producer
        return item;
    }
}
```

> **Common Mistake:** Calling `run()` instead of `start()`. `thread.run()` executes immediately in the current thread (not concurrent). Always call `thread.start()`, which spawns a new thread. Also, modifying shared data without synchronization causes unpredictable bugs — if multiple threads touch the same object, protect it with `synchronized`.

## Best Practices for Multithreading

- **Prefer `Runnable` over extending `Thread`**: leaves room for inheritance
- **Use `Thread.sleep()` for delays**, not busy loops: saves CPU
- **Synchronize access to shared mutable state**: prevents race conditions
- **Use `synchronized` blocks (not methods)** for better performance
- **Use `join()` to wait** for threads to finish before continuing
- **Handle `InterruptedException` gracefully**: stop threads cleanly
- **Avoid deadlocks**: acquire locks in consistent order across threads
- **Consider higher-level concurrency utilities** (ExecutorService, Locks) for complex scenarios

## Real-World Example: Web Server Handling Multiple Clients

A Java web server creates a new thread for each client connection. The main thread runs a loop accepting connections, spawning a `ClientHandler` thread for each. Multiple threads run concurrently, handling requests independently — if one client is slow, others aren't blocked. Shared resources like a thread-safe connection pool use `synchronized` access. When a request requires data from a database, threads wait for the response without blocking others. This architecture allows a single server to serve hundreds or thousands of clients efficiently.

=== END FILE ===

=== FILE: src/content/core-java/11-synchronization.mdx ===
## Deep Dive: Synchronization and Thread Safety

**Synchronization** ensures that when multiple threads access shared data, they do so in an orderly, predictable way without corrupting that data. Without synchronization, threads can interfere with each other, causing data corruption, missed updates, and non-deterministic bugs. This lesson explores advanced synchronization patterns beyond basic `synchronized` keywords — including locks, atomic operations, and concurrent collections.

## The Problem: Race Conditions and Data Corruption

A **race condition** occurs when the outcome depends on the timing of thread execution. Consider a simple counter: if two threads increment simultaneously, both might read the same value, increment it, and write back the same result — a lost update. This is why shared data access must be controlled.

```java
public class RaceConditionExample {
    private int counter = 0;  // Shared data
    
    // UNSAFE: no synchronization
    public void unsafeIncrement() {
        counter++;  // This is NOT atomic: read, modify, write
    }
    
    // SAFE: synchronized
    public synchronized void safeIncrement() {
        counter++;
    }
    
    public int getCounter() {
        return counter;
    }
    
    public static void main(String[] args) throws InterruptedException {
        RaceConditionExample example = new RaceConditionExample();
        
        // 100 threads, each incrementing 1000 times
        Thread[] threads = new Thread[100];
        for (int i = 0; i < 100; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    example.unsafeIncrement();  // Without sync: often < 100,000
                    // example.safeIncrement();  // With sync: always 100,000
                }
            });
            threads[i].start();
        }
        
        for (Thread t : threads) {
            t.join();
        }
        
        System.out.println("Counter: " + example.getCounter());
    }
}
```

## Synchronized Methods and Blocks

The **`synchronized` keyword** prevents concurrent access. A synchronized method locks the entire object; only one thread can execute it at a time. A **synchronized block** locks just a portion of code, offering finer-grained control and better performance. Always synchronize at the right granularity.

```java
public class BankAccount {
    private double balance;
    private int transactionCount = 0;
    
    // Synchronized method: locks entire method
    public synchronized void withdraw(double amount) {
        if (balance >= amount) {
            balance -= amount;
            transactionCount++;
        }
    }
    
    // Synchronized block: locks just this critical section
    public void transfer(BankAccount target, double amount) {
        synchronized (this) {  // Lock source account
            if (this.balance >= amount) {
                this.balance -= amount;
                synchronized (target) {  // Lock target account
                    target.balance += amount;
                }
            }
        }
    }
    
    public synchronized double getBalance() {
        return balance;
    }
}
```

## Locks: Beyond Synchronized

The **`Lock` interface** (java.util.concurrent.locks) provides more control than `synchronized`. `ReentrantLock` allows a thread to acquire the same lock multiple times, supports timeout-based locking, and can be interrupted. Use locks for complex locking scenarios.

```java
import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;

public class LockExample {
    private int count = 0;
    private Lock lock = new ReentrantLock();
    
    public void increment() {
        lock.lock();
        try {
            count++;
        } finally {
            lock.unlock();  // Always unlock in finally
        }
    }
    
    // Try lock with timeout
    public boolean tryIncrementWithTimeout() {
        try {
            if (lock.tryLock(1, java.util.concurrent.TimeUnit.SECONDS)) {
                try {
                    count++;
                    return true;
                } finally {
                    lock.unlock();
                }
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        return false;
    }
    
    public int getCount() {
        lock.lock();
        try {
            return count;
        } finally {
            lock.unlock();
        }
    }
}
```

## Atomic Operations: Lightweight Thread Safety

**Atomic classes** (AtomicInteger, AtomicLong, AtomicReference) provide thread-safe operations without explicit locking. They use hardware-level atomic instructions, making them faster than synchronization for simple operations. Use atomic classes for counters, flags, and other simple shared values.

```java
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicBoolean;

public class AtomicExample {
    private AtomicInteger counter = new AtomicInteger(0);
    private AtomicBoolean running = new AtomicBoolean(true);
    
    public void increment() {
        counter.incrementAndGet();  // Atomic operation
    }
    
    public int getCount() {
        return counter.get();
    }
    
    public void stop() {
        running.set(false);
    }
    
    public boolean isRunning() {
        return running.get();
    }
    
    public void compareAndSwap(int expectedValue, int newValue) {
        // Atomic: only sets if current value equals expected
        counter.compareAndSet(expectedValue, newValue);
    }
    
    public static void main(String[] args) throws InterruptedException {
        AtomicExample example = new AtomicExample();
        
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 10000; j++) {
                    example.increment();
                }
            });
            threads[i].start();
        }
        
        for (Thread t : threads) {
            t.join();
        }
        
        System.out.println("Final count: " + example.getCount());  // 100,000
    }
}
```

## Concurrent Collections: Thread-Safe Data Structures

**Concurrent collections** (CopyOnWriteArrayList, ConcurrentHashMap, BlockingQueue) are designed for multithreading. They handle synchronization internally, avoiding the need for explicit locks. Use them instead of synchronizing standard collections.

```java
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;

public class ConcurrentCollectionsExample {
    public static void main(String[] args) throws InterruptedException {
        // ConcurrentHashMap: thread-safe map without full locking
        ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
        map.put("count", 0);
        
        // CopyOnWriteArrayList: thread-safe list (good for read-heavy)
        CopyOnWriteArrayList<String> list = new CopyOnWriteArrayList<>();
        list.add("Item 1");
        
        // BlockingQueue: thread-safe queue with blocking operations
        BlockingQueue<String> queue = new LinkedBlockingQueue<>();
        
        // Producer thread
        Thread producer = new Thread(() -> {
            for (int i = 1; i <= 5; i++) {
                try {
                    queue.put("Message-" + i);
                    System.out.println("Produced: Message-" + i);
                    Thread.sleep(500);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            }
        });
        
        // Consumer thread
        Thread consumer = new Thread(() -> {
            for (int i = 0; i < 5; i++) {
                try {
                    String msg = queue.take();  // Blocks if empty
                    System.out.println("Consumed: " + msg);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            }
        });
        
        producer.start();
        consumer.start();
        
        producer.join();
        consumer.join();
    }
}
```

| Synchronization Mechanism | Use Case | Performance | Complexity |
|---|---|---|---|
| **synchronized** | Simple shared state | Good | Low |
| **ReentrantLock** | Complex locking needs | Good | Medium |
| **AtomicInteger** | Simple counters, flags | Excellent | Low |
| **ConcurrentHashMap** | Shared maps | Excellent | Low |
| **BlockingQueue** | Producer-consumer | Good | Medium |

> **Common Mistake:** Synchronizing everything out of paranoia. Over-synchronization causes performance bottlenecks, deadlocks, and makes code harder to understand. Synchronize only the critical sections where data is actually shared. Also, be careful with lock ordering: if thread A locks X then Y, and thread B locks Y then X, deadlock occurs. Always acquire locks in the same order.

## Best Practices for Synchronization

- **Minimize synchronized regions**: lock only what you need, as briefly as possible
- **Use `AtomicInteger` for simple counters** instead of synchronized methods
- **Use concurrent collections** instead of manually synchronizing standard ones
- **Acquire locks in consistent order** to prevent deadlocks
- **Always release locks** (use try-finally or try-with-resources)
- **Prefer immutability**: immutable objects are inherently thread-safe
- **Document which fields are protected by which locks**: helps others understand
- **Use `volatile` for flags** that don't need full synchronization

## Real-World Example: Scalable Web Cache

A web caching layer stores frequently accessed data. Instead of synchronizing the entire cache (which would be slow), it uses `ConcurrentHashMap` for thread-safe lookups. Cache entries are immutable records, requiring no synchronization. When entries expire, background threads use `ReentrantLock` to safely update the eviction list. Atomic counters track cache hits and misses. This design scales well: hundreds of threads can read from the cache concurrently, and updates happen without blocking readers. By choosing the right synchronization tool for each part, the system achieves both safety and high performance.

=== END FILE ===

=== FILE: src/content/core-java/12-collections-framework.mdx ===
## Collections: Organizing and Managing Data

The **Java Collections Framework** is a unified architecture for storing, retrieving, and manipulating groups of objects. Instead of using arrays (fixed size) or rolling your own data structures, you use built-in collections optimized for different purposes. Collections include **Lists** (ordered, duplicates allowed), **Sets** (unique elements), **Maps** (key-value pairs), and **Queues** (ordered for retrieval). Mastering collections is essential — you'll use them constantly.

## Lists: Ordered Collections with Duplicates

A **List** maintains insertion order and allows duplicates. **ArrayList** is a resizable array (fast random access); **LinkedList** is a doubly-linked list (fast insertion/deletion at ends). Use ArrayList for most cases; use LinkedList if you frequently insert/delete at the beginning.

```java
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

public class ListExample {
    public static void main(String[] args) {
        // ArrayList: fast random access
        List<String> fruits = new ArrayList<>();
        fruits.add("Apple");
        fruits.add("Banana");
        fruits.add("Cherry");
        fruits.add("Apple");  // Duplicates allowed
        
        System.out.println("ArrayList: " + fruits);
        System.out.println("First fruit: " + fruits.get(0));
        System.out.println("Contains Banana: " + fruits.contains("Banana"));
        
        // LinkedList: efficient insertion/deletion at ends
        List<Integer> numbers = new LinkedList<>();
        numbers.add(10);
        numbers.add(20);
        numbers.add(30);
        numbers.addFirst(5);   // Insert at beginning
        numbers.addLast(40);   // Insert at end
        
        System.out.println("LinkedList: " + numbers);
        
        // Iteration
        System.out.println("Iterating:");
        for (String fruit : fruits) {
            System.out.println("  " + fruit);
        }
        
        // Remove
        fruits.remove("Apple");  // Removes first occurrence
        System.out.println("After removing Apple: " + fruits);
    }
}
```

## Sets: Unique Elements Only

A **Set** contains only unique elements (no duplicates). **HashSet** offers fast lookups (unordered); **TreeSet** keeps elements sorted; **LinkedHashSet** maintains insertion order. Use HashSet for general purposes, TreeSet when you need sorting.

```java
import java.util.HashSet;
import java.util.TreeSet;
import java.util.LinkedHashSet;
import java.util.Set;

public class SetExample {
    public static void main(String[] args) {
        // HashSet: fast, unordered
        Set<String> uniqueFruits = new HashSet<>();
        uniqueFruits.add("Apple");
        uniqueFruits.add("Banana");
        uniqueFruits.add("Cherry");
        uniqueFruits.add("Apple");  // Duplicate: ignored
        
        System.out.println("HashSet: " + uniqueFruits);  // Order unpredictable
        System.out.println("Size: " + uniqueFruits.size());  // 3
        
        // TreeSet: sorted
        Set<Integer> sortedNumbers = new TreeSet<>();
        sortedNumbers.add(30);
        sortedNumbers.add(10);
        sortedNumbers.add(20);
        sortedNumbers.add(10);  // Duplicate: ignored
        
        System.out.println("TreeSet: " + sortedNumbers);  // [10, 20, 30]
        
        // LinkedHashSet: insertion order maintained
        Set<String> linkedFruits = new LinkedHashSet<>();
        linkedFruits.add("Mango");
        linkedFruits.add("Grape");
        linkedFruits.add("Pear");
        
        System.out.println("LinkedHashSet: " + linkedFruits);
    }
}
```

## Maps: Key-Value Associations

A **Map** stores key-value pairs. **HashMap** is fast and unordered; **TreeMap** keeps keys sorted; **LinkedHashMap** maintains insertion order. Use HashMap for lookups; use TreeMap if you need keys in sorted order.

```java
import java.util.HashMap;
import java.util.TreeMap;
import java.util.Map;

public class MapExample {
    public static void main(String[] args) {
        // HashMap: fast lookups, unordered
        Map<String, Integer> studentScores = new HashMap<>();
        studentScores.put("Alice", 95);
        studentScores.put("Bob", 87);
        studentScores.put("Charlie", 92);
        
        System.out.println("HashMap: " + studentScores);
        System.out.println("Alice's score: " + studentScores.get("Alice"));
        System.out.println("Contains Bob: " + studentScores.containsKey("Bob"));
        
        // TreeMap: sorted by keys
        Map<String, String> sortedCountries = new TreeMap<>();
        sortedCountries.put("India", "New Delhi");
        sortedCountries.put("Brazil", "Brasília");
        sortedCountries.put("Canada", "Ottawa");
        
        System.out.println("TreeMap: " + sortedCountries);  // Sorted by key
        
        // Iteration
        System.out.println("All scores:");
        for (String name : studentScores.keySet()) {
            System.out.println("  " + name + ": " + studentScores.get(name));
        }
        
        // Iteration with entrySet (more efficient)
        System.out.println("Using entrySet:");
        for (Map.Entry<String, Integer> entry : studentScores.entrySet()) {
            System.out.println("  " + entry.getKey() + ": " + entry.getValue());
        }
        
        // Remove
        studentScores.remove("Bob");
        System.out.println("After removing Bob: " + studentScores);
    }
}
```

## Queues and Deques: Sequential Access

A **Queue** maintains FIFO (First-In-First-Out) order — elements are added at the end and removed from the front. A **Deque** (double-ended queue) allows insertion/removal at both ends. Use queues for tasks needing sequential processing; use deques for flexible access patterns.

```java
import java.util.Queue;
import java.util.Deque;
import java.util.LinkedList;

public class QueueExample {
    public static void main(String[] args) {
        // Queue: FIFO
        Queue<String> taskQueue = new LinkedList<>();
        taskQueue.offer("Task 1");
        taskQueue.offer("Task 2");
        taskQueue.offer("Task 3");
        
        System.out.println("Queue: " + taskQueue);
        System.out.println("Next task: " + taskQueue.poll());  // Remove from front
        System.out.println("Peek: " + taskQueue.peek());       // View front without removing
        
        // Deque: double-ended
        Deque<Integer> deque = new LinkedList<>();
        deque.addFirst(1);
        deque.addLast(2);
        deque.addFirst(0);
        
        System.out.println("Deque: " + deque);
        System.out.println("Remove first: " + deque.removeFirst());
        System.out.println("Remove last: " + deque.removeLast());
    }
}
```

## Common Collection Algorithms

Java provides utility methods for common operations: **sorting**, **searching**, **reversing**, **shuffling**. The **Collections** class (note: singular "Collection" for interface, plural for utility) provides these static methods.

```java
import java.util.Collections;
import java.util.ArrayList;
import java.util.List;

public class CollectionAlgorithms {
    public static void main(String[] args) {
        List<Integer> numbers = new ArrayList<>();
        numbers.add(5);
        numbers.add(2);
        numbers.add(8);
        numbers.add(1);
        numbers.add(9);
        
        System.out.println("Original: " + numbers);
        
        // Sort
        Collections.sort(numbers);
        System.out.println("Sorted: " + numbers);
        
        // Reverse
        Collections.reverse(numbers);
        System.out.println("Reversed: " + numbers);
        
        // Shuffle
        Collections.shuffle(numbers);
        System.out.println("Shuffled: " + numbers);
        
        // Binary search (requires sorted list)
        Collections.sort(numbers);
        int index = Collections.binarySearch(numbers, 8);
        System.out.println("Index of 8: " + index);
        
        // Max
```

