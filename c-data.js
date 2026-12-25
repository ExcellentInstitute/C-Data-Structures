// c-data.js
// Excellent Institute - C Programming & Data Structures Syllabus (Detailed Edition)

const cBookData = [
    {
        id: "chapter1",
        title: "Chapter 1: Introduction to C Language",
        topics: [
            {
                heading: "The Mother of All Languages",
                text: "C was created in 1972 by a man named Dennis Ritchie. It is often called the 'Mother of all languages' because almost every modern language (like C++, Java, and Python) copied its style. Even the Windows operating system and Android are mostly written in C!",
                codeSnippet: "If you learn C, learning any other language becomes very easy.",
                imgSrc: "images/c-01-intro.jpg"
            },
            {
                heading: "The Compiler (Your Translator)",
                text: "Computers only understand 'Machine Code'—a massive list of 0s and 1s. You cannot write in 0s and 1s! So, you write C code (which uses English words), and a special software called a 'Compiler' reads it, checks it for grammar mistakes, and translates it perfectly into Machine Code for the computer to run.",
                codeSnippet: "Human writes C Code -> Compiler translates it -> Computer runs 010011",
                imgSrc: "images/c-02-compiler.jpg"
            },
            {
                heading: "Syntax (The Grammar of Code)",
                text: "In English, a sentence must end with a full stop (.). In C, almost every command must end with a semicolon (;). This is called 'Syntax'. If you forget a semicolon, the Compiler gets confused and gives you a 'Syntax Error', refusing to run the program.",
                codeSnippet: "printf(\"I remember my semicolon!\");",
                imgSrc: "images/c-03-syntax.jpg"
            },
            {
                heading: "Breaking Down 'Hello World'",
                text: "Every C program starts with a main door called 'int main()'. Whatever you put inside its curly brackets {} is what runs. We also write '#include <stdio.h>' at the very top. Think of this as borrowing a dictionary from the library so the computer knows what words like 'printf' mean.",
                codeSnippet: "#include <stdio.h>\nint main() {\n  printf(\"Hello, World!\");\n  return 0;\n}",
                imgSrc: "images/c-04-hello.jpg"
            }
        ]
    },
    {
        id: "chapter2",
        title: "Chapter 2: Variables, Data Types, and Operators",
        topics: [
            {
                heading: "Variables (Storage Boxes)",
                text: "A 'Variable' is a labeled box in the computer's memory where you save data. But there are rules for the labels: a variable name cannot have spaces (use 'student_age', not 'student age'), it cannot start with a number, and it is case-sensitive ('Age' and 'age' are two different boxes).",
                codeSnippet: "int student_age = 15; // Creates a box named student_age and puts 15 inside.",
                imgSrc: "images/c-05-variables.jpg"
            },
            {
                heading: "Data Types (Different Sized Boxes)",
                text: "You must tell the computer what type of data you are storing so it knows how big of a box to build. 'int' is for whole numbers (like 10). 'float' is for decimals (like 99.5). 'char' is for a single letter wrapped in single quotes (like 'A').",
                codeSnippet: "int age = 15;\nfloat weight = 50.5;\nchar grade = 'A';",
                imgSrc: "images/c-06-datatypes.jpg"
            },
            {
                heading: "Format Specifiers (Printing the Boxes)",
                text: "When you want to print what is inside a box to the screen, you use a secret code called a Format Specifier. Use '%d' to print an int, '%f' to print a float, and '%c' to print a char. The computer sees the secret code and replaces it with the variable's value.",
                codeSnippet: "printf(\"I am %d years old, and my grade is %c\", age, grade);",
                imgSrc: "images/c-07-format.jpg"
            },
            {
                heading: "Math and Logic Operators",
                text: "Operators do the math. You know +, -, *, and / (divide). But C has a special one: the Modulo '%'. It gives you the REMAINDER of a division (10 % 3 = 1). We also have Logic Operators: '&&' means AND (both must be true), and '||' means OR (only one needs to be true).",
                codeSnippet: "if (age > 10 && grade == 'A') { ... } // Checks two things at once",
                imgSrc: "images/c-08-operators.jpg"
            }
        ]
    },
    {
        id: "chapter3",
        title: "Chapter 3: Conditional Statements and Loops",
        topics: [
            {
                heading: "If, Else If, Else (Making Choices)",
                text: "The computer can make decisions based on rules. 'If' is the first check. 'Else If' is a backup check. 'Else' is the final action if everything else fails. It's like saying: IF I have ₹100, buy Pizza. ELSE IF I have ₹50, buy a Burger. ELSE, just drink water.",
                codeSnippet: "if (marks >= 80) { printf(\"A\"); }\nelse if (marks >= 60) { printf(\"B\"); }\nelse { printf(\"Fail\"); }",
                imgSrc: "images/c-09-ifelse.jpg"
            },
            {
                heading: "Switch Case (The Restaurant Menu)",
                text: "If you have 10 different options, writing 10 'Else If' lines gets very messy. A 'Switch' statement acts like a restaurant menu. You give it a choice (like Day 1, Day 2), and it jumps directly to that specific 'Case'. You must put a 'break;' at the end of a case so it stops there.",
                codeSnippet: "switch(day) {\n  case 1: printf(\"Monday\"); break;\n  case 2: printf(\"Tuesday\"); break;\n}",
                imgSrc: "images/c-10-switch.jpg"
            },
            {
                heading: "For Loops (The Counting Machine)",
                text: "A Loop repeats code. A 'For' loop is best when you know exactly how many times you want to repeat. It has 3 parts: Start counting (int i=1), Stop condition (i<=10), and Step size (i++ means add 1 each time).",
                codeSnippet: "for (int i = 1; i <= 5; i++) {\n  printf(\"Hello %d\", i);\n} // Prints Hello 5 times",
                imgSrc: "images/c-11-forloop.jpg"
            },
            {
                heading: "While and Do-While Loops",
                text: "A 'While' loop repeats code as long as a rule is true, without a set counting number (like 'Keep playing while health > 0'). A 'Do-While' loop is unique: it runs the code ONCE first, and THEN checks the rule. It’s like tasting food before deciding if you like it.",
                codeSnippet: "int hp = 100;\nwhile (hp > 0) {\n  printf(\"Keep fighting!\");\n}",
                imgSrc: "images/c-12-while.jpg"
            }
        ]
    },
    {
        id: "chapter4",
        title: "Chapter 4: Functions and Arrays",
        topics: [
            {
                heading: "Functions (Mini Code Factories)",
                text: "A Function is a block of code you write once and reuse. Think of it like a juice machine. You give it ingredients (called Parameters), the machine processes them, and it gives you back the juice (called a Return Value). The main code just calls the machine by its name when needed.",
                codeSnippet: "int AddNumbers(int a, int b) {\n  return a + b;\n}\n// In main: int sum = AddNumbers(5, 10);",
                imgSrc: "images/c-13-functions.jpg"
            },
            {
                heading: "Arrays (A Train of Data)",
                text: "If you need to store marks for 50 students, creating 50 variables is a nightmare. An Array is one single variable shaped like a train with 50 compartments. The most important rule in C: Arrays always start counting at 0! So the first compartment is [0], and the 50th is [49].",
                codeSnippet: "int marks[5] = {90, 85, 78, 92, 88};\nprintf(\"%d\", marks[0]); // Prints 90",
                imgSrc: "images/c-14-arrays.jpg"
            },
            {
                heading: "2D Arrays (Matrices / Grids)",
                text: "A normal Array is a straight line. A 2D Array is a grid, like the seating chart in a movie theater with Rows and Columns. You need two numbers to find a seat: Row 2, Column 3. They are perfect for making board games like Tic-Tac-Toe or Chess.",
                codeSnippet: "int theater[3][4]; // Creates a grid with 3 Rows and 4 Columns",
                imgSrc: "images/c-15-2darray.jpg"
            },
            {
                heading: "Strings (Word Arrays)",
                text: "C doesn't have a built-in 'String' box for full words. Instead, C treats a word as an Array of Characters. The word 'HELLO' is actually an array of 5 letters. C secretly adds a 6th invisible character called the Null Terminator ('\\0') to know where the word stops.",
                codeSnippet: "char name[6] = \"HELLO\"; // H-E-L-L-O-\\0",
                imgSrc: "images/c-16-strings.jpg"
            }
        ]
    },
    {
        id: "chapter5",
        title: "Chapter 5: Pointers and Structures",
        topics: [
            {
                heading: "Memory Addresses (&)",
                text: "Every time you create a variable, the computer saves it in a tiny locker in its RAM. Every locker has a unique house number, like 0x7FFA. If you put an ampersand (&) in front of a variable, it tells you the exact house number where the data is living.",
                codeSnippet: "int age = 15;\nprintf(\"Age is stored at memory address: %p\", &age);",
                imgSrc: "images/c-17-address.jpg"
            },
            {
                heading: "Pointers (The Treasure Map)",
                text: "A Pointer is a special variable that does not hold a normal number. It holds a Memory Address! It acts like a treasure map pointing to where another variable lives. If you put a star (*) in front of the pointer, it 'opens the locker' and gets the actual value inside.",
                codeSnippet: "int age = 15;\nint *ptr = &age;  // ptr now holds the map to 'age'\nprintf(\"%d\", *ptr); // * opens the map and prints 15",
                imgSrc: "images/c-18-pointers.jpg"
            },
            {
                heading: "Structures (Custom Data Backpacks)",
                text: "An Array can only hold one type of thing (like 10 int numbers). But a student has a Name (chars), Roll No (int), and Percentage (float). A 'struct' lets you design a custom backpack to hold different data types together. You use a dot (.) to open the backpack and get specific items.",
                codeSnippet: "struct Student { char name[20]; int roll; };\nstruct Student s1;\ns1.roll = 45;",
                imgSrc: "images/c-19-structures.jpg"
            }
        ]
    },
    {
        id: "chapter6",
        title: "Chapter 6: Introduction to Data Structures",
        topics: [
            {
                heading: "Why Organize Data?",
                text: "Imagine looking for a specific book in a library where a million books are dumped in a pile on the floor. It would take weeks! A Data Structure is like the library shelves—a highly specific way to organize data inside the computer's memory so it can be searched, sorted, and retrieved with lightning speed.",
                codeSnippet: "Good Data Structure = Fast Software.\nBad Data Structure = Lagging Software.",
                imgSrc: "images/c-20-ds-intro.jpg"
            },
            {
                heading: "Static vs. Dynamic Memory",
                text: "An Array is 'Static'. If you build an array of 10 boxes, you cannot add an 11th box later. It is rigid. 'Dynamic' Memory uses special C functions like malloc() to ask the computer to build new boxes while the program is running, giving you flexible memory that grows and shrinks as needed.",
                codeSnippet: "malloc(size); // Asks the computer to give you flexible memory space",
                imgSrc: "images/c-21-dynamic.jpg"
            },
            {
                heading: "Time Complexity (Big O Notation)",
                text: "Programmers don't measure speed in seconds because some computers are faster than others. They measure speed in 'Steps' using Big O notation. O(1) means the task takes 1 step (instant). O(N) means if there are 100 items, it takes 100 steps to check them all.",
                codeSnippet: "O(1) is incredible speed. O(N) is normal speed.",
                imgSrc: "images/c-22-bigo.jpg"
            }
        ]
    },
    {
        id: "chapter7",
        title: "Chapter 7: Stack and Queue",
        topics: [
            {
                heading: "The Stack (LIFO Principle)",
                text: "A Stack works exactly like a stack of plates in a cafeteria. If you add a plate, it goes on TOP. If you take a plate, you take from the TOP. This is called Last In, First Out (LIFO). The 'Undo' button (Ctrl+Z) in MS Word uses a Stack to remember your last action!",
                codeSnippet: "Push = Add to top of stack.\nPop = Remove from top of stack.",
                imgSrc: "images/c-23-stack.jpg"
            },
            {
                heading: "The Queue (FIFO Principle)",
                text: "A Queue works exactly like a line of people buying movie tickets. The person who gets in line FIRST gets their ticket FIRST. The person who joins LAST goes to the BACK. This is First In, First Out (FIFO). Network printers use Queues to print documents in the order they were received.",
                codeSnippet: "Enqueue = Join the back of the line.\nDequeue = Leave the front of the line.",
                imgSrc: "images/c-24-queue.jpg"
            },
            {
                heading: "Circular Queues",
                text: "In a normal Array Queue, once people leave the front, those boxes stay empty and wasted. A Circular Queue connects the very last box back to the very first box, like a ring of musical chairs. This saves memory and is highly efficient for repeating tasks.",
                codeSnippet: "Last Box -> loops back to -> First Box",
                imgSrc: "images/c-25-circular.jpg"
            }
        ]
    },
    {
        id: "chapter8",
        title: "Chapter 8: Linked Lists and Trees",
        topics: [
            {
                heading: "Singly Linked Lists (The Paper Chain)",
                text: "In an Array, memory boxes are stuck together in a row. In a Linked List, the boxes are scattered all over the computer. To connect them, each box (called a Node) holds its Data, plus a Pointer (a map) leading to the next box. You can easily unhook a chain to insert new data in the middle!",
                codeSnippet: "[Data | Pointer] -> [Data | Pointer] -> [Data | NULL]",
                imgSrc: "images/c-26-singly.jpg"
            },
            {
                heading: "Doubly Linked Lists",
                text: "A Singly Linked List is like a one-way street; you can only read data going forward. A Doubly Linked List gives each box TWO pointers: one pointing to the next box, and one pointing to the previous box. This lets you read the data backward, which is how the 'Next Page / Previous Page' buttons work on a web browser.",
                codeSnippet: "[Prev | Data | Next] <-> [Prev | Data | Next]",
                imgSrc: "images/c-27-doubly.jpg"
            },
            {
                heading: "Trees & Hierarchies",
                text: "Sometimes data naturally branches out. Think of the files on your computer: Your C: Drive (the Root) opens into Folders (Branches), which open into Files (Leaves). A Tree data structure organizes data in these branching layers instead of a flat line.",
                codeSnippet: "Root Node -> Branch Nodes -> Leaf Nodes",
                imgSrc: "images/c-28-trees.jpg"
            },
            {
                heading: "Binary Search Trees (The Guessing Game)",
                text: "A Binary Search Tree (BST) is a smart tree where smaller numbers always go to the left branch, and bigger numbers go to the right branch. If you are searching for the number 50 among a million items, the tree ignores half the data at every step. It finds the answer almost instantly!",
                codeSnippet: "Left Child < Parent < Right Child",
                imgSrc: "images/c-29-bst.jpg"
            }
        ]
    },
    {
        id: "chapter9",
        title: "Chapter 9: Deep Mode",
        topics: [
            {
                heading: "Interactive Step-by-Step C Course (17 Modules • 50 Lessons)",
                text: "Learn C programming step by step with runnable outputs, dry-run explanations, and interactive practice exercises.",
                codeSnippet: "#include <stdio.h>\nint main() {\n  printf(\"Welcome to C Deep Mode!\");\n  return 0;\n}",
                imgSrc: "images/c-01-intro.jpg"
            }
        ]
    }
];

