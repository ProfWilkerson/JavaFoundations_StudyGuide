# Part 2: Data, Operators, and Built-In Classes
## Java Foundations (1Z0-811) | Topics 4 to 7

This part covers primitive data types, casting, operators and precedence, the String class, and the Math and Random classes.

---

## Topic 4: Working with Java Data Types

### Primitive Data Types

| Type | Size | Example | Notes |
|------|------|---------|-------|
| `byte` | 8 bits | `byte b = 100;` | Range -128 to 127 |
| `short` | 16 bits | `short s = 3000;` | |
| `int` | 32 bits | `int count = 42;` | Default type for whole-number literals |
| `long` | 64 bits | `long big = 9000000000L;` | Needs `L` suffix for large literals |
| `float` | 32 bits | `float price = 9.99F;` | Needs `F` suffix, or it will not compile |
| `double` | 64 bits | `double avg = 85.5;` | Default type for decimal literals |
| `char` | 16 bits | `char grade = 'A';` | Single quotes, one character |
| `boolean` | n/a | `boolean done = false;` | Only `true` or `false`, never 0 or 1 |

`String` is **not** a primitive. It is a class (reference type) and uses double quotes: `String name = "Ada";`

### Declaring, Initializing, and final

```java
int score;                      // declaration
score = 90;                     // initialization
int total = 0, count = 5;       // declare and initialize several at once
final double TAX_RATE = 0.07;   // final = constant, cannot be reassigned
// TAX_RATE = 0.08;             // compile error
```

> **Watch For:** A local variable must be initialized before it is used, or the code will not compile.

### Casting

| Type | Direction | Syntax | Example |
|------|-----------|--------|---------|
| **Implicit (widening)** | Smaller to larger: byte, short, int, long, float, double | Automatic | `int i = 10; double d = i;` gives 10.0 |
| **Explicit (narrowing)** | Larger to smaller | `(type)` cast required | `double d = 9.78; int i = (int) d;` gives 9 |

> **Watch For:** Casting a `double` to an `int` **truncates** (drops the decimal). It does not round. `(int) 9.99` is `9`.

---

## Topic 5: Working with Java Operators

| Category | Operators | Key Rule |
|----------|-----------|----------|
| **Arithmetic** | `+ - * / %` | `int / int` gives an `int`: `7 / 2` is `3`. `%` gives the remainder: `7 % 2` is `1`. |
| **Increment / decrement** | `++ --` | Prefix (`++x`) changes first, then uses. Postfix (`x++`) uses first, then changes. |
| **Relational** | `== != < > <= >=` | Always produce a `boolean`. |
| **Compound assignment** | `+= -= *= /= %=` | `x += 5` means `x = x + 5`, with an automatic cast back to x's type. |
| **Logical** | `&&` (AND), `\|\|` (OR), `!` (NOT) | `&&` and `\|\|` short-circuit: the right side may never run. |
| **Conditional (ternary)** | `? :` | `String r = (age >= 18) ? "adult" : "minor";` |

```java
int x = 5;
int a = x++;   // a = 5, x = 6
int b = ++x;   // x = 7, b = 7

System.out.println(7 / 2);         // 3
System.out.println(7.0 / 2);       // 3.5
System.out.println(1 + 2 + "3");   // "33"  (left to right: 3, then "3" + "3")
System.out.println("1" + 2 + 3);   // "123" (once a String appears, + concatenates)
```

### Operator Precedence (highest to lowest)

1. Parentheses `( )`
2. Postfix `x++ x--`
3. Unary and prefix `++x --x ! (cast)`
4. Multiplicative `* / %`
5. Additive `+ -`
6. Relational `< > <= >=`
7. Equality `== !=`
8. Logical AND `&&`
9. Logical OR `||`
10. Ternary `? :`
11. Assignment `= += -=` and the rest

Operators with the same precedence evaluate left to right (assignment is the exception, right to left). Example: `10 - 4 + 2 * 3` is `10 - 4 + 6`, which is `12`.

---

## Topic 6: Working with the String Class

Strings are **immutable**. Methods return a new String; they never change the original.

| Method | Returns | Example (`s = "Java Rocks"`) |
|--------|---------|------------------------------|
| `length()` | int | `10` |
| `charAt(i)` | char | `s.charAt(0)` is `'J'` |
| `indexOf(str)` | int (or -1 if not found) | `s.indexOf("R")` is `5` |
| `substring(begin)` | String | `s.substring(5)` is `"Rocks"` |
| `substring(begin, end)` | String, **end is excluded** | `s.substring(0, 4)` is `"Java"` |
| `toUpperCase()` / `toLowerCase()` | String | `"JAVA ROCKS"` |
| `trim()` | String without leading and trailing spaces | `"  hi  ".trim()` is `"hi"` |
| `equals(str)` / `equalsIgnoreCase(str)` | boolean | Compares content |
| `compareTo(str)` | int: negative, 0, or positive | Alphabetical (dictionary) order |
| `contains`, `startsWith`, `endsWith` | boolean | `s.contains("Rock")` is `true` |
| `replace(old, new)` | String | `s.replace('a', 'o')` is `"Jovo Rocks"` |
| `concat(str)` | String | Same as `+` |

> **Watch For:** Indexes start at 0. The last index is `length() - 1`. `s.toUpperCase();` on its own line does nothing useful because the result is never stored.

### Escape Sequences

| Escape | Meaning |
|--------|---------|
| `\n` | New line |
| `\t` | Tab |
| `\"` | Double quote |
| `\'` | Single quote |
| `\\` | Backslash |

### Format Specifiers

| Specifier | Formats |
|-----------|---------|
| `%d` | Integer |
| `%f` / `%.2f` | Decimal / decimal with 2 places |
| `%s` | String |
| `%c` | Character |
| `%b` | Boolean |
| `%n` | Platform new line |

```java
System.out.printf("%s scored %d points (%.1f%%)%n", "Ana", 47, 94.0);
// Ana scored 47 points (94.0%)
String msg = String.format("Total: $%.2f", 19.5);   // "Total: $19.50"
```

---

## Topic 7: Working with the Random and Math Classes

### The Math Class (java.lang, no import)

| Method | Returns | Example |
|--------|---------|---------|
| `Math.abs(x)` | Same type as x | `Math.abs(-7)` is `7` |
| `Math.pow(a, b)` | double | `Math.pow(2, 3)` is `8.0` |
| `Math.sqrt(x)` | double | `Math.sqrt(25)` is `5.0` |
| `Math.max(a, b)` / `Math.min(a, b)` | Larger / smaller value | `Math.max(4, 9)` is `9` |
| `Math.round(x)` | long (from a double) | `Math.round(2.5)` is `3` |
| `Math.ceil(x)` / `Math.floor(x)` | double | `Math.ceil(2.1)` is `3.0`, `Math.floor(2.9)` is `2.0` |
| `Math.random()` | double from 0.0 up to (not including) 1.0 | |
| `Math.PI` | Constant | `3.141592653589793` |

### The Random Class (java.util, import required)

```java
import java.util.Random;

Random rand = new Random();
int die = rand.nextInt(6) + 1;      // nextInt(6) gives 0 to 5, so die is 1 to 6
double d = rand.nextDouble();       // 0.0 up to (not including) 1.0
boolean flip = rand.nextBoolean();  // true or false

// Same result with Math.random():
int die2 = (int)(Math.random() * 6) + 1;
```

**Range formula:** `rand.nextInt(max - min + 1) + min` gives a whole number from `min` to `max`, inclusive.
