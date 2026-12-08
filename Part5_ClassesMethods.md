# Part 5: Classes, Constructors, and Methods
## Java Foundations (1Z0-811) | Topics 12 and 13

This part covers class structure, variable scope, the `private` modifier, constructors, methods, overloading, and static methods.

---

## Topic 12: Classes and Constructors

### Anatomy of a Class

```java
public class Student {
    // Class (static) variable: one copy shared by all objects
    private static int studentCount = 0;

    // Instance variables: each object gets its own copy
    private String name;
    private double gpa;

    // Default (no-argument) constructor
    public Student() {
        this("Unknown", 0.0);   // calls the other constructor
    }

    // Parameterized constructor (overloaded)
    public Student(String name, double gpa) {
        this.name = name;       // this.name = field, name = parameter
        this.gpa = gpa;
        studentCount++;
    }

    // Accessor (getter)
    public String getName() { return name; }

    // Mutator (setter) with validation
    public void setGpa(double gpa) {
        if (gpa >= 0.0 && gpa <= 4.0) {
            this.gpa = gpa;
        }
    }

    // Static method: belongs to the class
    public static int getStudentCount() { return studentCount; }

    public static void main(String[] args) {
        Student s1 = new Student("Maya", 3.8);   // object creation
        Student s2 = new Student();
        System.out.println(s1.getName());               // Maya
        System.out.println(Student.getStudentCount());  // 2
    }
}
```

### Variable Types and Scope

| Variable Type | Declared | Lifetime | Default Value? |
|---------------|----------|----------|----------------|
| **Class (static)** | In the class, with `static` | As long as the program runs; shared by all objects | Yes |
| **Instance** | In the class, outside any method, no `static` | As long as the object exists; one copy per object | Yes (0, false, null) |
| **Local** | Inside a method, constructor, or block | Only until that block ends | **No**, must be initialized before use |

**Object-member relationship:** each object has its own instance variables, but all objects share static variables. Access instance members through an object reference (`s1.getName()`) and static members through the class name (`Student.getStudentCount()`).

### The private Modifier

`private` members can be accessed only inside the class that declares them. This is encapsulation: fields are `private`, and other classes use public getters and setters. Trying to access `s1.name` from another class causes a compile error.

### Constructors

| Rule | Detail |
|------|--------|
| **Name** | Must match the class name exactly |
| **Return type** | None, not even `void`. Adding `void` turns it into an ordinary method. |
| **Called by** | The `new` keyword |
| **Default constructor** | The compiler supplies a no-argument constructor **only if you write no constructors at all** |
| **Overloading** | A class can have several constructors with different parameter lists |
| **this(...)** | Calls another constructor in the same class; must be the first statement |

> **Watch For:** If a class defines only `Student(String name, double gpa)`, then `new Student()` will not compile, because the compiler no longer provides a default constructor.

---

## Topic 13: Java Methods

```java
public static double average(int a, int b) {   // modifiers, return type, name, parameters
    return (a + b) / 2.0;                       // must return a double
}
```

| Term | Meaning |
|------|---------|
| **Method signature** | The method name plus its parameter list (types, number, order) |
| **Return type** | The type of value sent back; `void` means nothing is returned |
| **Parameter vs. argument** | Parameters are in the definition; arguments are the values passed in the call |
| **Accessor (getter)** | Returns a field's value; usually named `getX()` (or `isX()` for booleans) |
| **Mutator (setter)** | Changes a field's value; usually `void setX(...)` |
| **Pass by value** | Java copies the argument. Changing a primitive parameter does not change the caller's variable. |

### Method Overloading

Overloaded methods share a name but have **different parameter lists**.

```java
public int add(int a, int b) { return a + b; }
public double add(double a, double b) { return a + b; }
public int add(int a, int b, int c) { return a + b + c; }
// public double add(int a, int b) { }  // compile error: only the return type differs
```

> **Watch For:** A different return type alone is **not** overloading. The parameter list must differ.

### Static vs. Instance Methods

| Static Method | Instance Method |
|---------------|-----------------|
| Declared with `static` | No `static` keyword |
| Called on the class: `Math.sqrt(9)` | Called on an object: `s1.getName()` |
| Cannot directly use instance variables or `this` | Can use instance and static variables |
| Example: `main`, `Math` methods | Example: getters and setters |

> **Watch For:** Calling an instance method from `main` without an object (for example `getName();` inside `static void main`) causes a compile error.
