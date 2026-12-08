# Part 4: Errors and Collections
## Java Foundations (1Z0-811) | Topics 10 and 11

This part covers types of errors, common exceptions, `try` and `catch`, arrays, and ArrayLists.

---

## Topic 10: Debugging and Exception Handling

### Types of Errors

| Error Type | When It Appears | Example | How You Find It |
|------------|-----------------|---------|-----------------|
| **Syntax (compile-time) error** | During compilation; the program will not run | Missing semicolon, misspelled keyword, type mismatch | The compiler (`javac`) reports it with a line number |
| **Runtime error (exception)** | While the program runs | Dividing an int by zero, index out of range | The program stops and prints a stack trace |
| **Logic error** | The program runs but gives wrong results | Using `<` instead of `<=`, wrong formula | Testing, tracing, print statements, a debugger |

### Common Exceptions

| Exception | Caused By |
|-----------|-----------|
| `ArithmeticException` | Integer division by zero (`10 / 0`). Note: `10.0 / 0` gives `Infinity`, no exception. |
| `ArrayIndexOutOfBoundsException` | Using an array index below 0 or at or above `length` |
| `StringIndexOutOfBoundsException` | Bad index in `charAt()` or `substring()` |
| `IndexOutOfBoundsException` | Bad index in an `ArrayList` method such as `get()` |
| `NullPointerException` | Calling a method on a variable that holds `null` |
| `NumberFormatException` | Converting bad text to a number: `Integer.parseInt("abc")` |
| `InputMismatchException` | `Scanner.nextInt()` receives input that is not an int |

### try and catch

```java
try {
    int result = 10 / divisor;        // code that might throw
    System.out.println(result);
} catch (ArithmeticException e) {     // specific exception first
    System.out.println("Cannot divide by zero.");
} catch (Exception e) {               // general exception last
    System.out.println("Error: " + e.getMessage());
}
System.out.println("Program continues");
```

- When an exception is thrown, the rest of the `try` block is skipped and control jumps to the first matching `catch`.
- If no exception occurs, all `catch` blocks are skipped.
- **Order matters:** catch the more specific exception before `Exception`. Reversing them causes a compile error (the specific catch is unreachable).

---

## Topic 11: Arrays and ArrayLists

### One-Dimensional Arrays

```java
int[] scores = new int[5];               // 5 elements, all 0
String[] names = {"Ana", "Ben", "Cy"};   // declare and initialize
scores[0] = 88;                          // first index is 0
System.out.println(names.length);        // 3  (length is a field, no parentheses)

for (int i = 0; i < scores.length; i++) {
    System.out.println(scores[i]);
}
```

**Default values:** `0` for int, `0.0` for double, `false` for boolean, `null` for objects (including String).

### ArrayList (java.util, import required)

```java
import java.util.ArrayList;

ArrayList<String> list = new ArrayList<>();   // holds objects only: use Integer, not int
list.add("Red");           // [Red]
list.add("Blue");          // [Red, Blue]
list.add(1, "Green");      // [Red, Green, Blue]  inserts at index 1
list.set(0, "Pink");       // [Pink, Green, Blue] replaces index 0
list.remove("Green");      // [Pink, Blue]
System.out.println(list.get(1));            // Blue
System.out.println(list.size());            // 2
System.out.println(list.contains("Pink"));  // true
```

| Method | Purpose |
|--------|---------|
| `add(e)` / `add(i, e)` | Append / insert at index (later elements shift right) |
| `get(i)` | Return element at index |
| `set(i, e)` | Replace element at index |
| `remove(i)` / `remove(obj)` | Remove by index / by value (later elements shift left) |
| `size()` | Number of elements |
| `contains(obj)`, `indexOf(obj)`, `isEmpty()`, `clear()` | Search and manage the list |

### Traversing an ArrayList

```java
for (int i = 0; i < list.size(); i++) { System.out.println(list.get(i)); }  // standard for

for (String color : list) { System.out.println(color); }                   // enhanced for

Iterator<String> it = list.iterator();    // import java.util.Iterator
while (it.hasNext()) {
    String color = it.next();
    if (color.equals("Pink")) it.remove();  // safe way to remove while looping
}
```

### Arrays vs. ArrayList

| Feature | Array | ArrayList |
|---------|-------|-----------|
| Size | Fixed when created | Grows and shrinks automatically |
| Holds | Primitives or objects | Objects only (wrapper classes for primitives) |
| Get size | `arr.length` | `list.size()` |
| Access | `arr[i]` | `list.get(i)` |
| Change | `arr[i] = x` | `list.set(i, x)` |
| Import | None | `java.util.ArrayList` |

> **Watch For:** Three different ways to get a size. Arrays use `length` (field), Strings use `length()` (method), ArrayLists use `size()` (method).
