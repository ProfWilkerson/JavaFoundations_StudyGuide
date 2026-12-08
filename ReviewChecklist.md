# Review Checklist
## Java Foundations (1Z0-811) | High-Priority Review

These are the most commonly tested concepts on the 1Z0-811 exam. Make sure you can explain each one and write an example from memory.

---

**Java Fundamentals** ([Part 1](Part1_JavaFundamentals.md))

- [ ] JDK vs. JRE vs. JVM, and which one includes `javac`
- [ ] Features of Java, especially platform independence and bytecode
- [ ] Program structure order: package, import, class
- [ ] Valid identifiers and naming conventions
- [ ] What `java.lang` includes and what must be imported from `java.util`

**Data and Operators** ([Part 2](Part2_DataOperatorsClasses.md))

- [ ] The 8 primitive types, and the `L` and `F` literal suffixes
- [ ] Widening (implicit) vs. narrowing (explicit) casting, and truncation
- [ ] Integer division and the `%` operator
- [ ] Prefix vs. postfix increment
- [ ] Short-circuit `&&` and `||`
- [ ] Operator precedence and String concatenation order

**String, Math, and Random** ([Part 2](Part2_DataOperatorsClasses.md))

- [ ] String immutability
- [ ] `charAt`, `indexOf`, `substring` (end excluded), `length()`
- [ ] `printf` format specifiers: `%d`, `%.2f`, `%s`, `%n`
- [ ] `Math.pow` and `Math.sqrt` return `double`
- [ ] Random range formula: `nextInt(max - min + 1) + min`

**Control Flow** ([Part 3](Part3_ControlFlow.md))

- [ ] switch allowed types and fall-through
- [ ] `==` vs. `equals()` for Strings
- [ ] `do-while` always runs at least once
- [ ] `break` vs. `continue`

**Errors and Collections** ([Part 4](Part4_ErrorsCollections.md))

- [ ] Syntax vs. runtime vs. logic errors
- [ ] Which operation throws which common exception
- [ ] catch order: specific before general
- [ ] `length` vs. `length()` vs. `size()`
- [ ] ArrayList `add`, `get`, `set`, `remove` and how indexes shift

**Classes and Methods** ([Part 5](Part5_ClassesMethods.md))

- [ ] Class vs. instance vs. local variables
- [ ] When the compiler provides a default constructor
- [ ] Constructors have no return type
- [ ] Overloading requires a different parameter list
- [ ] Static methods cannot directly use instance members

---

### Additional Resources

- [Oracle MyLearn](https://mylearn.oracle.com): registration and the official 1Z0-811 topic list
- [dev.java Learn](https://dev.java/learn/): free official Java tutorials
- [dev.java Java certification overview](https://dev.java/learn/java-cert-overview/): where 1Z0-811 fits among Oracle's Java exams
