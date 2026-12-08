# Exam Strategies
## Java Foundations (1Z0-811) | Exam Preparation

Use this page to sharpen your test-taking approach, then practice on the [interactive practice questions](PracticeQuestions.md) and finish with the [review checklist](ReviewChecklist.md).

---

### Common Exam Question Patterns

**Pattern 1: "What is the output?"**
The most common question type. You get a short code snippet and choose the printed result. Key skill: trace the code line by line on scratch paper, tracking each variable's value. Never guess from a quick glance.

**Pattern 2: "Does this code compile?"**
One option is usually "Compilation fails." Key skill: scan for missing semicolons, type mismatches (`int x = 5.5;`), uninitialized local variables, missing return statements, and calls to private members from another class.

**Pattern 3: "Which exception is thrown?"**
Key skill: match the operation to the exception. Bad array index means `ArrayIndexOutOfBoundsException`; a method call on `null` means `NullPointerException`; integer division by zero means `ArithmeticException`.

**Pattern 4: "Which two statements are true?"**
Multiple-response questions tell you how many answers to choose. Key skill: evaluate every option independently as true or false before picking.

**Pattern 5: "Which concept or tool?"**
Conceptual questions about JDK vs. JRE, features of Java, OOP terms, or which class to use. Key skill: know the definition tables in [Part 1](Part1_JavaFundamentals.md) cold.

---

### Code-Tracing Traps to Check Every Time

| Trap | Example | Result |
|------|---------|--------|
| Integer division | `5 / 2` | `2`, not `2.5` |
| Postfix vs. prefix | `int y = x++;` | y gets the old value |
| String concatenation order | `2 + 3 + "x"` vs. `"x" + 2 + 3` | `"5x"` vs. `"x23"` |
| String immutability | `s.toUpperCase();` without assignment | `s` is unchanged |
| `==` on Strings | `new String("a") == "a"` | `false` |
| Missing `break` in switch | Case falls through | Extra lines print |
| Off-by-one loop bounds | `i <= arr.length` | Exception on the last pass |
| substring end index | `"hello".substring(1, 3)` | `"el"` (end is excluded) |
| Casting truncates | `(int) 7.9` | `7` |
| Short-circuit logic | `false && (x++ > 0)` | `x++` never runs |

---

### Elimination Strategies

- **Check for compile errors first.** If the code cannot compile, every output answer is wrong.
- **Trace with a variable table.** Write each variable as a column and update it after each line.
- **Watch for plausible distractors.** Wrong answers are often what you would get if you fell for one of the traps above. If your answer matches a "trap" result, re-trace.
- **Read the question twice.** Notice words like "NOT," "compile," "runtime," and "choose two."
- **Flag and move on.** At 2 minutes per question, do not spend 6 minutes on one. Flag it and come back.

---

### Suggested Four-Week Study Plan

| Week | Topics | Practice Goal |
|------|--------|---------------|
| 1 | Parts 1 and 2: Java basics, data types, operators | Write and run 5 short programs using casting, operators, and `printf` |
| 2 | Part 2 (String, Math, Random) and Part 3 (decisions) | Predict output for 20 String and switch snippets before running them |
| 3 | Part 3 (loops) and Part 4 (exceptions, arrays, ArrayList) | Build a program that stores, searches, and prints a list |
| 4 | Part 5 (classes and methods) and full review | Complete at least two full-length timed practice exams; score 80% or higher before scheduling |
