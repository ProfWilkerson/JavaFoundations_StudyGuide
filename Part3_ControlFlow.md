# Part 3: Control Flow
## Java Foundations (1Z0-811) | Topics 8 and 9

This part covers decision statements, comparing values, loops, and the `break` and `continue` statements.

---

## Topic 8: Using Decision Statements

### if, else if, else

```java
if (score >= 90) {
    grade = 'A';
} else if (score >= 80) {
    grade = 'B';
} else {
    grade = 'C';
}
```

Only the **first** true branch runs. Order your conditions from most specific to least specific.

### The switch Statement

```java
switch (day) {
    case 1:
        System.out.println("Monday");
        break;
    case 2:
        System.out.println("Tuesday");
        break;
    default:
        System.out.println("Other");
}
```

| Rule | Detail |
|------|--------|
| **Allowed types** | `int`, `char`, `byte`, `short`, `String`, enums, and their wrapper classes |
| **Not allowed** | `long`, `float`, `double`, `boolean` |
| **Fall-through** | Without `break`, execution continues into the next case until a `break` or the end of the switch |
| **default** | Optional. Runs when no case matches. Can appear anywhere but usually goes last. |
| **Case labels** | Must be constants (literals or `final` variables). Duplicates cause a compile error. |

> **Watch For:** Fall-through questions. If `day` is `1` and the first `break` is missing, the output is `Monday` then `Tuesday`.

### Comparing Values: == vs. equals() vs. compareTo()

| Comparison | Use For | What It Checks |
|------------|---------|----------------|
| `==` | Primitives | Whether the values are equal |
| `==` | Objects (including Strings) | Whether both variables point to the **same object** in memory |
| `equals()` | Strings and other objects | Whether the **content** is the same |
| `compareTo()` | Strings | Alphabetical order: negative if first comes before, 0 if equal, positive if after |

```java
String a = "hello";
String b = "hello";
String c = new String("hello");

System.out.println(a == b);        // true  (both point to the same pooled literal)
System.out.println(a == c);        // false (new creates a separate object)
System.out.println(a.equals(c));   // true  (same content)
System.out.println("apple".compareTo("banana"));  // negative number
```

**Rule of thumb:** Always use `equals()` to compare String content.

---

## Topic 9: Using Looping Statements

| Loop | Syntax | Best Used When | Runs at Least Once? |
|------|--------|----------------|---------------------|
| `for` | `for (int i = 0; i < 5; i++) { }` | You know how many times to repeat | No |
| Enhanced `for` | `for (String s : names) { }` | Reading every element of an array or collection | No |
| `while` | `while (condition) { }` | Repeat until a condition changes, count unknown | No |
| `do-while` | `do { } while (condition);` | The body must run at least once (menus, input validation) | **Yes** |

> **Watch For:**
> - `do-while` ends with a semicolon after the condition.
> - The enhanced `for` loop gives you no index and cannot replace elements in an array.
> - Off-by-one errors: `i <= arr.length` goes one past the last index.
> - A `for` loop variable declared in the header (`int i`) is not available after the loop.

### break and continue

| Statement | Effect |
|-----------|--------|
| `break` | Exits the loop (or switch) immediately |
| `continue` | Skips the rest of the current iteration and jumps to the next one |

```java
for (int i = 1; i <= 5; i++) {
    if (i == 2) continue;   // skip 2
    if (i == 4) break;      // stop at 4
    System.out.print(i + " ");
}
// Output: 1 3
```