// c-deep-data.js
// Excellent Institute - Deep Interactive C Tutorial (Batch 1: Modules 1 to 4)

const cDeepData = [
    // =========================================================================
    // MODULE 1: C GETTING STARTED
    // =========================================================================
    {
        moduleTitle: "1. C Intro & Setup",
        lessons: [
            {
                id: "c_intro",
                title: "C Home & Introduction",
                intro: "C is a fast, general-purpose programming language created by Dennis Ritchie at Bell Labs in 1972. Even after 50+ years, it powers operating systems (Windows, Linux, Android kernels), databases, and microcontrollers.",
                analogy: "Learning C is like learning to drive a manual gear car. Once you understand how the clutch, gear, and engine actually work, driving any automatic car (Python, Java, JavaScript) becomes effortless.",
                sections: [
                    {
                        heading: "Why Learn C First?",
                        bullets: [
                            "<strong>Speed:</strong> C talks almost directly to the CPU and RAM, making it one of the fastest languages on Earth.",
                            "<strong>Strong Foundation:</strong> C++, Java, C#, and JavaScript all copied C's syntax (<code>{ }</code>, <code>;</code>, <code>if</code>, <code>for</code>).",
                            "<strong>Memory Control:</strong> C teaches you how variables actually live inside RAM—something modern languages hide."
                        ]
                    },
                    {
                        heading: "Your Very First C Program",
                        text: "Click <strong>▶ Run & Output</strong> below to see what this classic program prints and how each line works.",
                        codeTitle: "hello.c",
                        code: `#include <stdio.h>

int main() {
    printf("Hello, Excellent Institute!");
    return 0;
}`,
                        output: `Hello, Excellent Institute!`,
                        dryRun: "1. <code>#include &lt;stdio.h&gt;</code> loads the input/output library.<br>2. Execution always enters at <code>int main()</code>.<br>3. <code>printf()</code> prints text to the terminal.<br>4. <code>return 0;</code> tells the OS the program finished with zero errors."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Who created the C programming language in 1972?",
                    options: ["Guido van Rossum", "Dennis Ritchie", "James Gosling", "Bjarne Stroustrup"],
                    correctIndex: 1,
                    explanation: "Dennis Ritchie developed C at Bell Laboratories in 1972."
                }
            },
            {
                id: "c_getstarted",
                title: "How C Compiles & Runs",
                intro: "A computer's processor only understands binary (0s and 1s). To run your C code, you need a <strong>Compiler</strong> (like GCC, Clang, or your offline mobile C IDE) to translate human-readable C code into an executable machine file.",
                analogy: "You write a letter in English (<code>.c</code> source code). A translator (Compiler) converts it into binary instructions (<code>.exe</code> / machine code) that the CPU executes instantly.",
                sections: [
                    {
                        heading: "The 4-Step Compilation Pipeline",
                        table: {
                            headers: ["Step", "Tool", "What Happens"],
                            rows: [
                                ["1. Write Code", "Text Editor / IDE", "You save your code as <code>main.c</code>."],
                                ["2. Preprocessing", "Preprocessor", "Handles lines starting with <code>#</code> (like <code>#include</code>)."],
                                ["3. Compiling", "C Compiler (GCC)", "Checks syntax errors and translates C into machine code."],
                                ["4. Linking & Run", "Linker + OS", "Connects library functions like <code>printf</code> and runs the program."]
                            ]
                        },
                        tip: "Always save your C files with the <code>.c</code> extension (for example: <code>calculator.c</code>)."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What happens if your C code has a missing semicolon when you compile?",
                    options: [
                        "The computer guesses and runs anyway",
                        "The compiler stops and reports a Syntax Error",
                        "The program runs slowly",
                        "The file gets deleted"
                    ],
                    correctIndex: 1,
                    explanation: "C is strict—the compiler refuses to build the executable until all syntax errors are fixed."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 2: C SYNTAX, OUTPUT & COMMENTS
    // =========================================================================
    {
        moduleTitle: "2. C Syntax & Output",
        lessons: [
            {
                id: "c_syntax",
                title: "C Syntax & Statements",
                intro: "Syntax is the grammar of C. Every C program has a strict structure made up of a header, a <code>main()</code> function, and statements ending with semicolons.",
                sections: [
                    {
                        heading: "Anatomy of Every C Program",
                        codeTitle: "structure.c",
                        code: `#include <stdio.h>   // Line 1: Header file library

int main() {         // Line 2: Entry point function
    printf("Line 1"); // Line 3: Statement 1
    printf("Line 2"); // Line 4: Statement 2
    return 0;        // Line 5: End of main()
}`,
                        output: `Line 1Line 2`,
                        dryRun: "Notice that <code>Line 1</code> and <code>Line 2</code> printed stuck together on the same line! C never adds a new line automatically unless you tell it to."
                    },
                    {
                        heading: "3 Golden Syntax Rules",
                        bullets: [
                            "<strong>Semicolon (<code>;</code>):</strong> Every statement inside <code>main()</code> must end with a semicolon.",
                            "<strong>Case Sensitivity:</strong> <code>printf</code> is valid, but <code>Printf</code> or <code>PRINTF</code> causes an error.",
                            "<strong>Curly Braces (<code>{ }</code>):</strong> They mark the start and end of a code block."
                        ]
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Complete the missing header and semicolon to make this C program valid:",
                    template: `#include <___0___>\nint main() {\n    printf("Welcome")___1___\n    return 0;\n}`,
                    answers: ["stdio.h", ";"],
                    hint: "Standard Input Output header is stdio.h, and statements end with a semicolon (;)."
                }
            },
            {
                id: "c_output_newlines",
                title: "Print Text & New Lines",
                intro: "To move text onto a new line, use the <strong>escape sequence</strong> <code>\\n</code> inside double quotes. Escape sequences start with a backslash (<code>\\</code>) and give special formatting instructions.",
                sections: [
                    {
                        heading: "Using \\n and \\t",
                        codeTitle: "newlines.c",
                        code: `#include <stdio.h>

int main() {
    printf("Name:\\tAarav\\n");
    printf("Course:\\tDCA & C\\n\\n");
    printf("He said, \\"C is easy!\\"\\n");
    return 0;
}`,
                        output: `Name:   Aarav
Course: DCA & C

He said, "C is easy!"`,
                        dryRun: "<code>\\t</code> inserts a horizontal tab space. <code>\\n\\n</code> creates a blank line. <code>\\\"</code> lets you print double quotes without closing the string."
                    },
                    {
                        heading: "Common Escape Sequences",
                        table: {
                            headers: ["Sequence", "Meaning"],
                            rows: [
                                ["<code>\\n</code>", "Inserts a New Line"],
                                ["<code>\\t</code>", "Inserts a Horizontal Tab (aligned spacing)"],
                                ["<code>\\\\</code>", "Prints a single Backslash (<code>\\</code>)"],
                                ["<code>\\\"</code>", "Prints a Double Quote (<code>\"</code>)"]
                            ]
                        }
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Insert the escape sequence to print 'Hello' and 'India' on two separate lines:",
                    template: `printf("Hello___0___India");`,
                    answers: ["\\n"],
                    hint: "Use backslash followed by n for a newline."
                }
            },
            {
                id: "c_comments",
                title: "C Comments",
                intro: "Comments are notes for humans. The compiler completely ignores comments when building your program. They are essential for explaining complex logic or temporarily disabling lines while debugging.",
                sections: [
                    {
                        heading: "Single-Line vs Multi-Line Comments",
                        codeTitle: "comments.c",
                        code: `#include <stdio.h>

int main() {
    // This is a single-line comment
    printf("Comments are ignored by CPU!\\n");

    /* This is a multi-line comment.
       It can span as many lines
       as you need. */
    // printf("This line will NOT run");
    return 0;
}`,
                        output: `Comments are ignored by CPU!`,
                        dryRun: "Only the first <code>printf</code> executes. Both <code>//</code> lines and the <code>/* ... */</code> block are stripped out during compilation."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Make the first line a single-line comment:",
                    template: `___0___ Print student welcome message\nprintf("Hello Student!");`,
                    answers: ["//"],
                    hint: "Two forward slashes create a single-line comment."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 3: C VARIABLES
    // =========================================================================
    {
        moduleTitle: "3. C Variables",
        lessons: [
            {
                id: "c_var_create",
                title: "Create Variables & Format Specifiers",
                intro: "Variables are named containers in RAM that store data values. In C, you must declare the <strong>type</strong> of data before the variable name: <code>type variableName = value;</code>",
                analogy: "Think of RAM as a wall of lockers. Writing <code>int marks = 95;</code> rents an integer-sized locker, sticks the label 'marks' on its door, and puts 95 inside.",
                sections: [
                    {
                        heading: "Printing Variables with Format Specifiers",
                        text: "Unlike Python, you cannot just write <code>printf(marks);</code> in C. You must place a <strong>Format Specifier</strong> placeholder inside the quotes so <code>printf</code> knows how to read the memory box.",
                        table: {
                            headers: ["Data Type", "Format Specifier", "Example Value"],
                            rows: [
                                ["<code>int</code>", "<code>%d</code> or <code>%i</code>", "<code>42</code>, <code>-10</code>"],
                                ["<code>float</code>", "<code>%f</code>", "<code>19.99</code>"],
                                ["<code>double</code>", "<code>%lf</code>", "<code>3.141592</code>"],
                                ["<code>char</code>", "<code>%c</code>", "<code>'A'</code> (single quotes!)"]
                            ]
                        },
                        codeTitle: "variables.c",
                        code: `#include <stdio.h>

int main() {
    int rollNo = 101;
    float fees = 1500.50;
    char section = 'B';

    printf("Roll No: %d\\n", rollNo);
    printf("Fees: Rs. %f\\n", fees);
    printf("Section: %c\\n", section);
    return 0;
}`,
                        output: `Roll No: 101
Fees: Rs. 1500.500000
Section: B`,
                        dryRun: "Each placeholder (<code>%d</code>, <code>%f</code>, <code>%c</code>) is replaced in order by the variable listed after the comma."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Create an integer variable named score with value 88 and print it:",
                    template: `___0___ score = 88;\nprintf("Score is ___1___", score);`,
                    answers: ["int", "%d"],
                    hint: "Whole numbers use 'int' and print with '%d'."
                }
            },
            {
                id: "c_var_change_multi",
                title: "Change Values & Multiple Variables",
                intro: "Because they are called <em>variables</em>, their stored value can vary (change) at any time. Assigning a new value overwrites the old one.",
                sections: [
                    {
                        heading: "Overwriting & Copying Variables",
                        codeTitle: "change_vars.c",
                        code: `#include <stdio.h>

int main() {
    int x = 10, y = 20, z = 30; // Declare multiple of same type
    int sum = x + y + z;
    printf("Initial sum: %d\\n", sum);

    x = 50; // Overwrites 10 with 50
    sum = x + y + z;
    printf("Updated sum: %d\\n", sum);
    return 0;
}`,
                        output: `Initial sum: 60
Updated sum: 100`,
                        dryRun: "First <code>sum</code> computes 10+20+30 = 60. When <code>x</code> changes to 50, recalculating <code>sum</code> produces 100."
                    },
                    {
                        heading: "Variable Naming Rules (Identifiers)",
                        bullets: [
                            "Names can contain letters, digits, and underscores (<code>_</code>).",
                            "Names <strong>must start</strong> with a letter or underscore—never a digit (<code>1age</code> is illegal).",
                            "No spaces or special symbols like <code>@</code>, <code>#</code>, <code>-</code>.",
                            "Reserved keywords like <code>int</code>, <code>return</code>, or <code>while</code> cannot be used as names."
                        ]
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which of the following is a VALID variable name in C?",
                    options: ["int 2nd_rank;", "int student-marks;", "int total_marks_1;", "int float;"],
                    correctIndex: 2,
                    explanation: "total_marks_1 starts with a letter and only uses letters, digits, and underscores."
                }
            },
            {
                id: "c_var_reallife",
                title: "Real-Life Example: Student ID & Area",
                intro: "Let's combine multiple variables in a practical program that calculates the area of a classroom and prints a student profile.",
                sections: [
                    {
                        heading: "Classroom Area Calculator",
                        codeTitle: "area.c",
                        code: `#include <stdio.h>

int main() {
    int length = 12;
    int width = 8;
    int area = length * width;

    printf("Length: %d m\\n", length);
    printf("Width:  %d m\\n", width);
    printf("Area:   %d sq.m\\n", area);
    return 0;
}`,
                        output: `Length: 12 m
Width:  8 m
Area:   96 sq.m`,
                        dryRun: "We multiply <code>length</code> (12) by <code>width</code> (8) and save the result (96) into <code>area</code> before printing."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Store price = 250 and qty = 4, then compute total = price * qty:",
                    template: `int price = 250;\nint qty = 4;\nint total = price ___0___ qty;\nprintf("Bill: %d", ___1___);`,
                    answers: ["*", "total"],
                    hint: "Use * for multiplication, then pass the variable name 'total' to printf."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 4: C DATA TYPES, CONVERSION & CONSTANTS
    // =========================================================================
    {
        moduleTitle: "4. C Data Types & Constants",
        lessons: [
            {
                id: "c_datatypes_precision",
                title: "Data Types & Decimal Precision",
                intro: "Choosing the right data type saves RAM and prevents accuracy bugs. Notice how <code>float</code> printed <code>1500.500000</code> earlier? You can control exact decimal digits using <code>%.2f</code>.",
                sections: [
                    {
                        heading: "Float vs Double",
                        bullets: [
                            "<code>float</code> (4 bytes): Accurate to about 6–7 decimal digits.",
                            "<code>double</code> (8 bytes): Accurate to about 15 decimal digits — safer for financial and scientific math."
                        ],
                        codeTitle: "precision.c",
                        code: `#include <stdio.h>

int main() {
    float price = 499.956;
    printf("Default:    %f\\n", price);
    printf("2 decimals: %.2f\\n", price);
    printf("1 decimal:  %.1f\\n", price);
    return 0;
}`,
                        output: `Default:    499.955994
2 decimals: 499.96
1 decimal:  500.0`,
                        dryRun: "Adding <code>.2</code> between <code>%</code> and <code>f</code> rounds the display cleanly to 2 decimal places (perfect for ₹ Rupees & Paise!)."
                    },
                    {
                        heading: "Characters & ASCII Numbers",
                        text: "Every <code>char</code> is actually stored as a small integer number using the <strong>ASCII table</strong> (for example, <code>'A'</code> = 65, <code>'a'</code> = 97).",
                        codeTitle: "ascii.c",
                        code: `#include <stdio.h>

int main() {
    char letter = 'A';
    printf("Character: %c\\n", letter);
    printf("ASCII code: %d\\n", letter);
    return 0;
}`,
                        output: `Character: A
ASCII code: 65`,
                        dryRun: "Printing the same variable with <code>%c</code> displays the letter, while <code>%d</code> reveals its numeric ASCII code."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Format the float so it prints exactly 2 decimal places:",
                    template: `float gst = 18.456;\nprintf("GST: ___0___", gst);`,
                    answers: ["%.2f"],
                    hint: "Put .2 right before f inside the format specifier."
                }
            },
            {
                id: "c_sizeof",
                title: "Memory Size (sizeof Operator)",
                intro: "How much RAM does each data type actually consume? The <code>sizeof</code> operator tells you the exact size in <strong>bytes</strong> on your machine.",
                sections: [
                    {
                        heading: "Checking Memory Sizes",
                        codeTitle: "sizeof_demo.c",
                        code: `#include <stdio.h>

int main() {
    int myInt;
    float myFloat;
    double myDouble;
    char myChar;

    printf("int:    %zu bytes\\n", sizeof(myInt));
    printf("float:  %zu bytes\\n", sizeof(myFloat));
    printf("double: %zu bytes\\n", sizeof(myDouble));
    printf("char:   %zu bytes\\n", sizeof(myChar));
    return 0;
}`,
                        output: `int:    4 bytes
float:  4 bytes
double: 8 bytes
char:   1 bytes`,
                        dryRun: "<code>%zu</code> is the official format specifier for <code>sizeof</code> (which returns a <code>size_t</code> unsigned integer)."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which data type typically uses the LEAST amount of memory (1 byte)?",
                    options: ["int", "double", "char", "float"],
                    correctIndex: 2,
                    explanation: "A char always occupies exactly 1 byte (8 bits) in C."
                }
            },
            {
                id: "c_type_conversion",
                title: "Type Conversion (Implicit & Explicit)",
                intro: "In C, dividing two integers throws away the decimal part! <code>5 / 2</code> gives <code>2</code>, NOT <code>2.5</code>. To get the accurate decimal answer, you must use <strong>Explicit Type Casting</strong>.",
                sections: [
                    {
                        heading: "The Integer Division Trap & Fix",
                        codeTitle: "casting.c",
                        code: `#include <stdio.h>

int main() {
    int obtained = 425;
    int total = 500;

    // Wrong way (integer division gives 0!)
    float wrongPct = obtained / total * 100;

    // Right way (explicit cast to float)
    float rightPct = (float) obtained / total * 100;

    printf("Wrong: %.2f%%\\n", wrongPct);
    printf("Right: %.2f%%\\n", rightPct);
    return 0;
}`,
                        output: `Wrong: 0.00%
Right: 85.00%`,
                        dryRun: "Without casting, <code>425 / 500</code> truncates to <code>0</code>! Adding <code>(float)</code> converts <code>425</code> to <code>425.0</code> first, giving <code>0.85 * 100 = 85.00%</code>. Notice <code>%%</code> prints a literal <code>%</code> sign."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Cast 'a' to float so the result is 2.50 instead of 2.00:",
                    template: `int a = 5, b = 2;\nfloat ans = (___0___) a / b;\nprintf("%.2f", ans);`,
                    answers: ["float"],
                    hint: "Place the target data type inside parentheses before 'a'."
                }
            },
            {
                id: "c_constants",
                title: "C Constants (const)",
                intro: "If you want to protect a value so nobody (not even your own code later!) can accidentally modify it, add the <code>const</code> keyword before the data type.",
                sections: [
                    {
                        heading: "Locking Values with const",
                        codeTitle: "constants.c",
                        code: `#include <stdio.h>

int main() {
    const float PI = 3.14159;
    const int PASS_MARKS = 33;

    // PI = 4.0;  <-- Uncommenting this causes a Compiler Error!

    int radius = 5;
    float area = PI * radius * radius;
    printf("Circle Area: %.2f\\n", area);
    printf("Pass Marks:  %d\\n", PASS_MARKS);
    return 0;
}`,
                        output: `Circle Area: 78.54
Pass Marks:  33`,
                        dryRun: "<code>const</code> variables must be assigned a value at the exact moment you declare them. By convention, programmers write constant names in <code>UPPERCASE</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Lock the variable GST_RATE so it cannot be modified later:",
                    template: `___0___ int GST_RATE = 18;`,
                    answers: ["const"],
                    hint: "Use the 5-letter keyword that stands for constant."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 5: C OPERATORS & BOOLEANS
    // =========================================================================
    {
        moduleTitle: "5. C Operators & Booleans",
        lessons: [
            {
                id: "c_ops_arith_assign",
                title: "Arithmetic & Assignment Operators",
                intro: "Operators perform math and update values stored in variables. Beyond basic math (<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>), C gives you shortcuts like Modulo (<code>%</code>), Increment (<code>++</code>), and Compound Assignment (<code>+=</code>).",
                analogy: "Think of <code>score += 5;</code> as saying 'take whatever is already in the score box, add 5, and put the new total back inside'.",
                sections: [
                    {
                        heading: "Essential Arithmetic & Shorthand Operators",
                        table: {
                            headers: ["Operator", "Name", "Example", "Same As"],
                            rows: [
                                ["<code>%</code>", "Modulus (Remainder)", "<code>17 % 5</code> → <code>2</code>", "Remainder after division"],
                                ["<code>++</code>", "Increment (+1)", "<code>x++</code>", "<code>x = x + 1</code>"],
                                ["<code>--</code>", "Decrement (-1)", "<code>x--</code>", "<code>x = x - 1</code>"],
                                ["<code>+=</code>", "Add & Assign", "<code>x += 10</code>", "<code>x = x + 10</code>"],
                                ["<code>-=</code>", "Subtract & Assign", "<code>x -= 3</code>", "<code>x = x - 3</code>"]
                            ]
                        },
                        codeTitle: "operators_math.c",
                        code: `#include <stdio.h>

int main() {
    int a = 17, b = 5;
    printf("Sum: %d\\n", a + b);
    printf("Division: %d\\n", a / b);
    printf("Remainder: %d\\n", a % b);

    int score = 10;
    score += 5; // score becomes 15
    score++;    // score becomes 16
    printf("Final Score: %d\\n", score);
    return 0;
}`,
                        output: `Sum: 22
Division: 3
Remainder: 2
Final Score: 16`,
                        dryRun: "<code>17 / 5</code> gives whole quotient <code>3</code>, while <code>17 % 5</code> gives leftover remainder <code>2</code>. Then <code>score</code> goes 10 → 15 → 16.",
                        tip: "Modulo (<code>%</code>) is your best friend for checking Even/Odd numbers: if <code>num % 2 == 0</code>, the number is Even!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Use the modulo operator to find the remainder of 19 divided by 4, and add 1 to points:",
                    template: `int rem = 19 ___0___ 4;\nint points = 9;\npoints___1___; // makes points 10`,
                    answers: ["%", "++"],
                    hint: "Use % for remainder and ++ to increment by 1."
                }
            },
            {
                id: "c_ops_comp_logic",
                title: "Comparison & Logical Operators",
                intro: "Comparison operators compare two values and always produce either <code>1</code> (True) or <code>0</code> (False). Logical operators combine multiple comparisons together.",
                sections: [
                    {
                        heading: "Comparison vs Logical Table",
                        table: {
                            headers: ["Operator", "Meaning", "Example"],
                            rows: [
                                ["<code>==</code>", "Equal to (double equals!)", "<code>x == 10</code>"],
                                ["<code>!=</code>", "Not equal to", "<code>x != 5</code>"],
                                ["<code>&gt;=</code> / <code>&lt;=</code>", "Greater/Less than or equal", "<code>age &gt;= 18</code>"],
                                ["<code>&amp;&amp;</code>", "Logical AND (BOTH must be true)", "<code>age &gt;= 18 &amp;&amp; hasID == 1</code>"],
                                ["<code>||</code>", "Logical OR (AT LEAST ONE true)", "<code>isSunday || isHoliday</code>"],
                                ["<code>!</code>", "Logical NOT (flips true ↔ false)", "<code>!(x == 5)</code>"]
                            ]
                        },
                        codeTitle: "logic_demo.c",
                        code: `#include <stdio.h>

int main() {
    int age = 20;
    int hasID = 1;

    printf("Adult: %d\\n", age >= 18);
    printf("Is 25: %d\\n", age == 25);
    printf("Can Enter: %d\\n", age >= 18 && hasID == 1);
    printf("No ID: %d\\n", !(hasID == 1));
    return 0;
}`,
                        output: `Adult: 1
Is 25: 0
Can Enter: 1
No ID: 0`,
                        dryRun: "1. <code>20 &gt;= 18</code> is True (<code>1</code>).<br>2. <code>20 == 25</code> is False (<code>0</code>).<br>3. Both sides of <code>&amp;&amp;</code> are True, so result is <code>1</code>.<br>4. <code>!</code> flips True into False (<code>0</code>).",
                        tip: "Never confuse <code>=</code> (assign a value) with <code>==</code> (check if equal). Writing <code>if (x = 5)</code> instead of <code>if (x == 5)</code> is the #1 beginner bug in C!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What does this expression evaluate to when int x = 7;?",
                    code: `printf("%d", x > 5 && x < 10);`,
                    options: ["0", "1", "7", "Error"],
                    correctIndex: 1,
                    explanation: "Both (7 > 5) and (7 < 10) are true, so && returns 1."
                }
            },
            {
                id: "c_ops_precedence",
                title: "Operator Precedence (BODMAS in C)",
                intro: "When a single line has multiple operators like <code>10 + 5 * 2</code>, which one runs first? C follows strict <strong>Operator Precedence</strong> rules—just like BODMAS in school math.",
                sections: [
                    {
                        heading: "Priority Order (Highest to Lowest)",
                        bullets: [
                            "<strong>1. Parentheses <code>( )</code>:</strong> Always evaluated first.",
                            "<strong>2. Multiplication, Division, Modulo <code>* / %</code>:</strong> Evaluated before addition/subtraction.",
                            "<strong>3. Addition & Subtraction <code>+ -</code>:</strong> Evaluated left-to-right.",
                            "<strong>4. Comparisons <code>&lt; &gt; == !=</code></strong>, then <strong><code>&amp;&amp;</code></strong>, then <strong><code>||</code></strong>, and finally <strong>Assignment <code>=</code></strong>."
                        ],
                        codeTitle: "precedence.c",
                        code: `#include <stdio.h>

int main() {
    int res1 = 10 + 5 * 2;
    int res2 = (10 + 5) * 2;

    printf("Without brackets: %d\\n", res1);
    printf("With brackets: %d\\n", res2);
    return 0;
}`,
                        output: `Without brackets: 20
With brackets: 30`,
                        dryRun: "In <code>res1</code>, <code>5 * 2 = 10</code> runs first, then <code>10 + 10 = 20</code>. In <code>res2</code>, parentheses force <code>10 + 5 = 15</code> first, then <code>15 * 2 = 30</code>.",
                        tip: "Whenever an expression looks long, add parentheses <code>()</code> to make your intention crystal clear to both humans and the compiler."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What will be the output of: printf(\"%d\", 20 - 4 * 3 + 2);",
                    options: ["50", "10", "6", "14"],
                    correctIndex: 1,
                    explanation: "First 4 * 3 = 12. Then left-to-right: 20 - 12 = 8, and 8 + 2 = 10."
                }
            },
            {
                id: "c_booleans",
                title: "C Booleans (<stdbool.h>)",
                intro: "Older C didn't have a dedicated True/False type—it just used <code>1</code> and <code>0</code>. Modern C lets you use clean <code>bool</code>, <code>true</code>, and <code>false</code> keywords by including <code>&lt;stdbool.h&gt;</code>.",
                sections: [
                    {
                        heading: "Using bool in Real-Life Checks",
                        codeTitle: "booleans.c",
                        code: `#include <stdio.h>
#include <stdbool.h>

int main() {
    bool isPassed = true;
    bool isWeekend = false;
    int age = 19;

    printf("Passed: %d\\n", isPassed);
    printf("Weekend: %d\\n", isWeekend);
    printf("Can Vote: %d\\n", age >= 18);
    return 0;
}`,
                        output: `Passed: 1
Weekend: 0
Can Vote: 1`,
                        dryRun: "Even with <code>&lt;stdbool.h&gt;</code>, C prints booleans using <code>%d</code> because under the hood <code>true</code> is <code>1</code> and <code>false</code> is <code>0</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Include the boolean header and declare isOnline as true:",
                    template: `#include <___0___>\n___1___ isOnline = true;`,
                    answers: ["stdbool.h", "bool"],
                    hint: "The header is stdbool.h and the data type is bool."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 6: C CONDITIONS (IF...ELSE & SWITCH)
    // =========================================================================
    {
        moduleTitle: "6. C Conditions & Switch",
        lessons: [
            {
                id: "c_if_else",
                title: "if, else if, and else",
                intro: "Conditional statements let your program make decisions. C checks conditions from top to bottom and runs ONLY the first block whose condition is true.",
                analogy: "Think of a school report card: IF marks >= 90 give A+, ELSE IF marks >= 75 give A, ELSE IF marks >= 50 give B, ELSE show Fail.",
                sections: [
                    {
                        heading: "Exam Grade Calculator",
                        codeTitle: "grades.c",
                        code: `#include <stdio.h>

int main() {
    int marks = 76;

    if (marks >= 90) {
        printf("Grade: A+ (Topper!)\\n");
    } else if (marks >= 75) {
        printf("Grade: A\\n");
    } else if (marks >= 50) {
        printf("Grade: B\\n");
    } else {
        printf("Grade: Fail - Keep Practicing!\\n");
    }
    return 0;
}`,
                        output: `Grade: A`,
                        dryRun: "1. <code>76 &gt;= 90</code> is False → skipped.<br>2. <code>76 &gt;= 75</code> is True → prints <code>Grade: A</code> and skips all remaining <code>else if</code> / <code>else</code> blocks!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Complete the condition to print 'Pass' if marks is 33 or more, otherwise 'Fail':",
                    template: `___0___ (marks >= 33) {\n    printf("Pass");\n} ___1___ {\n    printf("Fail");\n}`,
                    answers: ["if", "else"],
                    hint: "Use lowercase if and else."
                }
            },
            {
                id: "c_ternary_nested",
                title: "Short-Hand If (Ternary) & Nested If",
                intro: "For simple 2-way choices, C provides a 1-line shortcut called the <strong>Ternary Operator</strong> (<code>? :</code>). For multi-step security checks, you can put one <code>if</code> inside another (<strong>Nested If</strong>).",
                sections: [
                    {
                        heading: "Ternary Operator & Nested If Example",
                        text: "Ternary syntax: <code>(condition) ? action_if_true : action_if_false;</code>",
                        codeTitle: "ternary_nested.c",
                        code: `#include <stdio.h>
#include <stdbool.h>

int main() {
    int num = 14;
    // Short-hand if...else
    (num % 2 == 0) ? printf("Even\\n") : printf("Odd\\n");

    // Nested if
    int age = 21;
    bool hasLicense = true;
    if (age >= 18) {
        if (hasLicense) {
            printf("You can drive!\\n");
        } else {
            printf("Apply for a driving license first.\\n");
        }
    }
    return 0;
}`,
                        output: `Even
You can drive!`,
                        dryRun: "First, <code>14 % 2 == 0</code> is true, so the <code>?</code> branch prints <code>Even</code>. Next, <code>age &gt;= 18</code> enters the outer block, and <code>hasLicense</code> enters the inner block to print <code>You can drive!</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Fill the two ternary operator symbols to pick the larger number:",
                    template: `int max = (a > b) ___0___ a ___1___ b;`,
                    answers: ["?", ":"],
                    hint: "A ternary expression uses ? after the condition and : between the two choices."
                }
            },
            {
                id: "c_switch",
                title: "C Switch Statement",
                intro: "When comparing one single variable against many fixed values (like a menu choice 1–5 or day numbers 1–7), <code>switch</code> is much cleaner and faster to read than a long chain of <code>else if</code> statements.",
                sections: [
                    {
                        heading: "Menu / Day Picker with switch",
                        codeTitle: "switch_day.c",
                        code: `#include <stdio.h>

int main() {
    int day = 3;

    switch (day) {
        case 1:
            printf("Monday\\n");
            break;
        case 2:
            printf("Tuesday\\n");
            break;
        case 3:
            printf("Wednesday\\n");
            break;
        default:
            printf("Other Day\\n");
    }
    return 0;
}`,
                        output: `Wednesday`,
                        dryRun: "<code>switch</code> jumps straight to <code>case 3</code>, prints <code>Wednesday</code>, and hits <code>break;</code> to exit the switch immediately.",
                        tip: "<strong>Warning (Fall-Through):</strong> If you forget <code>break;</code>, C keeps executing the next cases below it even if they don't match! Always add <code>default:</code> as a fallback."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Stop case 1 from falling through into case 2, and handle unknown inputs:",
                    template: `switch (choice) {\n    case 1:\n        printf("Deposit");\n        ___0___;\n    ___1___:\n        printf("Invalid option");\n}`,
                    answers: ["break", "default"],
                    hint: "Use break to exit a case, and default for unmatched values."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 7: C WHILE & DO-WHILE LOOPS
    // =========================================================================
    {
        moduleTitle: "7. C While & Do-While Loops",
        lessons: [
            {
                id: "c_while",
                title: "The while Loop",
                intro: "Loops execute a block of code repeatedly as long as a condition stays true. A <code>while</code> loop checks the condition <em>before</em> every single round.",
                analogy: "Think of filling a water bucket: WHILE the bucket is not full, keep pouring water. The moment it becomes full, stop.",
                sections: [
                    {
                        heading: "Rocket Countdown with while",
                        codeTitle: "while_countdown.c",
                        code: `#include <stdio.h>

int main() {
    int count = 3;

    while (count > 0) {
        printf("%d...\\n", count);
        count--; // Crucial! Updates the counter
    }
    printf("Launch!\\n");
    return 0;
}`,
                        output: `3...
2...
1...
Launch!`,
                        dryRun: "Round 1: <code>count=3</code> (&gt;0) prints 3, drops to 2.<br>Round 2: <code>count=2</code> (&gt;0) prints 2, drops to 1.<br>Round 3: <code>count=1</code> (&gt;0) prints 1, drops to 0.<br>Round 4: <code>0 &gt; 0</code> is False → loop ends and prints <code>Launch!</code>.",
                        tip: "Never forget to update the loop variable (<code>count--</code> or <code>i++</code>). Without it, the condition stays true forever and causes an <strong>Infinite Loop</strong>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Print numbers 1 to 5 using a while loop:",
                    template: `int i = 1;\n___0___ (i <= 5) {\n    printf("%d ", i);\n    ___1___;\n}`,
                    answers: ["while", "i++"],
                    hint: "Use the while keyword and increment i using i++."
                }
            },
            {
                id: "c_dowhile",
                title: "The do...while Loop",
                intro: "The <code>do...while</code> loop is a cousin of <code>while</code> with one big difference: it runs the code block <strong>at least once</strong> FIRST, and checks the condition at the bottom.",
                analogy: "Like an ATM machine asking for your PIN: it must show the PIN prompt at least ONCE before it can check whether the PIN was wrong and ask you again.",
                sections: [
                    {
                        heading: "Guaranteed First Execution",
                        codeTitle: "dowhile_demo.c",
                        code: `#include <stdio.h>

int main() {
    int x = 10;

    do {
        printf("Runs once! x = %d\\n", x);
        x++;
    } while (x < 5); // Notice the semicolon at the end!

    return 0;
}`,
                        output: `Runs once! x = 10`,
                        dryRun: "Even though <code>x &lt; 5</code> is already False (10 is not less than 5), the body runs ONCE before checking the condition and stopping.",
                        tip: "Don't miss the semicolon <code>;</code> right after <code>while (condition);</code> in a do-while loop!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "How many times does a do...while loop run if its condition is FALSE from the very start?",
                    options: ["0 times", "1 time", "Infinite times", "Compiler Error"],
                    correctIndex: 1,
                    explanation: "A do...while loop always executes its body once before checking the condition."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 8: C FOR LOOPS, NESTED LOOPS & BREAK/CONTINUE
    // =========================================================================
    {
        moduleTitle: "8. C For Loops & Control",
        lessons: [
            {
                id: "c_for",
                title: "The for Loop",
                intro: "When you know in advance exactly how many times to repeat (like printing a multiplication table from 1 to 10), the <code>for</code> loop packs start, stop, and step cleanly into one line.",
                sections: [
                    {
                        heading: "The 3 Parts of a for Loop",
                        bullets: [
                            "<strong>Expression 1 (Init):</strong> Runs once before the loop starts (e.g., <code>int i = 1</code>).",
                            "<strong>Expression 2 (Condition):</strong> Checked before every round (e.g., <code>i &lt;= 5</code>).",
                            "<strong>Expression 3 (Update):</strong> Runs after every round finishes (e.g., <code>i++</code>)."
                        ],
                        codeTitle: "table_for.c",
                        code: `#include <stdio.h>

int main() {
    int n = 5;
    for (int i = 1; i <= 5; i++) {
        printf("%d x %d = %d\\n", n, i, n * i);
    }
    return 0;
}`,
                        output: `5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25`,
                        dryRun: "<code>i</code> starts at 1, prints <code>5 x 1 = 5</code>, increments to 2, and repeats up to <code>i = 5</code>. At <code>i = 6</code>, <code>6 &lt;= 5</code> is False so the loop exits."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Write a for loop that prints 0, 2, 4, 6, 8 (stepping by 2):",
                    template: `___0___ (int i = 0; i <= 8; i ___1___ 2) {\n    printf("%d ", i);\n}`,
                    answers: ["for", "+="],
                    hint: "Use 'for' and the add-and-assign operator '+=' to jump by 2."
                }
            },
            {
                id: "c_nested_loops",
                title: "Nested Loops (Pattern Printing)",
                intro: "Putting a loop inside another loop creates a <strong>Nested Loop</strong>. For every 1 step of the outer loop (rows), the inner loop finishes ALL of its steps (columns).",
                analogy: "Think of a wall clock: for every 1 step the Hour hand moves (outer loop), the Minute hand completes a full 60-minute circle (inner loop).",
                sections: [
                    {
                        heading: "Classic Star Triangle Pattern",
                        codeTitle: "pattern.c",
                        code: `#include <stdio.h>

int main() {
    for (int row = 1; row <= 4; row++) {
        for (int col = 1; col <= row; col++) {
            printf("* ");
        }
        printf("\\n"); // Move to next line after finishing a row
    }
    return 0;
}`,
                        output: `* 
* * 
* * * 
* * * * `,
                        dryRun: "Row 1: inner loop runs 1 time (<code>*</code>).<br>Row 2: inner loop runs 2 times (<code>* *</code>).<br>Row 3: prints 3 stars. Row 4: prints 4 stars. After each row, <code>\\n</code> drops to a fresh line."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "If an outer loop runs 3 times and an inner loop runs 4 times, how many total times does the inner code execute?",
                    options: ["7 times", "12 times", "4 times", "3 times"],
                    correctIndex: 1,
                    explanation: "3 outer iterations x 4 inner iterations = 12 total executions."
                }
            },
            {
                id: "c_break_continue",
                title: "break and continue",
                intro: "Sometimes you need to take manual control inside a loop—either stop the entire loop early or skip just one unwanted item.",
                sections: [
                    {
                        heading: "Stopping vs Skipping",
                        bullets: [
                            "<code>break;</code> — Emergency exit! Destroys the loop immediately and jumps to the code after it.",
                            "<code>continue;</code> — Skips the rest of the <em>current</em> round only, and immediately starts the next round."
                        ],
                        codeTitle: "break_continue.c",
                        code: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 6; i++) {
        if (i == 3) {
            continue; // Skip 3
        }
        if (i == 5) {
            break;    // Stop completely at 5
        }
        printf("%d ", i);
    }
    return 0;
}`,
                        output: `1 2 4 `,
                        dryRun: "<code>i=1</code> prints 1. <code>i=2</code> prints 2. <code>i=3</code> hits <code>continue</code> (skips printf!). <code>i=4</code> prints 4. <code>i=5</code> hits <code>break</code> and kills the loop before 5 or 6 can ever print."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Skip printing when i is 4, and stop the loop when i reaches 8:",
                    template: `if (i == 4) ___0___;\nif (i == 8) ___1___;`,
                    answers: ["continue", "break"],
                    hint: "continue skips one iteration; break exits the loop completely."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 9: C ARRAYS
    // =========================================================================
    {
        moduleTitle: "9. C Arrays",
        lessons: [
            {
                id: "c_arrays_intro",
                title: "1D Arrays: Create, Access & Change",
                intro: "Instead of creating 50 separate variables (<code>mark1</code>, <code>mark2</code>, ...), an <strong>Array</strong> stores multiple values of the <em>same data type</em> inside one single variable in continuous RAM slots.",
                analogy: "Think of an array as a train with numbered coaches. Every coach holds one value, and in C, the very first coach is always numbered <strong>0</strong> (not 1!).",
                sections: [
                    {
                        heading: "Declaring, Reading & Updating an Array",
                        codeTitle: "arrays_basic.c",
                        code: `#include <stdio.h>

int main() {
    int marks[4] = {85, 92, 78, 90};

    printf("First mark: %d\\n", marks[0]);
    printf("Third mark: %d\\n", marks[2]);

    // Change the third element (index 2)
    marks[2] = 88;
    printf("Updated third mark: %d\\n", marks[2]);
    return 0;
}`,
                        output: `First mark: 85
Third mark: 78
Updated third mark: 88`,
                        dryRun: "Index mapping: <code>marks[0]=85</code>, <code>marks[1]=92</code>, <code>marks[2]=78</code>, <code>marks[3]=90</code>. Overwriting <code>marks[2]</code> replaces 78 with 88.",
                        tip: "For an array of size <code>N</code>, valid indexes are always <code>0</code> to <code>N - 1</code>. Accessing <code>marks[4]</code> reads garbage memory outside your array!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Print the FIRST item (10) and update the LAST item (40) to 99:",
                    template: `int nums[4] = {10, 20, 30, 40};\nprintf("%d", nums[___0___]);\nnums[___1___] = 99;`,
                    answers: ["0", "3"],
                    hint: "Array indexing starts at 0, so the 4th (last) item is at index 3."
                }
            },
            {
                id: "c_arrays_size_loops",
                title: "Array Size (sizeof) & Loops",
                intro: "Hardcoding the array length inside a <code>for</code> loop causes bugs whenever you add or remove elements. In C, you can calculate the exact number of elements automatically using <code>sizeof</code>.",
                sections: [
                    {
                        heading: "Auto-Calculating Length & Looping",
                        text: "<code>sizeof(arr)</code> returns total <strong>bytes</strong> (e.g., 5 ints × 4 bytes = 20 bytes). Dividing by the size of one element (<code>sizeof(arr[0])</code>) gives the exact item count.",
                        codeTitle: "array_loop.c",
                        code: `#include <stdio.h>

int main() {
    int prices[] = {120, 250, 80, 450, 199};
    int length = sizeof(prices) / sizeof(prices[0]);

    printf("Total items: %d\\n", length);
    for (int i = 0; i < length; i++) {
        printf("Item %d: Rs. %d\\n", i + 1, prices[i]);
    }
    return 0;
}`,
                        output: `Total items: 5
Item 1: Rs. 120
Item 2: Rs. 250
Item 3: Rs. 80
Item 4: Rs. 450
Item 5: Rs. 199`,
                        dryRun: "<code>sizeof(prices)</code> is 20 bytes and <code>sizeof(prices[0])</code> is 4 bytes, so <code>20 / 4 = 5</code>. The loop runs from <code>i = 0</code> to <code>4</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Calculate the number of elements in scores[] and loop through all of them:",
                    template: `int len = sizeof(scores) / sizeof(scores[___0___]);\nfor (int i = 0; i < ___1___; i++) {\n    printf("%d ", scores[i]);\n}`,
                    answers: ["0", "len"],
                    hint: "Divide by the size of the first element scores[0], then loop while i < len."
                }
            },
            {
                id: "c_arrays_reallife",
                title: "Real-Life Example: Average & Highest Marks",
                intro: "Let's combine arrays, loops, and type casting to compute a student's average percentage and highest subject score.",
                sections: [
                    {
                        heading: "Marks Analyser Program",
                        codeTitle: "marks_stats.c",
                        code: `#include <stdio.h>

int main() {
    int marks[] = {74, 88, 95, 69, 84};
    int n = sizeof(marks) / sizeof(marks[0]);
    int sum = 0;
    int highest = marks[0];

    for (int i = 0; i < n; i++) {
        sum += marks[i];
        if (marks[i] > highest) {
            highest = marks[i];
        }
    }

    float avg = (float) sum / n;
    printf("Average: %.2f\\n", avg);
    printf("Highest: %d\\n", highest);
    return 0;
}`,
                        output: `Average: 82.00
Highest: 95`,
                        dryRun: "<code>highest</code> starts at <code>74</code>. When <code>i=1</code> (88 &gt; 74), <code>highest</code> becomes 88. At <code>i=2</code> (95 &gt; 88), it updates to 95. Total sum is <code>410</code>, so <code>410.0 / 5 = 82.00</code>."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Why do we initialise 'highest = marks[0];' instead of 'highest = 0;'?",
                    options: [
                        "Because C does not allow 0 in variables",
                        "So the logic still works even if all numbers in the array are negative",
                        "Because marks[0] is always the biggest value",
                        "To save 4 bytes of RAM"
                    ],
                    correctIndex: 1,
                    explanation: "If an array holds temperatures like {-5, -12, -3}, starting highest at 0 would falsely report 0 as the highest value!"
                }
            },
            {
                id: "c_arrays_multi",
                title: "2D Arrays (Matrices & Grids)",
                intro: "A 2D array is an array of arrays—organized into <strong>Rows</strong> and <strong>Columns</strong> just like an Excel sheet or a classroom seating chart.",
                sections: [
                    {
                        heading: "Creating & Looping a 2x3 Matrix",
                        text: "Syntax: <code>type name[rows][columns];</code>. You always give the <strong>Row index first</strong>, then the <strong>Column index</strong>.",
                        codeTitle: "matrix2d.c",
                        code: `#include <stdio.h>

int main() {
    int grid[2][3] = {
        {10, 20, 30},  // Row 0
        {40, 50, 60}   // Row 1
    };

    printf("Row 1, Col 2 is: %d\\n\\n", grid[1][2]);

    for (int r = 0; r < 2; r++) {
        for (int c = 0; c < 3; c++) {
            printf("%d ", grid[r][c]);
        }
        printf("\\n");
    }
    return 0;
}`,
                        output: `Row 1, Col 2 is: 60

10 20 30 
40 50 60 `,
                        dryRun: "<code>grid[1][2]</code> looks at Row 1 (second row) and Column 2 (third item), which is <code>60</code>. The nested loop prints one complete row at a time."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Access the number 50 from grid[2][3] above (Row 1, Column 1):",
                    template: `printf("%d", grid[___0___][___1___]);`,
                    answers: ["1", "1"],
                    hint: "50 is in the second row (index 1) and second column (index 1)."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 10: C STRINGS
    // =========================================================================
    {
        moduleTitle: "10. C Strings",
        lessons: [
            {
                id: "c_strings_intro",
                title: "Strings & The Null Character ('\\0')",
                intro: "C does NOT have a separate <code>string</code> data type like Java or Python. Instead, a string in C is simply an <strong>array of <code>char</code></strong> ending with an invisible stop sign called the <strong>Null Terminator (<code>'\\0'</code>)</strong>.",
                analogy: "Think of <code>'\\0'</code> like the full stop at the end of a telegram. Without it, <code>printf</code> wouldn't know where your word ends and would keep printing random memory junk!",
                sections: [
                    {
                        heading: "String Literal vs Character Array",
                        codeTitle: "strings_basic.c",
                        code: `#include <stdio.h>

int main() {
    // Easy way: C automatically adds '\\0' at the end
    char city[] = "Odisha";

    // Manual way: you MUST include '\\0' yourself
    char lang[] = {'C', 'o', 'd', 'e', '\\0'};

    printf("City: %s\\n", city);
    printf("First letter: %c\\n", city[0]);
    printf("Memory size of \\"Odisha\\": %zu bytes\\n", sizeof(city));
    return 0;
}`,
                        output: `City: Odisha
First letter: O
Memory size of "Odisha": 7 bytes`,
                        dryRun: "Notice <code>\"Odisha\"</code> has 6 letters, yet <code>sizeof(city)</code> is <strong>7 bytes</strong>! That extra 7th byte is the hidden <code>'\\0'</code> terminator.",
                        tip: "Use <code>%s</code> to print an entire string, and <code>%c</code> to print a single character from it."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What will sizeof(word) return for: char word[] = \"Hello\";?",
                    options: ["5", "6", "4", "10"],
                    correctIndex: 1,
                    explanation: "5 letters ('H','e','l','l','o') + 1 hidden null terminator ('\\0') = 6 bytes."
                }
            },
            {
                id: "c_strings_loop_esc",
                title: "Looping & Modifying Strings",
                intro: "Because a string is just a <code>char</code> array, you can modify individual letters by index or loop through every character until you hit <code>'\\0'</code>.",
                sections: [
                    {
                        heading: "Editing Letters & Counting Characters",
                        codeTitle: "string_loop.c",
                        code: `#include <stdio.h>

int main() {
    char word[] = "Jello";
    word[0] = 'H'; // Single quotes for a single char!
    printf("Fixed word: %s\\n", word);

    // Loop until Null Terminator
    for (int i = 0; word[i] != '\\0'; i++) {
        printf("Index %d -> %c\\n", i, word[i]);
    }
    return 0;
}`,
                        output: `Fixed word: Hello
Index 0 -> H
Index 1 -> e
Index 2 -> l
Index 3 -> l
Index 4 -> o`,
                        dryRun: "<code>word[0] = 'H'</code> changes <code>Jello</code> to <code>Hello</code>. The loop keeps running as long as <code>word[i]</code> is not <code>'\\0'</code>, stopping cleanly right after <code>'o'</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Print the full string using %s, then print its first character at index 0:",
                    template: `char name[] = "India";\nprintf("___0___\\n", name);\nprintf("%c", name[___1___]);`,
                    answers: ["%s", "0"],
                    hint: "Use %s for strings and 0 for the first character."
                }
            },
            {
                id: "c_strings_functions",
                title: "String Functions (<string.h>)",
                intro: "In C, you cannot copy strings with <code>str2 = str1;</code> or compare them with <code>str1 == str2</code>! Instead, include <code>&lt;string.h&gt;</code> to use built-in string helper functions.",
                sections: [
                    {
                        heading: "The 4 Must-Know <string.h> Functions",
                        table: {
                            headers: ["Function", "What It Does", "Important Note"],
                            rows: [
                                ["<code>strlen(s)</code>", "Counts characters (excluding <code>'\\0'</code>)", "Unlike <code>sizeof</code>, ignores unused array slots."],
                                ["<code>strcpy(dest, src)</code>", "Copies <code>src</code> into <code>dest</code>", "Make sure <code>dest</code> is large enough!"],
                                ["<code>strcat(dest, src)</code>", "Joins <code>src</code> onto the end of <code>dest</code>", "<code>dest</code> must have extra room for both."],
                                ["<code>strcmp(s1, s2)</code>", "Compares two strings alphabetically", "Returns <strong><code>0</code></strong> if they are IDENTICAL!"]
                            ]
                        },
                        codeTitle: "string_funcs.c",
                        code: `#include <stdio.h>
#include <string.h>

int main() {
    char first[30] = "Excellent ";
    char second[] = "Institute";
    char copy[30];

    printf("Length of second: %zu\\n", strlen(second));

    strcat(first, second); // Joins second onto first
    printf("Joined: %s\\n", first);

    strcpy(copy, second);  // Copies second into copy
    printf("Copied: %s\\n", copy);

    if (strcmp(copy, "Institute") == 0) {
        printf("Exact Match!\\n");
    }
    return 0;
}`,
                        output: `Length of second: 9
Joined: Excellent Institute
Copied: Institute
Exact Match!`,
                        dryRun: "1. <code>strlen(\"Institute\")</code> returns 9.<br>2. <code>strcat</code> appends <code>Institute</code> into <code>first</code>.<br>3. <code>strcpy</code> clones <code>Institute</code> into <code>copy</code>.<br>4. <code>strcmp</code> returns <code>0</code> because both strings are equal.",
                        tip: "Remember: <code>strcmp(a, b) == 0</code> means <strong>EQUAL</strong> (zero difference between the two strings)."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Include the string library and check if password equals \"DCA\":",
                    template: `#include <___0___>\nif (___1___(password, "DCA") == 0) {\n    printf("Unlocked!");\n}`,
                    answers: ["string.h", "strcmp"],
                    hint: "The header is string.h and the compare function is strcmp."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 11: C USER INPUT
    // =========================================================================
    {
        moduleTitle: "11. C User Input",
        lessons: [
            {
                id: "c_input_scanf",
                title: "Taking Input with scanf()",
                intro: "So far our programs used fixed values. To make programs interactive—like a calculator or billing app—use <code>scanf()</code> to read data typed by the user on the keyboard.",
                analogy: "Think of the <code>&amp;</code> (address-of operator) in <code>scanf(\"%d\", &amp;age);</code> as giving the delivery boy your exact house address in RAM so he knows which locker to drop the user's number into.",
                sections: [
                    {
                        heading: "Reading Numbers & Multiple Values",
                        codeTitle: "scanf_demo.c",
                        code: `#include <stdio.h>

int main() {
    int age;
    float marks;

    printf("Enter your age and marks: ");
    scanf("%d %f", &age, &marks);

    printf("Age: %d | Marks: %.1f\\n", age, marks);
    return 0;
}`,
                        output: `Enter your age and marks: 16 92.5
Age: 16 | Marks: 92.5`,
                        dryRun: "The user types <code>16 92.5</code> and presses Enter. <code>scanf</code> places <code>16</code> at <code>&amp;age</code> and <code>92.5</code> at <code>&amp;marks</code>.",
                        tip: "<strong>Common Bug:</strong> Always put <code>&amp;</code> before <code>int</code>, <code>float</code>, <code>double</code>, and <code>char</code> variables in <code>scanf()</code>. Forgetting <code>&amp;</code> will crash your program!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Read an integer from the user and store it into the variable 'roll':",
                    template: `int roll;\nscanf("%d", ___0___);`,
                    answers: ["&roll"],
                    hint: "Don't forget the & symbol right before the variable name."
                }
            },
            {
                id: "c_input_fgets",
                title: "Reading Full Names with Spaces (fgets)",
                intro: "<code>scanf(\"%s\", name)</code> has two famous quirks: (1) you do NOT use <code>&amp;</code> with string arrays, and (2) it <strong>stops reading the moment you hit Space</strong>! If a student types <code>Aarav Sharma</code>, <code>scanf</code> only saves <code>Aarav</code>.",
                sections: [
                    {
                        heading: "Safe Full-Line Input with fgets()",
                        text: "To read a full name or address containing spaces safely without overflowing memory, always use <code>fgets(variable, sizeof(variable), stdin);</code>.",
                        codeTitle: "fgets_demo.c",
                        code: `#include <stdio.h>

int main() {
    char fullName[50];

    printf("Enter your full name: ");
    fgets(fullName, sizeof(fullName), stdin);

    printf("Welcome, %s", fullName);
    return 0;
}`,
                        output: `Enter your full name: Pradeep Kumar
Welcome, Pradeep Kumar`,
                        dryRun: "<code>fgets</code> reads up to 49 characters (saving 1 byte for <code>'\\0'</code>) from <code>stdin</code> (the keyboard), keeping spaces intact.",
                        tip: "<strong>The Leftover Enter Bug:</strong> If you use <code>scanf(\"%d\", &amp;age);</code> right before <code>fgets()</code> or <code>scanf(\"%c\", &amp;ch);</code>, the leftover Enter key (<code>'\\n'</code>) gets eaten by the next input! Fix it by putting <code>getchar();</code> after <code>scanf</code>, or adding a leading space in <code>scanf(\" %c\", &amp;ch);</code>."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which function should you use to read a full sentence or full name containing spaces in C?",
                    options: ["printf()", "fgets()", "scanf(\"%c\")", "strlen()"],
                    correctIndex: 1,
                    explanation: "fgets(buffer, sizeof(buffer), stdin) safely reads an entire line including spaces."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 12: C MEMORY & POINTERS
    // =========================================================================
    {
        moduleTitle: "12. C Memory & Pointers",
        lessons: [
            {
                id: "c_memory_address",
                title: "Memory Addresses (& Operator)",
                intro: "Every time you declare a variable in C, the computer reserves a tiny box in RAM and assigns it a unique hexadecimal address (like <code>0x7ffe5367e044</code>). You can inspect that exact address using the <strong>Reference Operator (<code>&amp;</code>)</strong>.",
                analogy: "Think of RAM as a massive hostel with millions of rooms. Your variable's <strong>value</strong> is the student inside the room, and <code>&amp;variable</code> is the room number painted on the door.",
                sections: [
                    {
                        heading: "Printing a Variable's RAM Address",
                        text: "Always use the <code>%p</code> format specifier (short for <em>pointer</em>) to print memory addresses.",
                        codeTitle: "memory_address.c",
                        code: `#include <stdio.h>

int main() {
    int age = 18;
    float fees = 2500.0;

    printf("Value of age:   %d\\n", age);
    printf("Address of age: %p\\n", (void*)&age);
    printf("Address of fees:%p\\n", (void*)&fees);
    return 0;
}`,
                        output: `Value of age:   18
Address of age: 0x7ffd4a2b8c14
Address of fees:0x7ffd4a2b8c10`,
                        dryRun: "Your actual hex address will look slightly different every time you run the program because the OS picks fresh free RAM slots each run. Notice why <code>scanf(\"%d\", &amp;age)</code> needed <code>&amp;</code>—it needed the room number to drop the typed value into!",
                        tip: "Casting to <code>(void*)&amp;age</code> inside <code>printf(\"%p\", ...)</code> keeps strict C compilers happy with zero warnings."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Print the memory address of the variable 'marks':",
                    template: `int marks = 95;\nprintf("___0___", (void*)___1___marks);`,
                    answers: ["%p", "&"],
                    hint: "Use %p to print a pointer/address and & to get the address of marks."
                }
            },
            {
                id: "c_pointers_intro",
                title: "Pointers & Dereferencing (*)",
                intro: "A <strong>Pointer</strong> is a special variable that stores the <em>memory address</em> of another variable as its value. It lets functions modify original variables directly and makes data structures like Linked Lists and Trees possible.",
                analogy: "If <code>int age = 18;</code> is a house containing the number 18, then <code>int* ptr = &amp;age;</code> is a piece of paper with that house's GPS coordinates written on it. Writing <code>*ptr</code> means: 'follow the GPS coordinates and open the door!'",
                sections: [
                    {
                        heading: "The Two Meanings of the Star (*)",
                        bullets: [
                            "<strong>In a declaration (<code>int* ptr</code>):</strong> Creates a pointer variable that can hold the address of an <code>int</code>.",
                            "<strong>In an expression (<code>*ptr</code>):</strong> <em>Dereferences</em> the pointer—fetches or edits the real value stored at that address."
                        ],
                        codeTitle: "pointers_basic.c",
                        code: `#include <stdio.h>

int main() {
    int age = 18;
    int* ptr = &age;   // ptr stores the address of age

    printf("age value:     %d\\n", age);
    printf("ptr (address): %p\\n", (void*)ptr);
    printf("*ptr (value):  %d\\n", *ptr);

    // Modify age THROUGH the pointer!
    *ptr = 21;
    printf("New age value: %d\\n", age);
    return 0;
}`,
                        output: `age value:     18
ptr (address): 0x7ffd4a2b8c14
*ptr (value):  18
New age value: 21`,
                        dryRun: "1. <code>ptr</code> saves <code>&amp;age</code>.<br>2. <code>*ptr</code> follows the address and reads <code>18</code>.<br>3. <code>*ptr = 21;</code> walks to <code>age</code>'s locker and overwrites 18 with 21—so printing <code>age</code> now shows <code>21</code>!",
                        tip: "You can write <code>int* ptr</code> or <code>int *ptr</code>—both work identically in C."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Create a pointer 'p' pointing to 'score', then print the value 50 using dereferencing:",
                    template: `int score = 50;\nint* p = ___0___score;\nprintf("%d", ___1___p);`,
                    answers: ["&", "*"],
                    hint: "Use & to grab the address and * to read the value at that address."
                }
            },
            {
                id: "c_pointers_arrays",
                title: "Pointers & Arrays (Pointer Arithmetic)",
                intro: "Here is one of C's coolest secrets: <strong>an array's name is actually a pointer to its very first element!</strong> That means <code>nums</code> and <code>&amp;nums[0]</code> point to the exact same RAM address.",
                sections: [
                    {
                        heading: "Walking Through an Array with Pointers",
                        text: "When you add <code>+ 1</code> to an <code>int*</code> pointer, C doesn't just add 1 byte—it automatically jumps forward by <strong>4 bytes</strong> (the exact size of one <code>int</code>) to land cleanly on the next element!",
                        codeTitle: "pointers_arrays.c",
                        code: `#include <stdio.h>

int main() {
    int nums[4] = {10, 20, 30, 40};
    int* ptr = nums; // Same as &nums[0]

    printf("First element (*ptr):      %d\\n", *ptr);
    printf("Second element (*(ptr+1)): %d\\n", *(ptr + 1));

    // Loop through the whole array using pointer arithmetic
    for (int i = 0; i < 4; i++) {
        printf("nums[%d] = %d\\n", i, *(ptr + i));
    }
    return 0;
}`,
                        output: `First element (*ptr):      10
Second element (*(ptr+1)): 20
nums[0] = 10
nums[1] = 20
nums[2] = 30
nums[3] = 40`,
                        dryRun: "<code>*ptr</code> reads <code>nums[0]</code> (10). <code>*(ptr + 1)</code> jumps 1 integer slot forward to read <code>nums[1]</code> (20). Inside the loop, <code>*(ptr + i)</code> behaves identically to <code>nums[i]</code>."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Given int arr[3] = {5, 15, 25}; what does *(arr + 2) evaluate to?",
                    options: ["7", "15", "25", "Memory address"],
                    correctIndex: 2,
                    explanation: "arr points to index 0 (5). Moving +2 steps forward lands on index 2, and * reads its value: 25."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 13: C FUNCTIONS
    // =========================================================================
    {
        moduleTitle: "13. C Functions",
        lessons: [
            {
                id: "c_func_create",
                title: "Create & Call Functions",
                intro: "A <strong>Function</strong> is a named, reusable block of code that only runs when you call it. Instead of repeating the same 10 lines in five different places, you put them inside one function and call it whenever needed.",
                analogy: "Think of a washing machine: you don't rewire its motor every Sunday. You just press the 'Start' button (call the function) and it runs its entire sequence automatically.",
                sections: [
                    {
                        heading: "Defining & Calling a void Function",
                        text: "Use <code>void</code> when a function simply performs an action (like printing a banner) and does not send any value back.",
                        codeTitle: "functions_basic.c",
                        code: `#include <stdio.h>

// Function definition
void printBanner() {
    printf("========================\\n");
    printf("  EXCELLENT INSTITUTE   \\n");
    printf("========================\\n");
}

int main() {
    printBanner(); // First call
    printf("Welcome to C Class!\\n\\n");
    printBanner(); // Reused again!
    return 0;
}`,
                        output: `========================
  EXCELLENT INSTITUTE   
========================
Welcome to C Class!

========================
  EXCELLENT INSTITUTE   
========================`,
                        dryRun: "Execution always starts in <code>main()</code>. Each time C hits <code>printBanner();</code>, it jumps up to run those 3 lines, then returns straight back to the next line in <code>main()</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Define a function named greet() that returns nothing, and call it inside main():",
                    template: `___0___ greet() {\n    printf("Namaste!");\n}\nint main() {\n    ___1___;\n    return 0;\n}`,
                    answers: ["void", "greet()"],
                    hint: "Functions returning nothing use 'void', and you call them with parentheses: greet()."
                }
            },
            {
                id: "c_func_params",
                title: "Parameters, Arguments & Passing Arrays",
                intro: "You can pass data <em>into</em> a function using <strong>Parameters</strong> inside its parentheses. You can pass single values, multiple variables, or even entire arrays!",
                sections: [
                    {
                        heading: "Passing Multiple Values & an Array",
                        codeTitle: "func_params.c",
                        code: `#include <stdio.h>

void greetStudent(char name[], int roll) {
    printf("Hello %s (Roll #%d)\\n", name, roll);
}

void printMarks(int arr[], int size) {
    printf("Marks: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
}

int main() {
    greetStudent("Rohan", 12);
    greetStudent("Priya", 25);

    int scores[3] = {88, 94, 79};
    printMarks(scores, 3);
    return 0;
}`,
                        output: `Hello Rohan (Roll #12)
Hello Priya (Roll #25)
Marks: 88 94 79 `,
                        dryRun: "When <code>greetStudent(\"Rohan\", 12)</code> is called, <code>\"Rohan\"</code> fills <code>name</code> and <code>12</code> fills <code>roll</code>. Notice when passing an array, we also pass its <code>size</code> (3) so the function knows where to stop looping.",
                        tip: "<strong>Terminology:</strong> The variables listed in the function definition (<code>name</code>, <code>roll</code>) are <em>Parameters</em>. The real values passed when calling it (<code>\"Rohan\"</code>, <code>12</code>) are <em>Arguments</em>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Accept two integer parameters 'a' and 'b' and print their sum:",
                    template: `void showSum(___0___ a, int b) {\n    printf("%d", a + b);\n}\n// Call it with 7 and 8:\nshowSum(7, ___1___);`,
                    answers: ["int", "8"],
                    hint: "Both parameters need their data type (int), and the second argument is 8."
                }
            },
            {
                id: "c_func_return_decl",
                title: "Return Values & Function Declarations",
                intro: "Instead of only printing inside a function, you often want a function to <strong>calculate an answer and hand it back</strong> using the <code>return</code> keyword. Replace <code>void</code> with the return type (like <code>int</code> or <code>float</code>).",
                sections: [
                    {
                        heading: "Clean Structure: Declaration Above, Definition Below",
                        text: "In C, the compiler reads top-to-bottom. If you place a function <em>below</em> <code>main()</code>, you must write a 1-line <strong>Function Declaration (Prototype)</strong> above <code>main()</code> so the compiler knows it exists.",
                        codeTitle: "func_return.c",
                        code: `#include <stdio.h>

// 1. Function Declaration (Prototype)
float calculateTotal(float price, float gstPercent);

int main() {
    float bill = calculateTotal(1000.0, 18.0);
    printf("Final Bill with GST: Rs. %.2f\\n", bill);
    return 0;
}

// 2. Function Definition
float calculateTotal(float price, float gstPercent) {
    float tax = price * (gstPercent / 100.0);
    return price + tax;
}`,
                        output: `Final Bill with GST: Rs. 1180.00`,
                        dryRun: "<code>main()</code> sends <code>1000.0</code> and <code>18.0</code> to <code>calculateTotal()</code>. It calculates <code>tax = 180.0</code>, returns <code>1180.0</code>, and <code>main()</code> stores that returned answer inside <code>bill</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Return the square of x (x * x) from this integer function:",
                    template: `___0___ square(int x) {\n    ___1___ x * x;\n}`,
                    answers: ["int", "return"],
                    hint: "Use 'int' as the return type and 'return' to send the result back."
                }
            },
            {
                id: "c_func_scope",
                title: "Variable Scope (Local vs Global)",
                intro: "<strong>Scope</strong> decides where in your program a variable can be seen and used. Not every variable is visible everywhere!",
                sections: [
                    {
                        heading: "Local Scope vs Global Scope",
                        table: {
                            headers: ["Scope Type", "Where Declared", "Who Can Access It?"],
                            rows: [
                                ["<strong>Local Variable</strong>", "Inside a function or <code>{ }</code> block", "ONLY inside that function/block. Destroyed when the function finishes."],
                                ["<strong>Global Variable</strong>", "Outside all functions (top of file)", "Every function in the entire file can read and modify it."]
                            ]
                        },
                        codeTitle: "scope_demo.c",
                        code: `#include <stdio.h>

int globalCount = 100; // Accessible everywhere

void showValues() {
    int localNum = 25; // Only exists inside showValues()
    printf("Inside function - Local: %d, Global: %d\\n", localNum, globalCount);
}

int main() {
    showValues();
    globalCount = 200;
    printf("Inside main - Updated Global: %d\\n", globalCount);
    // printf("%d", localNum); <-- ERROR! localNum doesn't exist here!
    return 0;
}`,
                        output: `Inside function - Local: 25, Global: 100
Inside main - Updated Global: 200`,
                        dryRun: "<code>localNum</code> is born when <code>showValues()</code> starts and vanishes when it ends. <code>globalCount</code> lives for the entire lifetime of the program.",
                        tip: "Prefer <strong>Local Variables</strong> over Global Variables whenever possible—globals can be accidentally changed by any function, making big programs hard to debug."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What happens if main() tries to print a local variable declared inside another function?",
                    options: [
                        "It prints 0",
                        "It prints the value normally",
                        "Compiler Error (undeclared identifier)",
                        "It creates a global variable automatically"
                    ],
                    correctIndex: 2,
                    explanation: "Local variables are strictly invisible outside the function or block where they were declared."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 14: RECURSION & MATH LIBRARY
    // =========================================================================
    {
        moduleTitle: "14. Recursion & Math Library",
        lessons: [
            {
                id: "c_recursion",
                title: "C Recursion (Self-Calling Functions)",
                intro: "<strong>Recursion</strong> is a technique where a function calls <em>itself</em> to break a big problem into smaller identical copies of the same problem.",
                analogy: "Think of standing between two facing mirrors, or opening Russian nesting dolls one by one until you reach the tiniest solid doll (the <strong>Base Case</strong>) where you stop.",
                sections: [
                    {
                        heading: "Factorial Using Recursion (5! = 5×4×3×2×1)",
                        text: "Every recursive function MUST have a <strong>Base Case</strong> (a stopping condition). Without a base case, it calls itself forever and crashes RAM (Stack Overflow)!",
                        codeTitle: "recursion_factorial.c",
                        code: `#include <stdio.h>

int factorial(int n) {
    if (n <= 1) {
        return 1; // Base Case (Stops recursion!)
    }
    return n * factorial(n - 1); // Recursive Call
}

int main() {
    int ans = factorial(5);
    printf("5! = %d\\n", ans);
    return 0;
}`,
                        output: `5! = 120`,
                        dryRun: "<code>factorial(5)</code> → <code>5 * factorial(4)</code> → <code>5 * 4 * factorial(3)</code> → <code>5 * 4 * 3 * factorial(2)</code> → <code>5 * 4 * 3 * 2 * 1</code> = <strong>120</strong>.",
                        tip: "Recursion shines in advanced Data Structures like <strong>Binary Trees</strong>, Quick Sort, and Directory Traversal!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Complete the base case (stop when k == 0) and recursive call to sum numbers from 1 to k:",
                    template: `int sumUpTo(int k) {\n    if (k <= ___0___) return 0;\n    return k + sumUpTo(k - ___1___);\n}`,
                    answers: ["0", "1"],
                    hint: "Stop when k <= 0, and shrink the problem by passing k - 1."
                }
            },
            {
                id: "c_math_funcs",
                title: "C Math Functions (<math.h>)",
                intro: "Need square roots, powers, or rounding? Don't write those formulas from scratch—include <code>&lt;math.h&gt;</code> to unlock C's built-in scientific calculator functions.",
                sections: [
                    {
                        heading: "Most Useful <math.h> Functions",
                        table: {
                            headers: ["Function", "What It Does", "Example → Result"],
                            rows: [
                                ["<code>sqrt(x)</code>", "Square root of <code>x</code>", "<code>sqrt(64)</code> → <code>8.0</code>"],
                                ["<code>pow(x, y)</code>", "<code>x</code> raised to power <code>y</code>", "<code>pow(2, 3)</code> → <code>8.0</code>"],
                                ["<code>ceil(x)</code>", "Rounds UP to nearest whole number", "<code>ceil(4.2)</code> → <code>5.0</code>"],
                                ["<code>floor(x)</code>", "Rounds DOWN to nearest whole number", "<code>floor(4.9)</code> → <code>4.0</code>"],
                                ["<code>fabs(x)</code>", "Absolute value (removes minus sign)", "<code>fabs(-7.5)</code> → <code>7.5</code>"]
                            ]
                        },
                        codeTitle: "math_demo.c",
                        code: `#include <stdio.h>
#include <math.h>

int main() {
    printf("Square root of 49: %.1f\\n", sqrt(49));
    printf("2 to the power 5:  %.1f\\n", pow(2, 5));
    printf("Ceil of 3.2:       %.1f\\n", ceil(3.2));
    printf("Floor of 3.9:      %.1f\\n", floor(3.9));
    return 0;
}`,
                        output: `Square root of 49: 7.0
2 to the power 5:  32.0
Ceil of 3.2:       4.0
Floor of 3.9:      3.0`,
                        dryRun: "All standard <code>&lt;math.h&gt;</code> functions return a <code>double</code>, so we format them with <code>%f</code> (or <code>%.1f</code>).",
                        tip: "When compiling on Linux/GCC terminal, add <code>-lm</code> at the end (e.g., <code>gcc main.c -lm</code>) to link the math library."
                    }
                ],                exercise: {
                    type: "blank",
                    prompt: "Include the math header and calculate 3 raised to the power 4 (81.0):",
                    template: `#include <___0___>\nprintf("%.1f", ___1___(3, 4));`,
                    answers: ["math.h", "pow"],
                    hint: "The header is math.h and the power function is pow()."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 15: C STRUCTURES & ENUMS
    // =========================================================================
    {
        moduleTitle: "15. C Structures & Enums",
        lessons: [
            {
                id: "c_structs_intro",
                title: "Structures (struct) Basics",
                intro: "An array can only group values of the <em>same</em> type. A <strong>Structure (<code>struct</code>)</strong> lets you bundle different data types (like a name, roll number, and percentage) together into one custom record.",
                analogy: "Think of a <code>struct</code> as a printed school admission form: one single sheet holds a student's Name (text), Roll No (whole number), and Marks (decimal) neatly together.",
                sections: [
                    {
                        heading: "Creating & Accessing Struct Members (Dot Operator)",
                        text: "Use the dot operator (<code>.</code>) to read or update fields inside a struct variable. Remember: to assign text to a <code>char[]</code> field after creation, always use <code>strcpy()</code>.",
                        codeTitle: "struct_student.c",
                        code: `#include <stdio.h>
#include <string.h>

struct Student {
    int roll;
    char name[30];
    float marks;
}; // Don't forget this semicolon!

int main() {
    struct Student s1;
    s1.roll = 101;
    strcpy(s1.name, "Ananya");
    s1.marks = 91.5;

    // Shorthand initialization in order
    struct Student s2 = {102, "Bikash", 86.0};

    printf("#%d %s - %.1f%%\\n", s1.roll, s1.name, s1.marks);
    printf("#%d %s - %.1f%%\\n", s2.roll, s2.name, s2.marks);
    return 0;
}`,
                        output: `#101 Ananya - 91.5%
#102 Bikash - 86.0%`,
                        dryRun: "<code>s1</code> fills each member individually using <code>.</code>, while <code>s2</code> fills all three members in one line matching the exact order inside <code>struct Student</code>.",
                        tip: "Always place a semicolon <code>;</code> after the closing brace <code>}</code> of a <code>struct</code> definition!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Assign 101 to the 'roll' member of s1, then print it:",
                    template: `struct Student s1;\ns1.___0___ = 101;\nprintf("%d", ___1___.roll);`,
                    answers: ["roll", "s1"],
                    hint: "Use the member name 'roll' after the dot, and pass 's1.roll' to printf."
                }
            },
            {
                id: "c_structs_pointers",
                title: "Pointers to Structs (->) & typedef",
                intro: "Typing <code>struct Student</code> repeatedly gets tedious, and passing huge structs by value wastes RAM. Modern C solves both with <code>typedef</code> (to give a shorter nickname) and the <strong>Arrow Operator (<code>-&gt;</code>)</strong> for struct pointers.",
                sections: [
                    {
                        heading: "Modifying a Struct Inside a Function",
                        text: "When you have a pointer <code>ptr</code> pointing to a struct, <code>ptr-&gt;marks</code> is a clean shortcut for <code>(*ptr).marks</code>. This exact pattern is how <strong>Linked List Nodes</strong> work in Data Structures!",
                        codeTitle: "struct_pointer.c",
                        code: `#include <stdio.h>

typedef struct {
    char name[30];
    float marks;
} Student; // Now 'Student' is a clean type name!

void addBonus(Student* ptr, float bonus) {
    ptr->marks += bonus; // Modifies the original struct in RAM
}

int main() {
    Student s1 = {"Rohan", 82.0};
    addBonus(&s1, 5.5);

    printf("%s's updated marks: %.1f\\n", s1.name, s1.marks);
    return 0;
}`,
                        output: `Rohan's updated marks: 87.5`,
                        dryRun: "We pass the RAM address <code>&amp;s1</code> to <code>addBonus()</code>. Inside the function, <code>ptr-&gt;marks += 5.5</code> edits <code>s1.marks</code> directly from 82.0 to 87.5."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Point 'ptr' to s1's address and update its marks to 95.0 using the arrow operator:",
                    template: `Student* ptr = ___0___s1;\nptr___1___marks = 95.0;`,
                    answers: ["&", "->"],
                    hint: "Use & to get s1's address, and -> to access a member through a pointer."
                }
            },
            {
                id: "c_enums",
                title: "C Enums (Named Constants)",
                intro: "An <strong>Enum</strong> (short for <em>Enumeration</em>) creates a group of named integer constants. It replaces confusing magic numbers like <code>status = 2</code> with readable names like <code>status = SHIPPED</code>.",
                sections: [
                    {
                        heading: "Auto-Numbering in Enums",
                        text: "By default, the first item is <code>0</code>, the second is <code>1</code>, and so on. If you assign a custom starting number (like <code>LOW = 1</code>), the remaining items count upward automatically.",
                        codeTitle: "enum_demo.c",
                        code: `#include <stdio.h>

enum OrderStatus {
    PENDING = 1,
    SHIPPED,    // Automatically becomes 2
    DELIVERED   // Automatically becomes 3
};

int main() {
    enum OrderStatus current = SHIPPED;

    switch (current) {
        case PENDING:
            printf("Order is being packed.\\n");
            break;
        case SHIPPED:
            printf("Order is on the way! (Code: %d)\\n", current);
            break;
        case DELIVERED:
            printf("Order delivered!\\n");
            break;
    }
    return 0;
}`,
                        output: `Order is on the way! (Code: 2)`,
                        dryRun: "Because <code>PENDING = 1</code>, C assigns <code>SHIPPED = 2</code> and <code>DELIVERED = 3</code>. Switching on <code>current</code> matches <code>case SHIPPED</code> cleanly."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Given: enum Day { MON = 1, TUE, WED }; — what integer value does WED get?",
                    options: ["0", "2", "3", "Compiler Error"],
                    correctIndex: 2,
                    explanation: "MON = 1, so TUE automatically becomes 2 and WED becomes 3."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 16: C FILE HANDLING
    // =========================================================================
    {
        moduleTitle: "16. C File Handling",
        lessons: [
            {
                id: "c_files_write",
                title: "Create, Write & Append Files",
                intro: "Variables disappear from RAM the moment your program closes. <strong>File Handling</strong> lets your C program save data permanently onto your hard drive or phone storage using a <code>FILE*</code> pointer.",
                sections: [
                    {
                        heading: "The 3 Core File Modes",
                        table: {
                            headers: ["Mode", "Meaning", "If File Exists Already"],
                            rows: [
                                ["<code>\"w\"</code>", "<strong>Write</strong> (creates file if missing)", "Erases old content and writes fresh!"],
                                ["<code>\"a\"</code>", "<strong>Append</strong> (creates file if missing)", "Keeps old content and adds to the bottom."],
                                ["<code>\"r\"</code>", "<strong>Read</strong> (opens existing file)", "Returns <code>NULL</code> if file does not exist."]
                            ]
                        },
                        codeTitle: "file_write.c",
                        code: `#include <stdio.h>

int main() {
    FILE *fptr;

    // 1. Create / overwrite file
    fptr = fopen("notes.txt", "w");
    fprintf(fptr, "Line 1: C File Handling\\n");
    fclose(fptr);

    // 2. Append a second line without erasing Line 1
    fptr = fopen("notes.txt", "a");
    fprintf(fptr, "Line 2: Saved permanently!\\n");
    fclose(fptr);

    printf("Data successfully written to notes.txt!\\n");
    return 0;
}`,
                        output: `Data successfully written to notes.txt!`,
                        dryRun: "<code>fprintf()</code> works just like <code>printf()</code>, except its first argument is the <code>FILE*</code> pointer where text is written. <code>fclose()</code> flushes buffers and releases the file.",
                        tip: "Always call <code>fclose(fptr);</code> when done! Leaving files open can corrupt saved data or lock the file."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Open 'log.txt' in APPEND mode (without erasing old data) and close the file afterward:",
                    template: `FILE *fptr = fopen("log.txt", "___0___");\nfprintf(fptr, "New entry\\n");\n___1___(fptr);`,
                    answers: ["a", "fclose"],
                    hint: "Append mode is 'a', and closing a file uses fclose()."
                }
            },
            {
                id: "c_files_read",
                title: "Reading Files Safely (fgets & NULL Check)",
                intro: "To read text back from a file line by line, open it in <code>\"r\"</code> mode, check that <code>fopen()</code> did not return <code>NULL</code>, and loop using <code>fgets()</code>.",
                sections: [
                    {
                        heading: "Reading Every Line Until End-of-File",
                        codeTitle: "file_read.c",
                        code: `#include <stdio.h>

int main() {
    FILE *fptr = fopen("notes.txt", "r");

    // Safety check: what if notes.txt doesn't exist?
    if (fptr == NULL) {
        printf("Error: Could not open file!\\n");
        return 1;
    }

    char line[100];
    while (fgets(line, sizeof(line), fptr) != NULL) {
        printf("%s", line);
    }

    fclose(fptr);
    return 0;
}`,
                        output: `Line 1: C File Handling
Line 2: Saved permanently!`,
                        dryRun: "Each round, <code>fgets()</code> reads one full line (up to 99 chars) into <code>line</code>. When no lines remain, <code>fgets()</code> returns <code>NULL</code> and the <code>while</code> loop stops cleanly."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Why should you always check 'if (fptr == NULL)' after calling fopen(\"data.txt\", \"r\")?",
                    options: [
                        "To erase the file automatically",
                        "To handle missing/unreadable files safely instead of crashing",
                        "To convert the text into binary",
                        "To increase the file size limit"
                    ],
                    correctIndex: 1,
                    explanation: "If the file doesn't exist, fopen() returns NULL. Passing NULL to fgets() causes a segmentation fault crash."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 17: C DYNAMIC MEMORY MANAGEMENT
    // =========================================================================
    {
        moduleTitle: "17. C Memory Management",
        lessons: [
            {
                id: "c_mem_malloc",
                title: "Dynamic Memory & malloc()",
                intro: "Normal arrays like <code>int arr[10];</code> have a fixed size locked at compile time (<strong>Static Memory</strong> on the Stack). What if you don't know how many students will enrol until the program runs? Use <strong>Dynamic Memory</strong> on the Heap via <code>&lt;stdlib.h&gt;</code>!",
                analogy: "Static memory is booking a fixed 4-seater auto before knowing how many friends are coming. Dynamic memory is counting your friends first, then hiring the exact vehicle size you need.",
                sections: [
                    {
                        heading: "Allocating Memory at Runtime with malloc()",
                        text: "<code>malloc(bytes)</code> asks the OS for a raw block of Heap RAM and returns a pointer to its start (or <code>NULL</code> if RAM is full).",
                        codeTitle: "malloc_demo.c",
                        code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 4;
    int *marks = malloc(n * sizeof(int));

    if (marks == NULL) {
        printf("Memory allocation failed!\\n");
        return 1;
    }

    for (int i = 0; i < n; i++) {
        marks[i] = (i + 1) * 20;
        printf("marks[%d] = %d\\n", i, marks[i]);
    }

    free(marks); // Return RAM to the OS!
    marks = NULL;
    return 0;
}`,
                        output: `marks[0] = 20
marks[1] = 40
marks[2] = 60
marks[3] = 80`,
                        dryRun: "<code>malloc(4 * sizeof(int))</code> reserves 16 bytes (4 ints). We use <code>marks[i]</code> just like a normal array, and then call <code>free(marks)</code> so no RAM is leaked."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Include the standard library header and allocate dynamic RAM for 5 integers using malloc:",
                    template: `#include <___0___>\nint *nums = ___1___(5 * sizeof(int));`,
                    answers: ["stdlib.h", "malloc"],
                    hint: "malloc() lives in stdlib.h."
                }
            },
            {
                id: "c_mem_calloc",
                title: "Zero-Initialized Memory: calloc()",
                intro: "Memory returned by <code>malloc()</code> still contains random leftover garbage bits from old programs. If you want every byte cleanly wiped to <strong><code>0</code></strong> right away, use <code>calloc()</code>.",
                sections: [
                    {
                        heading: "malloc() vs calloc()",
                        table: {
                            headers: ["Feature", "<code>malloc(totalBytes)</code>", "<code>calloc(count, sizeEach)</code>"],
                            rows: [
                                ["Arguments", "1 argument (total bytes)", "2 arguments (item count, bytes per item)"],
                                ["Initial Values", "Random garbage values", "All bytes guaranteed to be <strong><code>0</code></strong>"],
                                ["Speed", "Slightly faster (no wiping)", "Safer for counters, arrays & structs"]
                            ]
                        },
                        codeTitle: "calloc_demo.c",
                        code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *votes = calloc(3, sizeof(int));
    if (votes == NULL) return 1;

    // Immediately safe to read — all values start at 0!
    printf("Initial votes: %d, %d, %d\\n", votes[0], votes[1], votes[2]);

    votes[1] += 10;
    printf("After update:  %d, %d, %d\\n", votes[0], votes[1], votes[2]);

    free(votes);
    return 0;
}`,
                        output: `Initial votes: 0, 0, 0
After update:  0, 10, 0`,
                        dryRun: "<code>calloc(3, sizeof(int))</code> allocates space for 3 integers and sets all three to <code>0</code> before returning the pointer."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What is the key difference between malloc() and calloc()?",
                    options: [
                        "calloc() sets all allocated bytes to 0, while malloc() leaves uninitialized garbage values",
                        "malloc() only works for strings",
                        "calloc() frees memory automatically",
                        "malloc() takes two parameters"
                    ],
                    correctIndex: 0,
                    explanation: "calloc() stands for 'contiguous allocation' and zero-initializes every byte, whereas malloc() leaves whatever old bits were in RAM."
                }
            },
            {
                id: "c_mem_realloc_free",
                title: "Resizing (realloc) & Freeing (free)",
                intro: "Dynamic memory's superpower is that it can <strong>grow or shrink while your program is running</strong> using <code>realloc()</code>. And whenever you finish using Heap memory, you must always release it with <code>free()</code>.",
                sections: [
                    {
                        heading: "Growing an Array Safely & Avoiding Memory Leaks",
                        codeTitle: "realloc_free.c",
                        code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *arr = malloc(2 * sizeof(int));
    if (arr == NULL) return 1;
    arr[0] = 10;
    arr[1] = 20;

    // Need space for 4 ints now! Use a temp pointer for safety.
    int *temp = realloc(arr, 4 * sizeof(int));
    if (temp == NULL) {
        free(arr); // Keep original data safe if resize fails
        return 1;
    }
    arr = temp;

    arr[2] = 30;
    arr[3] = 40;

    for (int i = 0; i < 4; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");

    free(arr);  // 1. Release RAM back to OS
    arr = NULL; // 2. Prevent 'Dangling Pointer' bugs!
    return 0;
}`,
                        output: `10 20 30 40 `,
                        dryRun: "<code>realloc()</code> expands our 2-int block to 4 ints while preserving <code>10</code> and <code>20</code>. Finally, <code>free(arr)</code> prevents a <strong>Memory Leak</strong>, and setting <code>arr = NULL</code> prevents accidental use of freed memory.",
                        tip: "<strong>Golden Rule of C Memory:</strong> Every <code>malloc</code> or <code>calloc</code> must have a matching <code>free()</code>—never call <code>free()</code> twice on the same pointer!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Resize 'ptr' to hold 10 integers, then release the memory properly:",
                    template: `ptr = ___0___(ptr, 10 * sizeof(int));\n___1___(ptr);`,
                    answers: ["realloc", "free"],
                    hint: "Use realloc() to resize dynamic memory and free() to release it."
                }
            }
        ]
    }
];
