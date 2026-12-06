// Topic: Java (Core category). Copy this file to add another topic, then import it in ../question-data.js
// Question format: see the template at the top of ../question-data.js

export const javaCore = {
  name: 'Java',
  slug: 'java',
  questions: [
    {
      title: 'What is Java?',
      level: 'EASY',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Java is a high-level, object-oriented, platform-independent language that runs on the JVM.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['High-level and object-oriented', 'Platform-independent', 'Source is compiled to bytecode, which the JVM executes'] },
        ],
      },
    },
    {
      title: 'Why is Java platform-independent?',
      level: 'EASY',
      asked: 68,
      companies: [],
      answer: {
        summary: 'Java compiles to bytecode, and any OS with a JVM can run that same bytecode.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Compile', text: 'Source code becomes bytecode (.class files)' },
              { title: 'Run anywhere', text: 'The JVM on each OS executes the same bytecode' },
            ],
          },
          { type: 'tip', text: 'Say: write once, run anywhere. The bytecode is portable, the JVM is platform-specific.' },
        ],
      },
    },
    {
      title: 'What is the difference between JDK, JRE and JVM?',
      level: 'EASY',
      asked: 66,
      companies: [],
      answer: {
        summary: 'JDK builds Java apps, JRE runs them, JVM executes the bytecode.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'JDK', text: 'Full development kit for building Java applications.' },
              { title: 'JRE', text: 'Runtime environment and libraries needed to run them.' },
              { title: 'JVM', text: 'The engine that executes Java bytecode.' },
            ],
          },
        ],
      },
    },
    {
      title: 'Why is Java not purely object-oriented?',
      level: 'EASY',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Java supports primitive types and allows operations without creating objects.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Primitives: int, char, boolean, float, double (and more) are not objects', 'You can operate on them without creating any object'] },
        ],
      },
    },
    {
      title: 'What is bytecode?',
      level: 'EASY',
      asked: 50,
      companies: [],
      answer: {
        summary: 'Bytecode is the intermediate code the Java compiler generates and the JVM executes.',
        blocks: [
          { type: 'tip', text: 'Flow: .java source → javac → .class bytecode → JVM → machine execution.' },
        ],
      },
    },
    {
      title: 'What is the difference between a compiler and an interpreter?',
      level: 'EASY',
      asked: 45,
      companies: [],
      answer: {
        summary: 'A compiler translates the whole program before it runs; an interpreter translates and runs it line by line.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Compiler', items: ['Translates the entire program into machine code up front', 'Runs after translation'] },
            right: { title: 'Interpreter', items: ['Translates and executes line by line', 'Translation happens while the program runs'] },
          },
        ],
      },
    },
    {
      title: 'What are the primitive data types in Java?',
      level: 'EASY',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Eight basic, predefined value types.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Integer', text: 'byte, short, int, long' },
              { title: 'Decimal', text: 'float, double' },
              { title: 'Character', text: 'char' },
              { title: 'Boolean', text: 'boolean' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is type casting?',
      level: 'MEDIUM',
      asked: 48,
      companies: [],
      answer: {
        summary: 'Converting a value from one data type to another: widening is automatic, narrowing is manual.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Widening (automatic)', items: ['Smaller type to larger type', 'No risk of losing information', 'byte → short → char → int → long → float → double', 'int a = 10; double b = a;'] },
            right: { title: 'Narrowing (manual)', items: ['Larger type to smaller type', 'Data can be truncated or overflow', 'Target type in parentheses before the value', 'double x = 10.5; int y = (int) x;'] },
          },
        ],
      },
    },
    {
      title: 'What is the difference between == and .equals()?',
      level: 'EASY',
      asked: 72,
      companies: [],
      answer: {
        summary: '== compares primitive values or object references; .equals() compares object contents.',
        blocks: [
          {
            type: 'compare',
            left: { title: '==', items: ['Primitives: same value?', 'Objects: same object in memory?'] },
            right: { title: '.equals()', items: ['Do two objects contain the same data?', 'Can be overridden to define equality'] },
          },
        ],
      },
    },
    {
      title: 'What is the static keyword?',
      level: 'EASY',
      asked: 65,
      companies: [],
      answer: {
        summary: 'static makes a member belong to the class instead of to any one object.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Memory is allocated once, when the class is loaded',
              'Access it with the class name, no instance needed',
              'Can be used on variables (class variables), methods and blocks',
              'Example: static String college = "KIET";',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the final keyword?',
      level: 'EASY',
      asked: 62,
      companies: [],
      answer: {
        summary: 'final restricts modification.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'final variable', text: 'Cannot be reassigned.' },
              { title: 'final method', text: 'Cannot be overridden.' },
              { title: 'final class', text: 'Cannot be inherited.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is a constructor?',
      level: 'EASY',
      asked: 64,
      companies: [],
      answer: {
        summary: 'A constructor initializes an object. It has the class name and no return type.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Same name as the class', 'No return type', 'Runs automatically when the object is created'] },
        ],
      },
    },
    {
      title: 'Constructor vs method: what is the difference?',
      level: 'EASY',
      asked: 55,
      companies: [],
      answer: {
        summary: 'A constructor sets up an object at creation; a method performs operations when called.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Constructor', items: ['Initializes objects', 'Same name as the class', 'No return type', 'Called during object creation'] },
            right: { title: 'Method', items: ['Performs operations', 'Any valid name', 'Can have a return type', 'Called explicitly'] },
          },
        ],
      },
    },
    {
      title: 'What is the difference between break and continue?',
      level: 'EASY',
      asked: 50,
      companies: [],
      answer: {
        summary: 'break ends the loop; continue skips only the current iteration.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'break', items: ['Terminates the loop'] },
            right: { title: 'continue', items: ['Skips the current iteration and moves to the next'] },
          },
        ],
      },
    },
    {
      title: 'What is a wrapper class?',
      level: 'EASY',
      asked: 52,
      companies: [],
      answer: {
        summary: 'A java.lang class that wraps a primitive value in an object.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Each of the eight primitives has a wrapper class', 'Examples: Integer, Double, Character, Boolean'] },
        ],
      },
    },
    {
      title: 'What are autoboxing and unboxing?',
      level: 'EASY',
      asked: 54,
      companies: [],
      answer: {
        summary: 'Automatic compiler conversions between primitives and their wrapper classes (Java 5+).',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Autoboxing', items: ['Primitive → wrapper object', 'int a = 10; Integer obj = a;'] },
            right: { title: 'Unboxing', items: ['Wrapper object → primitive', 'Integer x = 20; int b = x;'] },
          },
          { type: 'tip', text: 'This is what lets primitives work with collections and other object-based APIs.' },
        ],
      },
    },
    {
      title: 'What are the four pillars of OOP?',
      level: 'EASY',
      asked: 85,
      companies: [],
      answer: {
        summary: 'Encapsulation, inheritance, polymorphism and abstraction.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Encapsulation', text: 'Wrap data and methods together and restrict access.' },
              { title: 'Inheritance', text: 'A class acquires properties and methods of another.' },
              { title: 'Polymorphism', text: 'One method name, multiple forms of behaviour.' },
              { title: 'Abstraction', text: 'Hide implementation, expose essential functionality.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is encapsulation?',
      level: 'EASY',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Wrapping data and methods into one unit and restricting direct access to the data with access modifiers.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Make fields private; expose public getters and setters',
              'Protects internal state from invalid changes',
              'Decouples code and makes systems easier to maintain',
              'Analogy: a car’s engine is hidden, you only use the steering wheel and pedals',
            ],
          },
        ],
      },
    },
    {
      title: 'What is inheritance?',
      level: 'EASY',
      asked: 70,
      companies: [],
      answer: {
        summary: 'A class acquires properties and methods of another class using extends. It models an IS-A relationship and enables code reuse.',
        blocks: [
          {
            type: 'cards',
            title: 'Types',
            items: [
              { title: 'Single', text: 'One child extends one parent: Car extends Vehicle.' },
              { title: 'Multilevel', text: 'A chain of more than two classes: ElectricCar → Car → Vehicle.' },
              { title: 'Hierarchical', text: 'Several children share one parent: Car and Bus extend Vehicle.' },
              { title: 'Multiple (interfaces)', text: 'Java has no multiple class inheritance, but a class can implement many interfaces.' },
              { title: 'Hybrid (interfaces)', text: 'Class inheritance plus interfaces: class Bus extends Vehicle implements Fare.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is polymorphism? Explain overloading vs overriding.',
      level: 'EASY',
      asked: 78,
      companies: [],
      answer: {
        summary: 'One method name can behave in multiple ways: overloading at compile time, overriding at runtime.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Overloading', items: ['Same name, different parameter lists', 'Usually in the same class', 'Compile-time polymorphism', 'add(int, int) and add(int, int, int)'] },
            right: { title: 'Overriding', items: ['Same method signature', 'Parent–child relationship', 'Runtime polymorphism', 'Dog overrides Animal.sound() with @Override'] },
          },
        ],
      },
    },
    {
      title: 'What is abstraction? Abstract class vs interface?',
      level: 'EASY',
      asked: 72,
      companies: [],
      answer: {
        summary: 'Abstraction hides implementation details and exposes only essentials, using abstract classes and interfaces.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Abstract class', items: ['Uses the abstract keyword', 'Can have constructors', 'Can have instance variables', 'Abstract and concrete methods', 'A class extends only one'] },
            right: { title: 'Interface', items: ['Uses the interface keyword', 'No constructors', 'Fields are implicitly public static final', 'Abstract, default, static and private methods (depending on version)', 'A class can implement many'] },
          },
          { type: 'tip', text: 'An abstract method has no body and ends with a semicolon: abstract void sound();' },
        ],
      },
    },
    {
      title: 'What is the this keyword?',
      level: 'MEDIUM',
      asked: 56,
      companies: [],
      answer: {
        summary: 'this refers to the current object.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Resolve shadowing', text: 'this.name = name tells Java you mean the field, not the parameter.' },
              { title: 'Constructor chaining', text: 'this(...) calls another constructor in the same class and avoids duplicate init code.' },
              { title: 'Pass current object', text: 'Pass this as an argument to another method or constructor.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the super keyword?',
      level: 'EASY',
      asked: 54,
      companies: [],
      answer: {
        summary: 'super refers to the immediate parent class and accesses its constructors, methods and fields.',
        blocks: [
          { type: 'tip', text: 'If parent and child both have a field called name, this.name is the child’s and super.name is the parent’s.' },
        ],
      },
    },
    {
      title: 'What is a package in Java?',
      level: 'EASY',
      asked: 40,
      companies: [],
      answer: {
        summary: 'A package groups related classes and interfaces to organize code and avoid naming conflicts.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Organizes code', 'Avoids class-name clashes', 'Works with access modifiers (default and protected are package-based)'] },
        ],
      },
    },
    {
      title: 'What are access modifiers?',
      level: 'EASY',
      asked: 60,
      companies: [],
      answer: {
        summary: 'They control where a class member can be accessed from.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'private', text: 'Same class only.' },
              { title: 'default', text: 'Same package.' },
              { title: 'protected', text: 'Same package plus subclasses.' },
              { title: 'public', text: 'Accessible everywhere.' },
            ],
          },
        ],
      },
    },
    {
      title: 'Can we override a static method?',
      level: 'EASY',
      asked: 50,
      companies: [],
      answer: {
        summary: 'No. Static methods belong to the class, so they are hidden, not overridden.',
        blocks: [
          { type: 'tip', text: 'Say: method hiding, not overriding. Overriding is runtime polymorphism and needs instances.' },
        ],
      },
    },
    {
      title: 'Can constructors be inherited or overridden?',
      level: 'EASY',
      asked: 48,
      companies: [],
      answer: {
        summary: 'No to both, but constructors can be overloaded.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Not inherited and cannot be overridden', 'Overloading: multiple constructors in one class with different parameter lists', 'All share the class name and have no return type'] },
        ],
      },
    },
    {
      title: 'What is the diamond problem?',
      level: 'MEDIUM',
      asked: 52,
      companies: [],
      answer: {
        summary: 'An ambiguity when a class inherits from two parents that share the same grandparent.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Four classes form a diamond: Base → Parent 1 and Parent 2 → Child', 'The Child cannot tell which parent’s version of an inherited member to use'] },
          { type: 'tip', text: 'Java avoids this for classes by not allowing multiple class inheritance; interfaces are the supported route.' },
        ],
      },
    },
    {
      title: 'What is a String in Java?',
      level: 'EASY',
      asked: 70,
      companies: [],
      answer: {
        summary: 'A String is an object representing a sequence of characters, and it is immutable.',
        blocks: [
          { type: 'tip', text: 'String s = "Hello"; s.concat(" World"); still prints Hello. The original never changes; concat returns a new String.' },
        ],
      },
    },
    {
      title: 'Why are Strings immutable?',
      level: 'EASY',
      asked: 62,
      companies: [],
      answer: {
        summary: 'Immutability improves security, thread-safety and hashing.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Security', text: 'Values like file paths or credentials cannot be altered after creation.' },
              { title: 'Thread-safe', text: 'Many threads can read the same String without corrupting it.' },
              { title: 'Predictable hashing', text: 'Hash stays stable, which makes Strings safe HashMap keys.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between String, StringBuilder and StringBuffer?',
      level: 'EASY',
      asked: 74,
      companies: [],
      answer: {
        summary: 'String is immutable; StringBuilder and StringBuffer are mutable, and only StringBuffer is synchronized.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'String', text: 'Immutable. Poor performance for repeated changes.' },
              { title: 'StringBuilder', text: 'Mutable, not thread-safe. Fastest for repeated changes.' },
              { title: 'StringBuffer', text: 'Mutable and thread-safe (synchronized methods). Slower than StringBuilder.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between new String() and String literals?',
      level: 'MEDIUM',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Literals live in the String Constant Pool and are reused; new String() always creates a fresh heap object.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'String literal', items: ['Stored in the String Constant Pool', 'Reuses an existing object if text is in the pool', 'Faster, saves memory', 'Two identical literals are == true'] },
            right: { title: 'new String()', items: ['Stored in heap, outside the pool', 'Always creates a new object', 'Slower, more memory', '== with a literal is false'] },
          },
          { type: 'tip', text: 'String a = "Java"; String b = new String("Java"); a == b is false, a.equals(b) is true.' },
        ],
      },
    },
    {
      title: 'How do you reverse a String in Java?',
      level: 'MEDIUM',
      asked: 58,
      companies: [],
      answer: {
        summary: 'Use StringBuilder.reverse(). String has no reverse() because it is immutable.',
        blocks: [
          { type: 'tip', text: 'new StringBuilder(s).reverse().toString() turns "hello" into "olleh".' },
        ],
      },
    },
    {
      title: 'How do you check whether a String is a palindrome?',
      level: 'EASY',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Compare characters from both ends moving inwards; any mismatch means it is not a palindrome.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Set pointers', text: 'left = 0, right = s.length() - 1' },
              { title: 'Compare', text: 'While left < right, check s.charAt(left) != s.charAt(right)' },
              { title: 'Decide', text: 'On a mismatch set palindrome = false and break; otherwise left++ and right--' },
            ],
          },
          { type: 'tip', text: 'Runs in O(n) time with O(1) extra space.' },
        ],
      },
    },
    {
      title: 'What is the difference between equals() and equalsIgnoreCase()?',
      level: 'EASY',
      asked: 45,
      companies: [],
      answer: {
        summary: 'equals() is case-sensitive; equalsIgnoreCase() ignores uppercase and lowercase.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'equals()', items: ['Case-sensitive', '"Hello".equals("hello") is false'] },
            right: { title: 'equalsIgnoreCase()', items: ['Ignores capitalization', '"Hello".equalsIgnoreCase("hello") is true', 'Extra spaces still count: "Hello " is not equal'] },
          },
        ],
      },
    },
    {
      title: 'What is the difference between substring() and subSequence()?',
      level: 'MEDIUM',
      asked: 35,
      companies: [],
      answer: {
        summary: 'Both extract part of a string. substring() returns a String; subSequence() returns a CharSequence.',
        blocks: [
          { type: 'tip', text: 'A CharSequence has no toUpperCase(), so convert with toString() first.' },
        ],
      },
    },
    {
      title: 'What is String tokenization?',
      level: 'MEDIUM',
      asked: 35,
      companies: [],
      answer: {
        summary: 'Breaking a string into smaller pieces called tokens using a delimiter.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['A delimiter is one or more characters marking where one piece ends and the next begins', 'Example: "2026-11-21".split("-") gives ["2026", "11", "21"]'] },
        ],
      },
    },
    {
      title: 'What is the Java Collections Framework?',
      level: 'EASY',
      asked: 72,
      companies: [],
      answer: {
        summary: 'A set of interfaces and classes in java.util for storing, organizing and manipulating objects.',
        blocks: [
          { type: 'points', title: 'Main interfaces', items: ['List', 'Set', 'Queue', 'Deque', 'Map'] },
        ],
      },
    },
    {
      title: 'What is the difference between List, Set and Map?',
      level: 'EASY',
      asked: 74,
      companies: [],
      answer: {
        summary: 'List allows duplicates with index access, Set holds unique elements, Map stores key-value pairs.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'List', text: 'Allows duplicates. Order depends on implementation. Index-based access.' },
              { title: 'Set', text: 'No duplicate elements. Order depends on implementation. No index access.' },
              { title: 'Map', text: 'Key-value pairs with unique keys. Key-based access.' },
            ],
          },
        ],
      },
    },
    {
      title: 'ArrayList vs LinkedList: what is the difference?',
      level: 'EASY',
      asked: 74,
      companies: [],
      answer: {
        summary: 'ArrayList is a resizable array with fast index access; LinkedList is a doubly linked list with cheap middle insertion.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'ArrayList', items: ['Resizable array in contiguous memory', 'Fast random access, O(1) by index', 'Middle insertion can require shifting'] },
            right: { title: 'LinkedList', items: ['Doubly linked nodes joined by pointers', 'Slow random access, O(n) by index', 'Middle insertion is efficient'] },
          },
        ],
      },
    },
    {
      title: 'HashSet vs TreeSet: what is the difference?',
      level: 'EASY',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Both hold unique elements; HashSet gives no order, TreeSet keeps them sorted.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'HashSet', items: ['Unique elements', 'No guaranteed iteration order'] },
            right: { title: 'TreeSet', items: ['Unique elements', 'Stored in sorted order'] },
          },
        ],
      },
    },
    {
      title: 'HashMap vs Hashtable: what is the difference?',
      level: 'EASY',
      asked: 68,
      companies: [],
      answer: {
        summary: 'HashMap is fast and unsynchronized; Hashtable is a slower, legacy, thread-safe class.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'HashMap', items: ['Modern, non-synchronized', 'Allows one null key and multiple null values', 'Generally faster'] },
            right: { title: 'Hashtable', items: ['Legacy class from Java 1.0', 'No null keys or values', 'Synchronized; locks the whole map per call', 'Generally slower'] },
          },
        ],
      },
    },
    {
      title: 'How does HashMap work internally?',
      level: 'MEDIUM',
      asked: 80,
      companies: [],
      answer: {
        summary: 'It hashes the key to pick a bucket, stores the entry there, and chains entries on collisions.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Hash the key', text: 'Calculate the key’s hash code' },
              { title: 'Find the bucket', text: 'Use the hash to identify a bucket' },
              { title: 'Store the entry', text: 'Put the entry in that bucket' },
              { title: 'Handle collisions', text: 'Multiple entries can share a bucket' },
            ],
          },
          { type: 'tip', text: 'In modern Java, heavily collided buckets can be converted into balanced trees under suitable conditions.' },
        ],
      },
    },
    {
      title: 'What is a hash collision?',
      level: 'EASY',
      asked: 50,
      companies: [],
      answer: {
        summary: 'A collision happens when two different keys map to the same bucket index.',
        blocks: [
          { type: 'tip', text: 'Both entries are kept in the same bucket and told apart using equals().' },
        ],
      },
    },
    {
      title: 'What is the difference between HashMap and TreeMap?',
      level: 'MEDIUM',
      asked: 58,
      companies: [],
      answer: {
        summary: 'HashMap is unordered with average O(1) operations; TreeMap sorts keys with O(log n) operations.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'HashMap', items: ['No guaranteed order', 'Average O(1) operations'] },
            right: { title: 'TreeMap', items: ['Keys in sorted order', 'O(log n) operations'] },
          },
        ],
      },
    },
    {
      title: 'What is the difference between Collection and Collections?',
      level: 'EASY',
      asked: 45,
      companies: [],
      answer: {
        summary: 'Collection is an interface; Collections is a utility class.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Collection', items: ['An interface', 'Root of List, Set and Queue'] },
            right: { title: 'Collections', items: ['A utility class', 'Static methods like sort(), reverse(), shuffle()'] },
          },
        ],
      },
    },
    {
      title: 'What is an Iterator? Comparable vs Comparator?',
      level: 'EASY',
      asked: 50,
      companies: [],
      answer: {
        summary: 'An Iterator traverses a collection. Comparable gives natural ordering; Comparator gives custom ordering.',
        blocks: [
          { type: 'points', title: 'Iterator', items: ['Use hasNext() and next() to walk through elements'] },
          {
            type: 'compare',
            left: { title: 'Comparable', items: ['Natural ordering of objects', 'compareTo() inside the class'] },
            right: { title: 'Comparator', items: ['Custom ordering', 'compare() defined separately'] },
          },
        ],
      },
    },
    {
      title: 'What is a Queue?',
      level: 'EASY',
      asked: 40,
      companies: [],
      answer: {
        summary: 'A linear data structure and interface in java.util that follows First-In, First-Out.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Items are added at the back (tail) and removed from the front (head)', 'Common implementations: LinkedList and PriorityQueue'] },
        ],
      },
    },
    {
      title: 'What is PriorityQueue?',
      level: 'EASY',
      asked: 40,
      companies: [],
      answer: {
        summary: 'A queue that processes elements by priority, not arrival order. By default the smallest element is at the head.',
        blocks: [
          { type: 'tip', text: 'Analogy: a hospital emergency room treats patients by severity, not by who arrived first.' },
        ],
      },
    },
    {
      title: 'What is an exception?',
      level: 'EASY',
      asked: 60,
      companies: [],
      answer: {
        summary: 'An event that disrupts normal execution. Java wraps the error details in an exception object instead of crashing.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['The object holds the error name, description and program state', 'It can be caught and handled'] },
        ],
      },
    },
    {
      title: 'What is the difference between Error and Exception? Checked vs unchecked?',
      level: 'EASY',
      asked: 64,
      companies: [],
      answer: {
        summary: 'Errors are severe system-level failures you cannot recover from; exceptions are application-level problems you can handle.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Checked exceptions', items: ['Checked at compile time', 'Must be caught or declared', 'IOException, SQLException'] },
            right: { title: 'Unchecked exceptions', items: ['Not checked at compile time', 'Catching or declaring is optional', 'NullPointerException, ArithmeticException'] },
          },
        ],
      },
    },
    {
      title: 'What is the difference between throw and throws?',
      level: 'EASY',
      asked: 66,
      companies: [],
      answer: {
        summary: 'throw actually raises an exception; throws only declares that a method might.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'throw', items: ['Explicitly throws an exception', 'Halts execution and transfers control to a catch block', 'One exception at a time'] },
            right: { title: 'throws', items: ['Declares that a method might produce an exception', 'Executes nothing', 'Several exceptions, comma separated'] },
          },
        ],
      },
    },
    {
      title: 'What is try-catch-finally?',
      level: 'EASY',
      asked: 66,
      companies: [],
      answer: {
        summary: 'Three blocks that together handle runtime exceptions so the program does not crash.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'try', text: 'The risky code. On an error, execution jumps to catch.' },
              { title: 'catch', text: 'Runs only if that exception occurs. Log, show a message or recover.' },
              { title: 'finally', text: 'Always runs, exception or not. Use it to close files and connections.' },
            ],
          },
        ],
      },
    },
    {
      title: 'Can we have multiple catch blocks?',
      level: 'EASY',
      asked: 45,
      companies: [],
      answer: {
        summary: 'Yes. Handle different exception types separately, with specific ones before broader ones.',
        blocks: [
          { type: 'tip', text: 'If a broad catch (like Exception) comes first, the specific ones after it become unreachable and will not compile.' },
        ],
      },
    },
    {
      title: 'What is a custom exception?',
      level: 'EASY',
      asked: 50,
      companies: [],
      answer: {
        summary: 'A user-defined exception class that represents a specific error in your domain.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Extend Exception (checked) or RuntimeException (unchecked)',
              'Pass the message up with super(message)',
              'A name like InsufficientFundsException says what went wrong at a glance',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between final, finally and finalize?',
      level: 'EASY',
      asked: 68,
      companies: [],
      answer: {
        summary: 'A keyword, a block and a method that only sound alike.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'final', text: 'Restricts reassignment, overriding or inheritance.' },
              { title: 'finally', text: 'Exception-handling cleanup block.' },
              { title: 'finalize()', text: 'Deprecated finalization mechanism; not reliable for resource cleanup.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is a thread?',
      level: 'EASY',
      asked: 66,
      companies: [],
      answer: {
        summary: 'A lightweight unit of execution inside a process that shares the process’s memory.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Lets an application do multiple tasks concurrently',
              'Every Java app starts with the main thread, which runs main()',
              'Lightweight, shared memory, independent execution',
              'States: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED',
            ],
          },
        ],
      },
    },
    {
      title: 'How can you create a thread in Java?',
      level: 'MEDIUM',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Implement Runnable (best practice) or pass a lambda to Thread, then call start().',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Runnable interface', text: 'Separates task logic from the thread runner and leaves your class free to extend another class.' },
              { title: 'Lambda expression', text: 'new Thread(() -> { ... }) for a short inline task.' },
            ],
          },
          { type: 'tip', text: 'Always call start(), not run(). run() just executes on the current thread.' },
        ],
      },
    },
    {
      title: 'What is the difference between start() and run()?',
      level: 'EASY',
      asked: 62,
      companies: [],
      answer: {
        summary: 'start() creates a new thread; run() is an ordinary method call on the current thread.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'start()', items: ['Creates a new thread', 'Runs code concurrently'] },
            right: { title: 'run()', items: ['Executes synchronously on the current thread', 'Behaves like a normal method call'] },
          },
        ],
      },
    },
    {
      title: 'What is synchronization?',
      level: 'EASY',
      asked: 66,
      companies: [],
      answer: {
        summary: 'A mechanism that lets only one thread run a critical section at a time, preventing race conditions.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Controls access to shared resources', 'Prevents race conditions and data corruption', 'Example: a synchronized increment() on a counter'] },
        ],
      },
    },
    {
      title: 'What is a deadlock?',
      level: 'EASY',
      asked: 68,
      companies: [],
      answer: {
        summary: 'Two or more threads wait forever for resources held by each other.',
        blocks: [
          {
            type: 'steps',
            title: 'How it happens',
            items: [
              { title: 'Thread 1', text: 'Acquires Lock A, then tries for Lock B' },
              { title: 'Thread 2', text: 'Acquires Lock B, then tries for Lock A' },
              { title: 'Stuck', text: 'Neither can proceed, so both freeze permanently' },
            ],
          },
        ],
      },
    },
    {
      title: 'What are the 4 conditions for deadlock?',
      level: 'MEDIUM',
      asked: 55,
      companies: [],
      answer: {
        summary: 'A deadlock needs all four conditions at the same time.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Mutual exclusion', text: 'Only one thread can hold a resource at a time.' },
              { title: 'Hold and wait', text: 'A thread holds one lock while waiting for another.' },
              { title: 'No preemption', text: 'A lock cannot be forcibly taken; it must be released voluntarily.' },
              { title: 'Circular wait', text: 'A closed chain of threads, each waiting on the next one’s resource.' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do you prevent deadlocks?',
      level: 'MEDIUM',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Break one of the four conditions, most often circular wait.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Enforce consistent lock ordering: always lock A before B in every thread',
              'Use tryLock(timeout, unit) so a thread backs off and releases its locks',
              'Avoid acquiring a new lock while already holding one',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between a process and a thread?',
      level: 'EASY',
      asked: 70,
      companies: [],
      answer: {
        summary: 'A process is an independent program with its own memory; a thread is a lightweight unit inside a process that shares memory.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Process', items: ['Independent program in execution', 'Own isolated memory space', 'Heavyweight', 'High fault isolation: one crash does not affect others'] },
            right: { title: 'Thread', items: ['Unit of execution within a process', 'Shares the process’s memory', 'Lightweight', 'Low isolation: a crash or corruption can take down the whole process'] },
          },
        ],
      },
    },
    {
      title: 'What is the volatile keyword?',
      level: 'EASY',
      asked: 50,
      companies: [],
      answer: {
        summary: 'A field modifier that guarantees one thread’s changes to a variable are immediately visible to all other threads.',
        blocks: [
          { type: 'tip', text: 'volatile gives visibility, not atomicity. count++ on a volatile field is still not thread-safe.' },
        ],
      },
    },
    {
      title: 'What is the difference between sleep() and wait()?',
      level: 'MEDIUM',
      asked: 58,
      companies: [],
      answer: {
        summary: 'sleep() pauses for a fixed time and keeps its locks; wait() releases the object’s lock and pauses until notified.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Thread.sleep()', items: ['Pauses for a fixed time', 'Does not release any locks'] },
            right: { title: 'Object.wait()', items: ['Releases the object’s lock', 'Pauses until another thread notifies it'] },
          },
        ],
      },
    },
    {
      title: 'What are the thread lifecycle states?',
      level: 'MEDIUM',
      asked: 58,
      companies: [],
      answer: {
        summary: 'A Java thread moves through six states managed by the JVM.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'NEW', text: 'Thread object created, start() not yet called.' },
              { title: 'RUNNABLE', text: 'Running on the CPU or ready, waiting for the scheduler.' },
              { title: 'BLOCKED', text: 'Waiting to enter a synchronized block held by another thread.' },
              { title: 'WAITING', text: 'Paused indefinitely until another thread signals it.' },
              { title: 'TIMED_WAITING', text: 'Paused for a set time, or until notified or interrupted early.' },
              { title: 'TERMINATED', text: 'Finished run() or died on an uncaught exception. Cannot be restarted.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What are the major features introduced in Java 8?',
      level: 'MEDIUM',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Java 8 added functional-style programming and a new date/time API.',
        blocks: [
          {
            type: 'points',
            title: 'Key features',
            items: ['Lambda expressions', 'Functional interfaces', 'Stream API', 'Default methods in interfaces', 'Static interface methods', 'Optional class', 'Method references', 'New Date and Time API'],
          },
        ],
      },
    },
    {
      title: 'What is a lambda expression?',
      level: 'EASY',
      asked: 60,
      companies: [],
      answer: {
        summary: 'A concise way to implement a functional interface.',
        blocks: [
          { type: 'tip', text: 'Example: (a, b) -> a + b. Parameters on the left, body on the right.' },
        ],
      },
    },
    {
      title: 'What is a functional interface?',
      level: 'EASY',
      asked: 58,
      companies: [],
      answer: {
        summary: 'An interface with exactly one abstract method. It may also have default and static methods.',
        blocks: [
          { type: 'tip', text: 'Mark it with @FunctionalInterface so the compiler enforces the single-abstract-method rule.' },
        ],
      },
    },
    {
      title: 'What is the Stream API?',
      level: 'EASY',
      asked: 62,
      companies: [],
      answer: {
        summary: 'It processes collections of data in a functional style.',
        blocks: [
          { type: 'tip', text: 'Example: nums.stream().filter(n -> n % 2 == 0).forEach(System.out::println) prints 2 and 4.' },
        ],
      },
    },
    {
      title: 'What is the difference between map() and filter()?',
      level: 'EASY',
      asked: 55,
      companies: [],
      answer: {
        summary: 'map() transforms each element; filter() keeps only elements that match a condition.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'map()', items: ['Transforms elements', 'Output has the same number of elements'] },
            right: { title: 'filter()', items: ['Selects elements by a condition', 'Output can have fewer elements'] },
          },
        ],
      },
    },
    {
      title: 'What is a method reference?',
      level: 'EASY',
      asked: 40,
      companies: [],
      answer: {
        summary: 'A shorter way to refer to an existing method using ::',
        blocks: [
          { type: 'tip', text: 'nums.forEach(System.out::println) replaces nums.forEach(n -> System.out.println(n)).' },
        ],
      },
    },
    {
      title: 'What is a default method in an interface?',
      level: 'EASY',
      asked: 40,
      companies: [],
      answer: {
        summary: 'A method with an implementation inside an interface, declared with the default keyword.',
        blocks: [
          { type: 'tip', text: 'It lets you add methods to an interface without breaking classes that already implement it.' },
        ],
      },
    },
    {
      title: 'What is the difference between Stack and Heap memory?',
      level: 'MEDIUM',
      asked: 66,
      companies: [],
      answer: {
        summary: 'Stack holds method frames and local variables per thread; heap holds objects and is shared and garbage-collected.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Stack', items: ['Method frames and local variables/references', 'Each thread has its own stack', 'Managed automatically as methods enter and return', 'Generally faster allocation'] },
            right: { title: 'Heap', items: ['Objects and arrays', 'Shared across threads', 'Managed by garbage collection', 'Used for dynamic object allocation'] },
          },
        ],
      },
    },
    {
      title: 'What is Garbage Collection?',
      level: 'EASY',
      asked: 66,
      companies: [],
      answer: {
        summary: 'Automatic reclaiming of heap memory used by objects that are no longer reachable.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Runs automatically in the JVM', 'Frees objects nothing can reach any more', 'Developers do not free memory manually'] },
        ],
      },
    },
    {
      title: 'What is OutOfMemoryError?',
      level: 'EASY',
      asked: 45,
      companies: [],
      answer: {
        summary: 'Thrown when the JVM cannot allocate more memory for an object because not enough is available.',
        blocks: [
          { type: 'tip', text: 'Typical causes: memory leaks, holding too many objects, or a heap size set too low.' },
        ],
      },
    },
    {
      title: 'What is StackOverflowError?',
      level: 'EASY',
      asked: 45,
      companies: [],
      answer: {
        summary: 'Thrown when a thread’s stack is exhausted, commonly from excessive or infinite recursion.',
        blocks: [
          { type: 'tip', text: 'Fix it by adding a correct base case to the recursion or converting it to a loop.' },
        ],
      },
    },
  ],
};