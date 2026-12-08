/*
 * Practice question bank for the Java Foundations (1Z0-811) study guide.
 *
 * Each question:
 *   topic   - exam topic label shown on the card and used by the topic filter
 *   prompt  - question text (wrap code words in `backticks`)
 *   code    - optional code snippet shown under the prompt
 *   choose  - optional; number of answers to select for "choose two" questions
 *   options - each option has text, correct (true/false), and why (the explanation)
 *
 * To add a question, copy any block below and edit it.
 */
window.QUIZ_DATA = [
  {
    topic: "Topic 1: What Is Java?",
    prompt: "Which feature of Java allows the same compiled `.class` file to run on both Windows and macOS?",
    options: [
      { text: "Automatic garbage collection", correct: false,
        why: "Garbage collection frees unused memory automatically. It makes Java robust, but it has nothing to do with which operating system can run the program." },
      { text: "Platform independence through the JVM", correct: true,
        why: "The compiler produces bytecode, not machine code for one operating system. Any device with a JVM can run that same bytecode." },
      { text: "Multithreading", correct: false,
        why: "Multithreading lets a program run several tasks at the same time. It does not make bytecode portable between operating systems." },
      { text: "Strong type checking", correct: false,
        why: "Type checking catches errors at compile time, which makes Java robust. It does not let a compiled file run on different operating systems." }
    ]
  },
  {
    topic: "Topic 2: Java Basics",
    prompt: "A student needs to write and compile Java programs on a new laptop. What is the minimum they must install?",
    options: [
      { text: "JVM", correct: false,
        why: "The JVM only runs bytecode. It cannot compile source code, and it is installed as part of the JRE or JDK rather than on its own." },
      { text: "JRE", correct: false,
        why: "The JRE can run Java programs, but it does not include `javac`, so it cannot compile them." },
      { text: "JDK", correct: true,
        why: "The JDK includes the JRE plus development tools such as the `javac` compiler. Writing and compiling code requires the JDK." },
      { text: "A web browser", correct: false,
        why: "A browser cannot compile Java source code. Compiling requires `javac`, which comes with the JDK." }
    ]
  },
  {
    topic: "Topic 3: Basic Java Elements",
    prompt: "Which class can be used without an `import` statement?",
    options: [
      { text: "`ArrayList`", correct: false,
        why: "`ArrayList` is in `java.util`, so it must be imported: `import java.util.ArrayList;`" },
      { text: "`Scanner`", correct: false,
        why: "`Scanner` is in `java.util`, so it must be imported: `import java.util.Scanner;`" },
      { text: "`Random`", correct: false,
        why: "`Random` is in `java.util`, so it must be imported: `import java.util.Random;`" },
      { text: "`Math`", correct: true,
        why: "`Math` is in `java.lang`, which Java imports automatically into every program." }
    ]
  },
  {
    topic: "Topic 4: Data Types",
    prompt: "What is the output of the following code?",
    code: `double d = 7.8;
int i = (int) d;
System.out.println(i + 1);`,
    options: [
      { text: "8.8", correct: false,
        why: "This would be the result of `d + 1`. The variable `i` is an `int`, so `i + 1` is also an `int` with no decimal part." },
      { text: "9", correct: false,
        why: "This assumes the cast rounds 7.8 up to 8. Casting a `double` to an `int` truncates (drops the decimal), so `i` is 7." },
      { text: "8", correct: true,
        why: "The cast truncates 7.8 to 7. Then 7 + 1 is 8." },
      { text: "Compilation fails", correct: false,
        why: "Narrowing from `double` to `int` is legal when you use an explicit cast like `(int)`. The code compiles." }
    ]
  },
  {
    topic: "Topic 5: Operators",
    prompt: "What is the output of the following code?",
    code: `int x = 4;
int y = x++ + ++x;
System.out.println(x + " " + y);`,
    options: [
      { text: "5 9", correct: false,
        why: "This treats `x++` and `++x` as if only one increment happened. Both increment x, so x ends at 6, not 5." },
      { text: "6 10", correct: true,
        why: "`x++` uses 4, then x becomes 5. `++x` makes x 6, then uses 6. So y = 4 + 6 = 10, and x ends at 6." },
      { text: "6 11", correct: false,
        why: "This treats `x++` as using the new value 5. Postfix uses the old value (4) first, then increments." },
      { text: "5 10", correct: false,
        why: "The value of y is right, but x was incremented twice (once by each operator), so x is 6." }
    ]
  },
  {
    topic: "Topic 5: Operators",
    prompt: "What is the output of the following code?",
    code: `int a = 10;
boolean result = (a > 5) || (a / 0 > 1);
System.out.println(result);`,
    options: [
      { text: "true", correct: true,
        why: "`||` short-circuits. The left side `(a > 5)` is already true, so Java never evaluates `a / 0` and prints true." },
      { text: "false", correct: false,
        why: "With `||`, only one side needs to be true. The left side is true, so the whole expression is true." },
      { text: "An ArithmeticException is thrown", correct: false,
        why: "Dividing an int by zero would throw this exception, but short-circuit evaluation means the right side never runs." },
      { text: "Compilation fails", correct: false,
        why: "Dividing by a literal 0 is legal syntax. Division by zero is a runtime problem, not a compile error, and here it is never reached." }
    ]
  },
  {
    topic: "Topic 6: String Class",
    prompt: "What is the output of the following code?",
    code: `String s = "Certified";
System.out.println(s.substring(2, 5).toUpperCase());`,
    options: [
      { text: "RTIF", correct: false,
        why: "This includes index 5 (\"f\"). In `substring(begin, end)`, the end index is excluded." },
      { text: "ERT", correct: false,
        why: "This starts at index 1. Indexes start at 0, so index 2 is \"r\"." },
      { text: "RTI", correct: true,
        why: "Indexes 2, 3, and 4 are \"rti\" (index 5 is excluded). `toUpperCase()` returns \"RTI\"." },
      { text: "rti", correct: false,
        why: "The substring is right, but `toUpperCase()` is called on it before printing, so the letters are uppercase." }
    ]
  },
  {
    topic: "Topic 7: Random and Math",
    prompt: "Given `Random rand = new Random();`, which expression produces a random whole number from 1 to 10, inclusive?",
    options: [
      { text: "`rand.nextInt(10)`", correct: false,
        why: "`nextInt(10)` returns 0 through 9. It can return 0 and never returns 10." },
      { text: "`rand.nextInt(11)`", correct: false,
        why: "`nextInt(11)` returns 0 through 10. It can still return 0." },
      { text: "`rand.nextInt(10) + 1`", correct: true,
        why: "`nextInt(10)` returns 0 through 9. Adding 1 shifts the range to 1 through 10." },
      { text: "`(int) Math.random() * 10 + 1`", correct: false,
        why: "The cast applies to `Math.random()` before the multiplication. `Math.random()` is always below 1.0, so the cast makes it 0 and the result is always 1. The fix is `(int)(Math.random() * 10) + 1`." }
    ]
  },
  {
    topic: "Topic 8: Decision Statements",
    prompt: "What is the output of the following code?",
    code: `int n = 2;
switch (n) {
    case 1: System.out.print("A");
    case 2: System.out.print("B");
    case 3: System.out.print("C"); break;
    default: System.out.print("D");
}`,
    options: [
      { text: "B", correct: false,
        why: "This would be right only if case 2 ended with `break`. Without it, execution falls through into case 3." },
      { text: "BC", correct: true,
        why: "Execution starts at case 2, falls through to case 3 (no `break`), prints C, then stops at the `break`." },
      { text: "BCD", correct: false,
        why: "The `break` at the end of case 3 exits the switch, so `default` never runs." },
      { text: "ABC", correct: false,
        why: "Execution starts at the matching case (2), not at the top. Case 1 is skipped." }
    ]
  },
  {
    topic: "Topic 8: Decision Statements",
    prompt: "What is the output of the following code?",
    code: `String a = "java";
String b = new String("java");
System.out.println((a == b) + " " + a.equals(b));`,
    options: [
      { text: "true true", correct: false,
        why: "`==` checks whether two variables point to the same object. `new` creates a separate object, so `a == b` is false." },
      { text: "false false", correct: false,
        why: "`equals()` compares the characters, and both Strings contain \"java\", so `a.equals(b)` is true." },
      { text: "true false", correct: false,
        why: "This reverses the two comparisons. `==` compares references (false here), while `equals()` compares content (true here)." },
      { text: "false true", correct: true,
        why: "`new` creates a different object, so `==` is false. The content is identical, so `equals()` is true." }
    ]
  },
  {
    topic: "Topic 9: Loops",
    prompt: "What is the output of the following code?",
    code: `int k = 10;
do {
    k++;
} while (k < 5);
System.out.println(k);`,
    options: [
      { text: "10", correct: false,
        why: "This assumes the condition is checked before the body runs. A `do-while` always runs its body once first, so k is incremented." },
      { text: "11", correct: true,
        why: "The body runs once, making k 11. Then `11 < 5` is false, so the loop ends." },
      { text: "5", correct: false,
        why: "k starts at 10 and only goes up. It never counts down to 5." },
      { text: "The loop never ends", correct: false,
        why: "After the first pass, `k < 5` is false, so the loop stops right away." }
    ]
  },
  {
    topic: "Topic 10: Debugging and Exceptions",
    prompt: "What happens when the following code runs?",
    code: `int[] arr = new int[3];
arr[3] = 5;`,
    options: [
      { text: "Compilation fails", correct: false,
        why: "The compiler does not check index values against array sizes. The code compiles and fails only when it runs." },
      { text: "An ArithmeticException is thrown", correct: false,
        why: "`ArithmeticException` comes from math errors such as integer division by zero. There is no division here." },
      { text: "An ArrayIndexOutOfBoundsException is thrown", correct: true,
        why: "An array of size 3 has indexes 0, 1, and 2. Index 3 is out of range, so this exception is thrown at runtime." },
      { text: "A NullPointerException is thrown", correct: false,
        why: "`NullPointerException` happens when a variable holds `null`. The array was created with `new`, so it is not null." }
    ]
  },
  {
    topic: "Topic 11: Arrays and ArrayLists",
    prompt: "What is the output of the following code?",
    code: `ArrayList<Integer> list = new ArrayList<>();
list.add(10);
list.add(20);
list.add(30);
list.remove(1);
list.add(0, 5);
System.out.println(list);`,
    options: [
      { text: "[5, 10, 30]", correct: true,
        why: "`remove(1)` with an int argument removes the element at index 1 (20), leaving [10, 30]. `add(0, 5)` inserts 5 at the front." },
      { text: "[5, 20, 30]", correct: false,
        why: "This removes the element at index 0. Indexes start at 0, so index 1 is the second element, 20." },
      { text: "[10, 5, 30]", correct: false,
        why: "`add(0, 5)` inserts at index 0, the front of the list, not at index 1." },
      { text: "[5, 10, 20, 30]", correct: false,
        why: "This ignores `remove(1)`. That call removes 20 before 5 is added." }
    ]
  },
  {
    topic: "Topic 12: Classes and Constructors",
    prompt: "What is the result of compiling and running the following code?",
    code: `public class Box {
    private int size;
    public Box(int size) { this.size = size; }

    public static void main(String[] args) {
        Box b = new Box();
        System.out.println("Created");
    }
}`,
    options: [
      { text: "Created", correct: false,
        why: "The program never runs because it does not compile. `new Box()` has no matching constructor." },
      { text: "Compilation fails", correct: true,
        why: "Because the class defines a constructor, the compiler does not add a default no-argument constructor. `new Box()` has nothing to call." },
      { text: "A runtime exception is thrown", correct: false,
        why: "Constructor matching is checked by the compiler, so this is caught at compile time, not at runtime." },
      { text: "Nothing prints", correct: false,
        why: "There is no runtime path that skips the print statement. The real problem is earlier: the code does not compile." }
    ]
  },
  {
    topic: "Topic 13: Methods",
    prompt: "Which two methods correctly overload `public int calc(int a, int b)` in the same class?",
    choose: 2,
    options: [
      { text: "`public double calc(int a, int b)`", correct: false,
        why: "Only the return type changed. The parameter list (int, int) is the same, so this is a compile error, not an overload." },
      { text: "`public int calc(int a)`", correct: true,
        why: "A different number of parameters makes a valid overload." },
      { text: "`public int calc(double a, int b)`", correct: true,
        why: "A different parameter type makes a valid overload." },
      { text: "`private int calc(int x, int y)`", correct: false,
        why: "Changing the access modifier and parameter names does not change the signature. It is still calc(int, int), which is a compile error." }
    ]
  }
];
