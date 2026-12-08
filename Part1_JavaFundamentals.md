# Part 1: Java Fundamentals
## Java Foundations (1Z0-811) | Topics 1 to 3

This part covers what Java is, how the JDK, JRE, and JVM fit together, the structure of a Java program, and the basic language elements every program uses.

---

## Topic 1: What Is Java?

### Features of Java

| Feature | What It Means |
|---------|---------------|
| **Platform independent** | Source code compiles to bytecode (.class files) that runs on any device with a JVM. "Write once, run anywhere." |
| **Object-oriented** | Programs are built from classes and objects that combine data (fields) and behavior (methods). |
| **Robust** | Strong type checking, automatic garbage collection, and exception handling reduce crashes and memory errors. |
| **Secure** | Bytecode runs inside the JVM, which verifies code and restricts direct memory access (no pointers). |
| **Multithreaded** | Java supports running multiple tasks at the same time. |
| **Simple and familiar** | Syntax is similar to C and C++, without complex features like pointers and multiple class inheritance. |

**Real-world applications:** enterprise and banking systems, Android mobile apps, web back ends, big data tools, embedded and IoT devices, and desktop applications.

---

## Topic 2: Java Basics

### JDK vs. JRE vs. JVM

| Component | Contains | Who Needs It |
|-----------|----------|--------------|
| **JVM** (Java Virtual Machine) | Runs bytecode, manages memory and garbage collection | Built into the JRE |
| **JRE** (Java Runtime Environment) | JVM plus core class libraries | Anyone who only *runs* Java programs |
| **JDK** (Java Development Kit) | JRE plus development tools: `javac` (compiler), `java` (launcher), `javadoc`, debugger | Developers who *write and compile* Java programs |

**Memory aid:** JDK contains JRE, JRE contains JVM.

### Object-Oriented Programming Components

| Term | Definition |
|------|------------|
| **Class** | A blueprint that defines fields and methods. |
| **Object** | An instance of a class, created with `new`. |
| **Encapsulation** | Hiding data with `private` fields and exposing it through public methods. |
| **Inheritance** | A class acquiring the fields and methods of another class (`extends`). |
| **Polymorphism** | One method name behaving differently depending on context (for example, overloading). |
| **Abstraction** | Showing only essential details and hiding implementation. |

### Structure of a Java Program

```java
package com.ivytech.demo;      // optional, must be first statement

import java.util.Scanner;      // imports come after package

public class HelloWorld {      // class name must match file name: HelloWorld.java
    public static void main(String[] args) {   // program entry point
        System.out.println("Hello, World!");
    }
}
```

Order matters: **package**, then **import**, then **class** declaration.

### Compiling and Running

1. Write the source file: `HelloWorld.java`
2. Compile with `javac HelloWorld.java`, which produces `HelloWorld.class` (bytecode)
3. Run with `java HelloWorld` (no `.class` extension)

---

## Topic 3: Basic Java Elements

| Element | Rule |
|---------|------|
| **Naming conventions** | Classes use PascalCase (`StudentRecord`). Variables and methods use camelCase (`totalScore`, `getName()`). Constants use UPPER_SNAKE_CASE (`MAX_SIZE`). |
| **Identifiers** | May start with a letter, `$`, or `_`. Cannot start with a digit. Case sensitive. Cannot be a reserved word. |
| **Reserved words** | Cannot be used as names: `class`, `public`, `static`, `void`, `int`, `new`, `if`, `for`, `return`, and others. `true`, `false`, and `null` are literals and are also off limits. |
| **Single-line comment** | `// comment` |
| **Multi-line comment** | `/* comment */` |
| **Javadoc comment** | `/** documentation */` |
| **Imports** | `import java.util.ArrayList;` imports one class. `import java.util.*;` imports all classes in that package (not subpackages). |
| **java.lang package** | Imported automatically. Includes `String`, `Math`, `System`, `Integer`, and other wrapper classes. |

> **Watch For:** `Random`, `Scanner`, and `ArrayList` are in `java.util` and must be imported. `Math` and `String` are in `java.lang` and need no import.
