function hl(code) {
  code = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  code = code.replace(/(#.#.*)$/gm, '<span class="cm">$1</span>');
  const tokens = [];

  code = code.replace(
    /("""[\s\S]*?"""|'''[\s\S]*?'''|"[^"\n]*"|'[^'\n]*'|#.*)$/gm,
    (match) => {
      const id = tokens.length;
      tokens.push(
        `<span class="${match.startsWith("#") ? "cm" : "st"}">${match}</span>`,
      );
      return `___TOKEN_${id}___`;
    },
  );

  code = code.replace(
    /\b(def|class|import|from|as|if|elif|else|for|while|in|return|try|except|finally|with|pass|break|continue|and|or|not|is|None|True|False|self|lambda|yield|raise)\b/g,
    '<span class="kw">$1</span>',
  );
  code = code.replace(/\b(\d+\.?\d*)\b/g, '<span class="nm">$1</span>');
  code = code.replace(
    /\b([a-zA-Z_][a-zA-Z0-9_]*)(?=\()/g,
    '<span class="fn">$1</span>',
  );
  code = code.replace(
    /___TOKEN_(\d+)___/g,
    (_, index) => tokens[Number(index)],
  );

  return code;
}

const PHASES = [
  {
    id: "py",
    name: "Python Fundamentals",
    color: "var(--py)",
    topics: [
      {
        id: "setup",
        title: "Installing Python & Setup",
        concept:
          "You need the Python interpreter installed, plus an editor. VS Code (with the Python extension) is great for scripts; Jupyter Notebook is great for data/ML work because you run code in small, re-runnable cells.",
        why: "Nothing else works until your environment runs. Getting comfortable switching between a script editor and a notebook now saves confusion later when every ML tutorial assumes Jupyter.",
        example: `# check your install from a terminal 
python --version
pip --version

# install jupyter
pip install notebook
jupyter notebook`,
        exercises: [
          "Install Python 3.11+ and confirm `python --version` works in your terminal.",
          "Install VS Code and the Python extension.",
          "Install Jupyter and open a notebook, run `print('hello')` in a cell.",
        ],
        challenge:
          "Create a folder `python-course/`, open it in VS Code, and create `day1.py` that prints your name.",
        mistakes: [
          "Installing Python without checking 'Add to PATH' on Windows, so `python` isn't recognized in the terminal.",
          "Mixing python2/python3 commands — always use `python3`/`pip3` if `python` isn't mapped.",
        ],
        quiz: [
          {
            q: "What command checks your installed Python version?",
            a: "python --version (or python3 --version)",
          },
          {
            q: "What's the main difference in workflow between a .py script and a Jupyter notebook?",
            a: "A script runs top to bottom in one go; a notebook runs in independent, re-orderable cells — better for exploring data step by step.",
          },
        ],
      },
      {
        id: "variables",
        title: "Variables & Data Types",
        concept:
          "A variable is a named box that holds a value. Python figures out the data type automatically from the value you assign — this is called dynamic typing.",
        why: "Every program stores and moves data around using variables. Knowing the core types (int, float, str, bool) is the foundation for everything after this.",
        example: `name = "Clrk"
age = 25
height = 1.75
is_student = True

print(name, age, height, is_student)
print(type(age))`,
        exercises: [
          "Create a variable `city` and print it.",
          "Create `temperature` as a float and print its type.",
          "Print the result of `10 / 3` — what type is it?",
          "Create a boolean `is_raining` and print it.",
        ],
        challenge:
          'Store your name, age, and favorite language in three variables, then print: "My name is X, I am Y years old, and I love Z."',
        mistakes: [
          'Trying `"Age: " + 25` — mixing string and int with + throws a TypeError.',
          "Variable names are case-sensitive: `Age` and `age` are different variables.",
        ],
        quiz: [
          { q: "What does type(3.0) return?", 
            a: "<class 'float'>" },
          {
            q: 'Is "True" the same as True in Python?',
            a: 'No — "True" is a string, True is a boolean.',
          },
        ],
      },
      {
        id: "operators",
        title: "Operators",
        concept:
          "Operators perform actions on values: arithmetic (+ - * / // % **), comparison (== != > < >= <=), and logical (and, or, not).",
        why: "Operators are how you calculate, compare, and combine conditions — used in literally every program you'll write.",
        example: `a, b = 10, 3
print(a + b, a - b, a * b, a / b, a // b, a % b, a ** b)
print(a > b and b > 0)`,
        exercises: [
          "Print the remainder of 17 divided by 5.",
          "Compare two variables with >= and print the boolean result.",
          "Combine two conditions with `and` and `or`.",
          "Explain the difference between `/` and `//` in your own words.",
        ],
        challenge:
          "Write a script that takes two numbers and prints whether the first is divisible by the second (hint: use %).",
        mistakes: [
          "Confusing `=` (assignment) with `==` (comparison).",
          "Forgetting `//` floors the result — `7 // 2` is 3, not 3.5.",
        ],
        quiz: [
          { q: "What does `2 ** 5` evaluate to?", a: "32" },
          { q: "What's the result of `7 % 2`?", a: "1" },
        ],
      },
      {
        id: "strings",
        title: "Strings",
        concept:
          "Strings are sequences of characters. You can slice them, combine them, and use built-in methods like `.upper()`, `.lower()`, `.split()`, `.strip()`.",
        why: "Almost every real program processes text — file names, user input, API responses, log messages.",
        example: `s = "Hello, Python World"
print(s.strip().lower())
print(s.split(","))
name = "Clrk"
print(f"Hi {name}, you have {5} messages")`,
        exercises: [
          "Reverse a string using slicing (`s[::-1]`).",
          "Count how many times a letter appears using `.count()`.",
          "Split a sentence into words with `.split()`.",
          "Format a sentence using an f-string with two variables.",
        ],
        challenge:
          "Write a function that takes a sentence and returns it with every word capitalized.",
        mistakes: [
          "Forgetting strings are immutable — `s[0] = 'X'` raises an error; you must build a new string.",
          "Using string concatenation with `+` in a loop repeatedly, which is slower than `.join()` for many pieces.",
        ],
        quiz: [
          { q: "What does `'python'[1:4]` return?", a: "'yth'" },
          {
            q: "What method removes leading/trailing whitespace?",
            a: ".strip()",
          },
        ],
      },
      {
        id: "lists",
        title: "Lists",
        concept:
          "A list is an ordered, changeable collection: `[1, 2, 3]`. You can add, remove, sort, and loop over items.",
        why: "Lists are the most-used data structure in Python — datasets, results, queues of tasks all start as lists.",
        example: `nums = [4, 1, 3, 2]
nums.append(5)
nums.sort()
print(nums)
print(nums[0], nums[-1])
squares = [n*n for n in nums]
print(squares)`,
        exercises: [
          "Create a list of 5 fruits and print the third one.",
          "Remove an item with `.remove()`.",
          "Use a list comprehension to filter even numbers from a list.",
          "Reverse a list without using `.reverse()`.",
        ],
        challenge:
          "Given a list of numbers, write code that returns the largest and smallest without using `max()`/`min()`.",
        mistakes: [
          "Forgetting list indices start at 0.",
          "Modifying a list while looping over it directly, causing skipped elements.",
        ],
        quiz: [
          {
            q: "What does a list comprehension `[x*2 for x in [1,2,3]]` produce?",
            a: "[2, 4, 6]",
          },
          { q: "How do you get the last item of a list `lst`?", a: "lst[-1]" },
        ],
      },
      {
        id: "tuples",
        title: "Tuples",
        concept:
          "A tuple is like a list but immutable — once created, it can't be changed. Written with parentheses: `(1, 2, 3)`.",
        why: "Tuples are used for fixed groups of values (like coordinates) and are faster and safer when data shouldn't change.",
        example: `point = (3, 4)
x, y = point   # unpacking
print(x, y)
print(point[0])`,
        exercises: [
          "Create a tuple with 3 values and unpack them into variables.",
          "Try changing a tuple element and observe the error.",
          "Convert a list to a tuple with `tuple()`.",
        ],
        challenge:
          "Write a function that returns a tuple `(min, max)` of a list of numbers.",
        mistakes: [
          "Forgetting a single-item tuple needs a trailing comma: `(5,)` not `(5)`.",
          "Trying to `.append()` to a tuple — tuples have no such method.",
        ],
        quiz: [
          {
            q: "Can you modify a tuple after creating it?",
            a: "No, tuples are immutable.",
          },
          {
            q: "What is `(1,)` vs `(1)`?",
            a: "(1,) is a tuple with one element; (1) is just the integer 1 in parentheses.",
          },
        ],
      },
      {
        id: "sets",
        title: "Sets",
        concept:
          "A set is an unordered collection of unique values: `{1, 2, 3}`. Duplicates are automatically removed.",
        why: "Sets are perfect for membership checks and removing duplicates fast — common in data cleaning.",
        example: `a = {1, 2, 3}
b = {2, 3, 4}
print(a | b)   # union
print(a & b)   # intersection
print(a - b)   # difference
print(3 in a)`,
        exercises: [
          "Convert a list with duplicates into a set to remove them.",
          "Check if a value exists in a set with `in`.",
          "Find the intersection of two sets.",
        ],
        challenge:
          "Given two lists of email addresses, find which emails appear in both using sets.",
        mistakes: [
          "Assuming sets keep insertion order — they don't guarantee order.",
          "Trying to index a set like `s[0]` — sets aren't indexable.",
        ],
        quiz: [
          {
            q: "How do you remove duplicates from a list quickly?",
            a: "list(set(my_list))",
          },
          {
            q: "What operator gives the union of two sets?",
            a: "| (or .union())",
          },
        ],
      },
      {
        id: "dicts",
        title: "Dictionaries",
        concept:
          'A dictionary stores key-value pairs: `{"name": "Clrk", "age": 25}`. You look values up by key instead of position.',
        why: "Dictionaries are how you model real-world records (a user, a product, a config) and are everywhere in JSON/API data.",
        example: `user = {"name": "Clrk", "age": 25}
print(user["name"])
user["city"] = "Manila"
for k, v in user.items():
    print(k, "->", v)
print(user.get("job", "not set"))`,
        exercises: [
          "Create a dictionary of 3 key-value pairs and print one value.",
          "Loop over a dictionary's `.items()` and print each pair.",
          "Use `.get()` with a default value for a missing key.",
          "Update a dictionary by adding a new key.",
        ],
        challenge:
          "Build a small dictionary representing a student (name, grades list) and print their average grade.",
        mistakes: [
          'Using `user["missing_key"]` and getting a KeyError instead of `.get()`.',
          "Confusing dict keys with list indices — dicts are looked up by key, not position.",
        ],
        quiz: [
          {
            q: "What does `.get('x', 0)` do if 'x' isn't in the dict?",
            a: "Returns 0 instead of raising an error.",
          },
          {
            q: "How do you loop over both keys and values?",
            a: "for k, v in d.items():",
          },
        ],
      },
      {
        id: "conditions",
        title: "Conditions",
        concept:
          "`if / elif / else` let your program make decisions and run different code depending on a condition.",
        why: "Almost every real feature — validation, access control, branching logic — is built from conditions.",
        example: `age = 20
if age < 13:
    print("child")
elif age < 20:
    print("teen")
else:
    print("adult")`,
        exercises: [
          "Write an if/elif/else that classifies a number as negative, zero, or positive.",
          "Nest one if inside another.",
          "Combine two conditions with `and` in a single if statement.",
        ],
        challenge:
          "Write a program that takes a score (0-100) and prints a letter grade (A/B/C/D/F).",
        mistakes: [
          "Using `=` instead of `==` inside a condition.",
          "Forgetting `elif` — chaining separate `if`s when only one branch should run wastes checks and can cause bugs.",
        ],
        quiz: [
          {
            q: "What keyword handles an additional condition after the first `if`?",
            a: "elif",
          },
          {
            q: "What runs if none of the conditions are True?",
            a: "The else block (if present).",
          },
        ],
      },
      {
        id: "loops",
        title: "Loops",
        concept:
          "`for` loops iterate over a sequence; `while` loops repeat as long as a condition is True.",
        why: "Loops let you process many items without repeating code — reading rows of data, retrying an action, generating results.",
        example: `for i in range(5):
    print(i)

total = 0
i = 1
while i <= 10:
    total += i
    i += 1
print(total)`,
        exercises: [
          "Use a for loop to print numbers 1 to 10.",
          "Use a while loop to count down from 5 to 1.",
          "Use `break` to stop a loop early when a value is found.",
          "Use `continue` to skip even numbers in a loop.",
        ],
        challenge: "Write a loop that sums all multiples of 3 or 5 below 100.",
        mistakes: [
          "Forgetting to update the loop variable in a while loop, causing an infinite loop.",
          "Off-by-one errors with `range()` — range(5) gives 0-4, not 1-5.",
        ],
        quiz: [
          {
            q: "What does range(1, 5) produce?",
            a: "1, 2, 3, 4 (5 is excluded)",
          },
          {
            q: "What's the difference between break and continue?",
            a: "break exits the loop entirely; continue skips to the next iteration.",
          },
        ],
      },
      {
        id: "functions",
        title: "Functions",
        concept:
          "A function is a reusable, named block of code that takes inputs (parameters) and can return an output.",
        why: "Functions let you avoid repeating code, organize logic, and are the building block for everything from small scripts to ML pipelines.",
        example: `def add(a, b):
    return a + b

def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(add(2, 3))
print(greet("Clrk"))`,
        exercises: [
          "Write a function that returns whether a number is even.",
          "Write a function with a default parameter.",
          "Write a function that takes a list and returns its average.",
          "Write a function that calls another function.",
        ],
        challenge:
          "Write a function `is_prime(n)` that returns True/False for whether n is a prime number.",
        mistakes: [
          "Forgetting `return` — the function silently returns None.",
          "Mutable default arguments (e.g. `def f(items=[])`) — the same list gets reused across calls, a classic bug.",
        ],
        quiz: [
          {
            q: "What does a function return if there's no `return` statement?",
            a: "None",
          },
          {
            q: "What's a default parameter used for?",
            a: "Providing a fallback value when the caller doesn't supply one.",
          },
        ],
      },
      {
        id: "input",
        title: "User Input",
        concept:
          "`input()` reads text typed by the user from the console. It always returns a string, so you convert it if you need a number.",
        why: "Interactive programs (calculators, quizzes, CLIs) need to react to what a user types.",
        example: `name = input("What's your name? ")
age = int(input("How old are you? "))
print(f"{name} will turn {age + 1} next year")`,
        exercises: [
          "Ask the user for two numbers and print their sum.",
          "Ask for a name and print a greeting.",
          "Handle a case where the user enters non-numeric text (just observe the error for now).",
        ],
        challenge:
          "Build a simple tip calculator: ask for a bill amount and tip percentage, print the total.",
        mistakes: [
          "Forgetting `input()` always returns a string — `input() + 5` fails until you `int()` it.",
          "Not trimming input — stray whitespace can break comparisons.",
        ],
        quiz: [
          { q: "What type does input() always return?", a: "str" },
          {
            q: "How do you convert user input to an integer?",
            a: "int(input(...))",
          },
        ],
      },
      {
        id: "exceptions",
        title: "Exception Handling",
        concept:
          "`try / except` lets your program catch errors gracefully instead of crashing, and `finally` runs no matter what.",
        why: "Real programs deal with bad input, missing files, network failures — exception handling keeps them running or fails helpfully.",
        example: `try:
    num = int(input("Enter a number: "))
    print(10 / num)
except ValueError:
    print("That's not a number")
except ZeroDivisionError:
    print("Can't divide by zero")
finally:
    print("Done")`,
        exercises: [
          "Wrap a division in try/except to catch ZeroDivisionError.",
          "Catch a ValueError from int() conversion.",
          "Add a finally block that always prints a message.",
        ],
        challenge:
          "Write a function that safely converts a string to a float, returning None if it fails.",
        mistakes: [
          "Using a bare `except:` that catches everything, hiding real bugs.",
          "Not handling the specific exception type, so different errors get the same generic message.",
        ],
        quiz: [
          {
            q: "What block always runs whether or not an exception occurred?",
            a: "finally",
          },
          {
            q: "What exception is raised when dividing by zero?",
            a: "ZeroDivisionError",
          },
        ],
      },
      {
        id: "files",
        title: "File Handling",
        concept:
          "`open()` lets you read from and write to files. Using `with open(...) as f:` auto-closes the file safely.",
        why: "Programs constantly read configs, logs, and datasets, and write results to disk — including every CSV you'll load for ML.",
        example: `with open("notes.txt", "w") as f:
    f.write("Hello file!\\n")

with open("notes.txt", "r") as f:
    content = f.read()
    print(content)`,
        exercises: [
          "Write 3 lines to a text file.",
          "Read a file and print it line by line with a for loop.",
          'Append a new line to an existing file using mode "a".',
        ],
        challenge:
          "Write a program that reads a text file and counts how many words it contains.",
        mistakes: [
          "Forgetting to close a file when not using `with` — can lock the file or lose unsaved data.",
          'Opening in "w" mode when you meant "a" — "w" erases existing content.',
        ],
        quiz: [
          {
            q: "What does the `with` statement do for files?",
            a: "Automatically closes the file when the block ends, even if an error occurs.",
          },
          {
            q: "What mode appends to a file instead of overwriting it?",
            a: '"a"',
          },
        ],
      },
      {
        id: "modules",
        title: "Modules, Packages & pip",
        concept:
          "A module is a `.py` file you can import; a package is a folder of modules. `pip` installs third-party packages from PyPI.",
        why: "Almost nothing in ML is written from scratch — NumPy, Pandas, Scikit-Learn are all packages you'll `pip install` and `import`.",
        example: `# terminal
pip install requests

# in code
import math
from datetime import datetime

print(math.sqrt(16))
print(datetime.now())`,
        exercises: [
          "Install a package with pip (e.g. `requests`).",
          "Import the `math` module and use `math.pi`.",
          "Import only one function from a module using `from ... import ...`.",
        ],
        challenge:
          "Create your own module `helpers.py` with one function, then import and use it from another script.",
        mistakes: [
          "Installing a package globally instead of inside a virtual environment (next topic), causing version conflicts across projects.",
          "Confusing the pip package name with the import name (e.g. installing `beautifulsoup4` but importing `bs4`).",
        ],
        quiz: [
          {
            q: "What command installs a third-party package?",
            a: "pip install <package-name>",
          },
          {
            q: "What's the difference between a module and a package?",
            a: "A module is a single .py file; a package is a folder of modules (with an __init__.py).",
          },
        ],
      },
      {
        id: "venv",
        title: "Virtual Environments",
        concept:
          "A virtual environment is an isolated Python setup per project, so each project's dependencies don't clash with others.",
        why: 'Every real Python/ML project uses one — it\'s how you avoid "it works on my machine" version conflicts.',
        example: `python -m venv venv
source venv/bin/activate   # Windows: venv\\Scripts\\activate
pip install numpy pandas
pip freeze > requirements.txt`,
        exercises: [
          "Create a virtual environment for a new folder.",
          "Activate it and install one package.",
          "Generate a requirements.txt with `pip freeze`.",
        ],
        challenge:
          "Set up a fresh project folder with its own venv, install `numpy`, and confirm `import numpy` works only inside that venv.",
        mistakes: [
          "Forgetting to activate the venv before installing packages, so they install globally instead.",
          "Committing the `venv/` folder to Git instead of just `requirements.txt`.",
        ],
        quiz: [
          {
            q: "Why use a virtual environment per project?",
            a: "To isolate dependencies so different projects can use different package versions without conflicts.",
          },
          {
            q: "What file lists a project's dependencies for others to install?",
            a: "requirements.txt",
          },
        ],
      },
      {
        id: "json",
        title: "JSON",
        concept:
          "JSON is a text format for structured data that maps closely to Python dicts/lists. The `json` module converts between them.",
        why: "APIs — including the ML prediction APIs you'll build later — send and receive data as JSON.",
        example: `import json

data = {"name": "Clrk", "skills": ["Python", "SQL"]}
text = json.dumps(data)
print(text)

parsed = json.loads(text)
print(parsed["skills"][0])`,
        exercises: [
          "Convert a dictionary to a JSON string with `json.dumps()`.",
          "Parse a JSON string back into a dict with `json.loads()`.",
          "Read a `.json` file with `json.load()`.",
        ],
        challenge:
          "Save a list of 3 dictionaries (like user records) to a `.json` file, then read it back.",
        mistakes: [
          "Confusing `json.dumps`/`loads` (strings) with `json.dump`/`load` (files).",
          "Forgetting JSON keys must be strings — Python dicts allow more key types.",
        ],
        quiz: [
          {
            q: "What function converts a Python dict to a JSON string?",
            a: "json.dumps()",
          },
          {
            q: "What function reads JSON directly from a file object?",
            a: "json.load()",
          },
        ],
      },
      {
        id: "csv",
        title: "CSV",
        concept:
          "CSV (comma-separated values) is a plain-text tabular format. Python's `csv` module reads/writes it row by row.",
        why: "Most real datasets you'll feed into Pandas/ML models start life as a CSV file.",
        example: `import csv

with open("data.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["name", "age"])
    writer.writerow(["Clrk", 25])

with open("data.csv") as f:
    for row in csv.reader(f):
        print(row)`,
        exercises: [
          "Write a small CSV with 3 rows using the csv module.",
          "Read it back and print each row.",
          "Use `csv.DictReader` to read rows as dictionaries.",
        ],
        challenge:
          "Write a script that reads a CSV of student names/scores and prints the average score.",
        mistakes: [
          'Forgetting `newline=""` when writing CSVs on Windows, causing extra blank lines.',
          "Not handling the header row separately when processing data.",
        ],
        quiz: [
          { q: "What Python module handles CSV files directly?", a: "csv" },
          {
            q: "What class reads each row as a dict keyed by column header?",
            a: "csv.DictReader",
          },
        ],
      },
      {
        id: "oop",
        title: "Object-Oriented Programming",
        concept:
          "OOP models real things as objects: a `class` is a blueprint, an object is an instance of it, with attributes (data) and methods (behavior).",
        why: "Almost every ML library (Scikit-Learn models, Pandas DataFrames) is built with classes — understanding OOP means you understand *why* `.fit()` and `.predict()` work the way they do.",
        example: `class Student:
    def __init__(self, name, grade):
        self.name = name
        self.grade = grade

    def is_passing(self):
        return self.grade >= 60

s = Student("Clrk", 85)
print(s.name, s.is_passing())`,
        exercises: [
          "Create a class `Car` with attributes `brand` and `speed`.",
          "Add a method that prints a description of the car.",
          "Create two instances of the class and compare an attribute.",
        ],
        challenge:
          "Build a `BankAccount` class with `deposit()` and `withdraw()` methods that update a balance.",
        mistakes: [
          "Forgetting `self` as the first parameter of instance methods.",
          "Confusing the class (blueprint) with an instance (an actual object built from it).",
        ],
        quiz: [
          {
            q: "What special method runs when you create a new object?",
            a: "__init__",
          },
          {
            q: "What does `self` refer to inside a method?",
            a: "The specific instance the method is being called on.",
          },
        ],
      },
      {
        id: "git",
        title: "Git & GitHub",
        concept:
          "Git tracks changes to your code over time; GitHub hosts your repositories online so you can back them up and share them.",
        why: "Every real project — including your ML portfolio — needs version control, and GitHub is where you'll showcase projects to employers.",
        example: `git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/you/repo.git
git push -u origin main`,
        exercises: [
          "Initialize a git repo in a project folder.",
          "Make a commit with a clear message.",
          "Create a GitHub repo and push your local commits to it.",
          "Write a short README.md describing the project.",
        ],
        challenge:
          "Push one of your earlier mini-projects (calculator, to-do list) to a public GitHub repo with a README.",
        mistakes: [
          "Committing secrets (API keys, passwords) directly into the repo.",
          'Vague commit messages like "fix" or "update" instead of describing what changed.',
        ],
        quiz: [
          {
            q: "What command stages all changed files for commit?",
            a: "git add .",
          },
          {
            q: "What's the difference between a commit and a push?",
            a: "A commit saves a snapshot locally; a push uploads your commits to the remote (e.g. GitHub).",
          },
        ],
      },
      {
        id: "projects1",
        title: "Mini Projects: Fundamentals",
        isProject: true,
        concept:
          "Consolidate everything from this phase by building 8 small, complete programs.",
        why: "Small finished projects are how loose syntax knowledge turns into real programming ability — and they're portfolio pieces.",
        example: `# Suggested build order (easiest to hardest):
# 1. Calculator            5. Quiz application
# 2. Number guessing game  6. Expense tracker
# 3. Student grade calc    7. Contact book
# 4. To-do list            8. Simple login system`,
        exercises: [
          "Build the Calculator: take two numbers + an operator, print the result.",
          "Build the Number Guessing Game: random number 1-100, user guesses, program says higher/lower.",
          "Build the Student Grade Calculator: input several scores, compute average and letter grade.",
        ],
        challenge:
          "Build the Simple Login System: store usernames/passwords in a dict, let a user attempt to log in, limit to 3 tries.",
        mistakes: [
          "Trying to build all 8 at once instead of one at a time — finish and test each before moving on.",
          "Skipping input validation, so the program crashes on unexpected input.",
        ],
        quiz: [
          {
            q: "Which of these projects most directly uses dictionaries?",
            a: "Contact book and login system — both map a key (name/username) to data.",
          },
          {
            q: "Which project is the best one to practice loops + conditions together?",
            a: "The number guessing game (loop until correct, condition for higher/lower).",
          },
        ],
      },
    ],
  },
  {
    id: "ds",
    name: "Data Science Toolkit",
    color: "var(--ds)",
    topics: [
      {
        id: "numpy",
        title: "NumPy: Arrays & Operations",
        concept:
          "NumPy's core object is the `ndarray` — a fast, fixed-type array. Operations apply to the whole array at once (vectorization) instead of looping manually.",
        why: "NumPy is the numerical foundation almost every ML/data library (Pandas, Scikit-Learn, TensorFlow) is built on top of.",
        example: `import numpy as np

a = np.array([1, 2, 3, 4])
b = a * 2
print(b)
print(a.shape, a.reshape(2,2))
m = np.array([[1,2],[3,4]])
print(m.sum(), m.mean(), m.T)`,
        exercises: [
          "Create a NumPy array and multiply every element by 3.",
          "Reshape a 1D array of 6 numbers into a 2x3 matrix.",
          "Compute the mean and standard deviation of an array.",
          "Slice a 2D array to get one row and one column.",
        ],
        challenge:
          "Given a 2D array representing exam scores (rows=students, cols=subjects), compute each student's average.",
        mistakes: [
          "Looping over NumPy arrays with plain Python `for` loops instead of vectorized operations — much slower.",
          "Confusing `.shape` (a tuple describing dimensions) with `.size` (total element count).",
        ],
        quiz: [
          {
            q: "What does .reshape(2,3) require about the original array?",
            a: "It must have exactly 6 elements (2*3) to reshape into that shape.",
          },
          {
            q: "Why is NumPy faster than plain Python lists for math?",
            a: "It stores data in fixed-type contiguous memory and runs operations in compiled C code (vectorization).",
          },
        ],
      },
      {
        id: "pandas",
        title: "Pandas: Series & DataFrames",
        concept:
          "A `Series` is a labeled 1D array; a `DataFrame` is a labeled 2D table (like a spreadsheet) — Pandas' main structure for real datasets.",
        why: "Virtually every ML tutorial starts with `pd.read_csv()` — this is how you load, inspect, and manipulate real-world data.",
        example: `import pandas as pd

df = pd.read_csv("data.csv")
print(df.head())
print(df["age"].mean())
adults = df[df["age"] >= 18]
print(adults.sort_values("age"))`,
        exercises: [
          "Load a CSV into a DataFrame and print the first 5 rows.",
          "Select one column and compute its mean.",
          "Filter rows where a column meets a condition.",
          "Sort a DataFrame by a column.",
        ],
        challenge:
          "Load a dataset of your choice and print: shape, column names, and summary statistics with `.describe()`.",
        mistakes: [
          "Modifying a filtered DataFrame and getting a SettingWithCopyWarning — use `.copy()` when you intend to edit a filtered subset.",
          "Confusing `.loc[]` (label-based) with `.iloc[]` (position-based) indexing.",
        ],
        quiz: [
          {
            q: "What method shows summary statistics for numeric columns?",
            a: ".describe()",
          },
          {
            q: "What's the difference between .loc and .iloc?",
            a: ".loc selects by label/index name, .iloc selects by integer position.",
          },
        ],
      },
      {
        id: "pandas-clean",
        title: "Cleaning Data with Pandas",
        concept:
          "Real data has missing values, duplicates, and inconsistent formatting. Pandas gives you tools like `.isnull()`, `.dropna()`, `.fillna()`, `.drop_duplicates()`.",
        why: "Models learn from whatever data you give them — dirty data means unreliable predictions. Cleaning is often 60-80% of real ML work.",
        example: `print(df.isnull().sum())
df = df.dropna(subset=["age"])
df["income"] = df["income"].fillna(df["income"].median())
df = df.drop_duplicates()`,
        exercises: [
          "Count missing values per column with `.isnull().sum()`.",
          "Fill missing values in a numeric column with the median.",
          "Drop duplicate rows.",
          "Rename a column with `.rename()`.",
        ],
        challenge:
          "Take a messy dataset (some nulls, some duplicates) and produce a clean version, documenting each step you took.",
        mistakes: [
          "Dropping rows/columns with missing data without checking how much data you'd lose.",
          "Filling missing values with the mean when the data is skewed — median is often safer.",
        ],
        quiz: [
          {
            q: "What method removes rows with any missing values?",
            a: ".dropna()",
          },
          {
            q: "Why prefer median over mean for filling missing values in skewed data?",
            a: "The mean is pulled by outliers/skew; the median is more robust to extreme values.",
          },
        ],
      },
      {
        id: "pandas-group",
        title: "Grouping & Merging Data",
        concept:
          "`.groupby()` splits data into groups and applies an aggregate (sum, mean, count); `.merge()`/`.concat()` combine multiple DataFrames like SQL joins.",
        why: 'Real analyses ask questions like "average sales per region" or "join customers with their orders" — groupby and merge are how you answer them.',
        example: `by_city = df.groupby("city")["income"].mean()
print(by_city)

merged = pd.merge(customers, orders, on="customer_id", how="left")`,
        exercises: [
          "Group a DataFrame by one column and compute the mean of another.",
          "Merge two DataFrames on a shared key column.",
          'Try `how="left"` vs `how="inner"` in a merge and note the difference in row counts.',
        ],
        challenge:
          "Given a customers table and an orders table, compute total spend per customer using groupby after merging.",
        mistakes: [
          "Merging on mismatched key types (e.g. int vs string ID) — silently produces no matches.",
          "Not specifying `how=` in a merge and getting the default (inner), which drops unmatched rows silently.",
        ],
        quiz: [
          {
            q: "What does groupby('city')['income'].mean() compute?",
            a: "The average income for each distinct city.",
          },
          {
            q: "Which merge type keeps all rows from the left table even without a match?",
            a: "how='left'",
          },
        ],
      },
      {
        id: "viz",
        title: "Matplotlib & Seaborn Visualization",
        concept:
          "Matplotlib is the base plotting library; Seaborn builds on it with nicer defaults and statistical plot types (histograms, boxplots, heatmaps).",
        why: "Before you model data, you need to *see* it — visualization reveals trends, outliers, and relationships that summary numbers hide.",
        example: `import matplotlib.pyplot as plt
import seaborn as sns

plt.plot(df["date"], df["sales"])
plt.title("Sales over time")
plt.show()

sns.histplot(df["age"])
sns.scatterplot(x="income", y="spend", data=df)
sns.heatmap(df.corr(), annot=True)`,
        exercises: [
          "Plot a line chart of one numeric column over time.",
          "Plot a histogram of a numeric column's distribution.",
          "Plot a scatter plot between two numeric columns.",
          "Plot a correlation heatmap of a DataFrame.",
        ],
        challenge:
          "Given a dataset, produce 3 different charts that each answer a different question about the data (trend, distribution, relationship).",
        mistakes: [
          "Not labeling axes/titles, making charts unreadable to anyone else.",
          "Using a scatter plot for categorical data where a bar chart would show the pattern more clearly.",
        ],
        quiz: [
          {
            q: "What kind of plot is best for showing the distribution of one numeric variable?",
            a: "A histogram.",
          },
          {
            q: "What does a correlation heatmap help you spot before modeling?",
            a: "Which features are strongly related to each other (or to the target), including possible redundancy.",
          },
        ],
      },
    ],
  },
  {
    id: "math",
    name: "Math for ML",
    color: "var(--math)",
    topics: [
      {
        id: "stats-basic",
        title: "Mean, Median, Mode, Variance, Std Dev",
        concept:
          "Mean is the average, median is the middle value, mode is the most frequent value. Variance measures spread; standard deviation is variance's square root, in the same units as the data.",
        why: "These describe your data at a glance and are the building blocks for feature scaling, outlier detection, and model evaluation.",
        example: `import numpy as np
data = [4, 8, 6, 5, 3, 9]
print(np.mean(data), np.median(data))
print(np.var(data), np.std(data))`,
        exercises: [
          "Compute the mean and median of a small list by hand, then verify with NumPy.",
          "Explain in your own words why mean and median can differ a lot on skewed data.",
          "Compute the standard deviation of a list and interpret what a 'large' std means.",
        ],
        challenge:
          "Given a dataset of salaries with one huge outlier, compare the mean vs the median and explain which better represents 'typical' salary.",
        mistakes: [
          "Reporting only the mean for skewed data (e.g. incomes) — the median is usually more representative.",
          "Confusing variance (squared units) with standard deviation (original units) when interpreting spread.",
        ],
        quiz: [
          {
            q: "Why is the median more robust to outliers than the mean?",
            a: "The median only depends on the middle position, not the magnitude of extreme values.",
          },
          {
            q: "What does a standard deviation close to 0 tell you?",
            a: "The data points are all very close to the mean — little spread/variation.",
          },
        ],
      },
      {
        id: "prob-corr",
        title: "Probability & Correlation",
        concept:
          "Probability measures how likely an event is (0 to 1). Correlation measures how two variables move together, from -1 (perfectly opposite) to +1 (perfectly together).",
        why: "Classification models output probabilities; correlation helps you spot useful (or redundant/misleading) features before training.",
        example: `import numpy as np
x = [1,2,3,4,5]
y = [2,4,5,4,5]
print(np.corrcoef(x, y))`,
        exercises: [
          "Compute the correlation between two lists of numbers.",
          "Explain what a correlation of -0.9 would mean in plain language.",
          "Give an example of two variables you'd expect to be positively correlated, and one negatively correlated.",
        ],
        challenge:
          "Using a dataset, find the two features most correlated with your target variable using `.corr()`.",
        mistakes: [
          "Assuming correlation implies causation — two things moving together doesn't mean one causes the other.",
          "Only checking linear correlation (Pearson) when the relationship might be non-linear.",
        ],
        quiz: [
          {
            q: "What does a correlation of 0 mean?",
            a: "No linear relationship between the two variables.",
          },
          {
            q: "Does high correlation prove causation?",
            a: "No — correlation only shows association, not that one variable causes the other.",
          },
        ],
      },
      {
        id: "vectors-matrices",
        title: "Vectors, Matrices & Dot Product",
        concept:
          "A vector is a list of numbers (a single data point's features); a matrix is a grid of numbers (a whole dataset). The dot product multiplies matching elements and sums them — the core operation behind linear models and neural networks.",
        why: "Every ML model internally represents data as vectors/matrices and computes predictions using dot products and matrix multiplication.",
        example: `import numpy as np
v1 = np.array([1,2,3])
v2 = np.array([4,5,6])
print(np.dot(v1, v2))     # dot product

A = np.array([[1,2],[3,4]])
B = np.array([[5,6],[7,8]])
print(A @ B)               # matrix multiplication`,
        exercises: [
          "Compute the dot product of two vectors by hand, then check with NumPy.",
          "Multiply two 2x2 matrices by hand, then with `@`.",
          "Explain in your own words what a dot product 'measures' about two vectors.",
        ],
        challenge:
          "Given a feature vector `x` and weight vector `w`, compute the linear prediction `w·x + b` manually with NumPy — this is exactly what linear regression does internally.",
        mistakes: [
          "Confusing element-wise multiplication (`*`) with matrix multiplication (`@` or `.dot()`) — they give very different results.",
          "Trying to multiply matrices with incompatible shapes (columns of A must match rows of B).",
        ],
        quiz: [
          {
            q: "What operator does matrix multiplication in NumPy?",
            a: "@ (or np.matmul / .dot())",
          },
          {
            q: "What shape requirement must hold to multiply matrix A (m×n) by matrix B?",
            a: "B must have n rows (A's columns must match B's rows).",
          },
        ],
      },
      {
        id: "derivatives-gradients",
        title: "Derivatives, Gradients & Optimization",
        concept:
          "A derivative tells you the slope — how fast a function changes. A gradient is that idea extended to multiple variables. Optimization (like gradient descent) nudges parameters in the direction that reduces error, step by step.",
        why: "This is *how models learn* — training a model is literally an optimization process guided by gradients of a loss function.",
        example: `# conceptual gradient descent on f(x) = x^2, minimum at x=0
x = 10.0
lr = 0.1
for step in range(20):
    grad = 2 * x         # derivative of x^2
    x = x - lr * grad
print(x)  # converges toward 0`,
        exercises: [
          "Trace through the gradient descent example by hand for 3 steps.",
          "Explain in plain language what the 'learning rate' controls.",
          "Try changing `lr` to 1.5 in the example — what happens, and why?",
        ],
        challenge:
          "Modify the example to minimize f(x) = (x-3)^2 instead of x^2, and confirm x converges to 3.",
        mistakes: [
          "Setting the learning rate too high, causing the optimization to overshoot and diverge instead of converge.",
          "Confusing the gradient's direction — you move *opposite* the gradient to minimize a function, not with it.",
        ],
        quiz: [
          {
            q: "What does the gradient of a loss function tell an optimizer?",
            a: "The direction and rate of steepest increase — the optimizer steps opposite it to reduce loss.",
          },
          {
            q: "What happens if the learning rate is too large?",
            a: "The steps overshoot the minimum and the process can diverge instead of converging.",
          },
        ],
      },
    ],
  },
  {
    id: "mlcore",
    name: "Machine Learning Core",
    color: "var(--ml)",
    topics: [
      {
        id: "ml-intro",
        title: "What Is Machine Learning?",
        concept:
          "ML is teaching a program to find patterns in data (features) to predict an outcome (target), instead of hand-coding rules. You train on known examples, then use the model to predict on new, unseen ones.",
        why: "This vocabulary — features, target, training/validation/test data, overfitting, bias/variance — is used in literally every ML conversation and paper from here on.",
        example: `# conceptual: house price prediction
# features (X): size, bedrooms, location
# target (y): price
#
# X_train, y_train -> used to fit the model
# X_test,  y_test   -> used to check it generalizes`,
        exercises: [
          "In your own words, define 'feature' and 'target' using a real example (not houses).",
          "Explain why we never evaluate a model on the same data it was trained on.",
          "Give an example of overfitting in plain language (e.g. memorizing practice questions vs understanding the topic).",
        ],
        challenge:
          "Pick a real-world prediction problem (e.g. predicting if an email is spam) and identify: features, target, and what training/test data would look like.",
        mistakes: [
          "Evaluating a model on its own training data and thinking accuracy = real-world performance.",
          "Confusing validation data (used to tune during development) with test data (used once, at the very end, for a final honest check).",
        ],
        quiz: [
          {
            q: "What's the difference between overfitting and underfitting?",
            a: "Overfitting: the model memorizes training data and performs poorly on new data. Underfitting: the model is too simple to capture the pattern at all, performing poorly even on training data.",
          },
          {
            q: "Why do we split data into train/test sets?",
            a: "To check whether the model generalizes to data it hasn't seen, rather than just memorizing the training set.",
          },
        ],
      },
      {
        id: "linreg",
        title: "Linear Regression",
        concept:
          "Linear regression predicts a continuous number by fitting a straight line (or hyperplane): `y = w1*x1 + w2*x2 + ... + b`.",
        why: "It's the simplest, most interpretable ML algorithm, and the intuition (weights, bias, fitting a line to minimize error) underlies most other models.",
        example: `from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
model = LinearRegression()
model.fit(X_train, y_train)
preds = model.predict(X_test)
print(model.coef_, model.intercept_)`,
        exercises: [
          "Fit a LinearRegression model on a simple dataset with one feature.",
          "Print the learned coefficient and intercept, and interpret them in words.",
          "Compare predictions vs actual test values side by side.",
        ],
        challenge:
          "Build a house-price predictor using square footage and number of bedrooms as features.",
        mistakes: [
          "Using linear regression on clearly non-linear relationships without transforming features first.",
          "Forgetting to split train/test data, so you can't tell if the model generalizes.",
        ],
        quiz: [
          {
            q: "What does the 'coefficient' of a feature represent?",
            a: "How much the predicted target changes per one-unit increase in that feature, holding others constant.",
          },
          {
            q: "When is linear regression a poor fit?",
            a: "When the true relationship between features and target is strongly non-linear.",
          },
        ],
      },
      {
        id: "logreg",
        title: "Logistic Regression",
        concept:
          "Despite the name, logistic regression is for classification — it outputs a probability (0 to 1) using the sigmoid function, then thresholds it into a class.",
        why: "It's the standard baseline for binary classification (spam/not spam, churn/no churn) — simple, fast, and interpretable.",
        example: `from sklearn.linear_model import LogisticRegression

model = LogisticRegression()
model.fit(X_train, y_train)
preds = model.predict(X_test)
probs = model.predict_proba(X_test)
print(preds[:5], probs[:5])`,
        exercises: [
          "Fit a LogisticRegression model on a binary classification dataset.",
          "Print predicted classes vs predicted probabilities for the first 5 test rows.",
          "Explain what threshold is applied by default to turn a probability into a class.",
        ],
        challenge:
          "Build a pass/fail predictor from study hours and attendance, and report accuracy.",
        mistakes: [
          "Using logistic regression for a regression (continuous number) problem — it's for classification.",
          "Ignoring class imbalance (e.g. 95% not-fraud) — accuracy alone can be misleading.",
        ],
        quiz: [
          {
            q: "What does predict_proba() return that predict() doesn't?",
            a: "The underlying probability for each class, not just the final predicted label.",
          },
          {
            q: "What's the default decision threshold for a positive class?",
            a: "0.5 probability.",
          },
        ],
      },
      {
        id: "dtree",
        title: "Decision Tree",
        concept:
          "A decision tree splits data with a series of yes/no questions on features, forming branches down to a prediction at the leaves.",
        why: "It's easy to interpret (you can literally draw the decision path) and handles non-linear relationships naturally.",
        example: `from sklearn.tree import DecisionTreeClassifier

model = DecisionTreeClassifier(max_depth=4)
model.fit(X_train, y_train)
preds = model.predict(X_test)`,
        exercises: [
          "Fit a DecisionTreeClassifier and check its accuracy on test data.",
          "Change `max_depth` and observe how accuracy changes on train vs test data.",
          "Look up `.feature_importances_` and print which features mattered most.",
        ],
        challenge:
          "Train a decision tree on the same dataset with depth=2 and depth=None (unlimited) — compare test accuracy and explain the difference.",
        mistakes: [
          "Leaving `max_depth` unrestricted — trees can grow deep enough to memorize training data (overfitting).",
          "Ignoring feature importances, missing insight the tree could give you about the data.",
        ],
        quiz: [
          {
            q: "Why do unrestricted decision trees tend to overfit?",
            a: "They can keep splitting until each leaf perfectly matches training examples, memorizing noise instead of the general pattern.",
          },
          {
            q: "What hyperparameter directly limits tree complexity?",
            a: "max_depth (also min_samples_split, min_samples_leaf).",
          },
        ],
      },
      {
        id: "rf",
        title: "Random Forest",
        concept:
          "A random forest trains many decision trees on random subsets of data/features and averages their predictions (or majority-votes for classification).",
        why: "It fixes a decision tree's main weakness (overfitting) by combining many trees — usually a strong, reliable default model.",
        example: `from sklearn.ensemble import RandomForestClassifier

model = RandomForestClassifier(n_estimators=200, max_depth=6)
model.fit(X_train, y_train)
preds = model.predict(X_test)
print(model.feature_importances_)`,
        exercises: [
          "Fit a RandomForestClassifier and compare its accuracy to a single DecisionTree.",
          "Change `n_estimators` (number of trees) and note the effect on accuracy and speed.",
          "Print and interpret feature importances.",
        ],
        challenge:
          "Compare a single decision tree vs a random forest on the same dataset — report which generalizes better on test data and why.",
        mistakes: [
          "Assuming more trees always helps — returns diminish and training gets slower.",
          "Not tuning `max_depth`/`n_estimators` at all and just using defaults blindly.",
        ],
        quiz: [
          {
            q: "Why does a random forest usually generalize better than one decision tree?",
            a: "Averaging many trees trained on random subsets reduces the variance/overfitting of any single tree.",
          },
          {
            q: "What does n_estimators control?",
            a: "The number of individual trees in the forest.",
          },
        ],
      },
      {
        id: "knn",
        title: "K-Nearest Neighbors (KNN)",
        concept:
          "KNN classifies a new point by looking at the 'k' closest points in the training data and taking a majority vote (or averaging, for regression).",
        why: "It's an intuitive, non-parametric baseline — no real 'training' happens, it just compares distances at prediction time.",
        example: `from sklearn.neighbors import KNeighborsClassifier

model = KNeighborsClassifier(n_neighbors=5)
model.fit(X_train, y_train)
preds = model.predict(X_test)`,
        exercises: [
          "Fit a KNeighborsClassifier with k=3 and k=15, comparing accuracy.",
          "Explain why feature scaling matters a lot for KNN (hint: think about distance).",
          "Look up what happens with an even k value in a 2-class problem.",
        ],
        challenge:
          "Try k = 1, 5, 15, 30 on the same dataset and plot or list accuracy for each — describe the trend you see.",
        mistakes: [
          "Not scaling features before KNN — a feature with a larger numeric range dominates the distance calculation.",
          "Picking a k that's too small (overfits to noise) or too large (underfits, oversmooths).",
        ],
        quiz: [
          {
            q: "Why is feature scaling especially important for KNN?",
            a: "KNN relies on distance between points, so unscaled features with larger ranges would dominate the distance calculation unfairly.",
          },
          {
            q: "What happens with a very small k, like k=1?",
            a: "The model becomes very sensitive to noise/outliers in the training data — high variance.",
          },
        ],
      },
      {
        id: "kmeans",
        title: "K-Means Clustering",
        concept:
          "K-Means groups unlabeled data into k clusters by repeatedly assigning points to the nearest cluster center, then updating the centers.",
        why: "It's the go-to algorithm for unsupervised learning — finding natural groupings when you don't have labels (customer segments, for instance).",
        example: `from sklearn.cluster import KMeans

model = KMeans(n_clusters=3, n_init=10)
labels = model.fit_predict(X)
print(model.cluster_centers_)`,
        exercises: [
          "Run KMeans with k=3 on a 2D dataset and print the resulting labels.",
          "Try different values of k and observe how cluster centers change.",
          "Look up the 'elbow method' for choosing k.",
        ],
        challenge:
          "Cluster a customer dataset (e.g. by spend and visit frequency) into 3 groups and describe each group in plain language.",
        mistakes: [
          "Not scaling features before clustering — distance-based, just like KNN.",
          "Picking k arbitrarily without checking the elbow method or domain knowledge.",
        ],
        quiz: [
          {
            q: "Is K-Means supervised or unsupervised?",
            a: "Unsupervised — it uses no labels, only feature similarity.",
          },
          {
            q: "What does the 'elbow method' help you choose?",
            a: "A reasonable number of clusters (k), by plotting inertia against k and looking for a bend.",
          },
        ],
      },
      {
        id: "pca",
        title: "PCA (Dimensionality Reduction)",
        concept:
          "PCA compresses many correlated features into fewer new 'principal components' that capture most of the original variance/information.",
        why: "High-dimensional data is slow to train on and hard to visualize — PCA reduces dimensions while keeping most of the signal.",
        example: `from sklearn.decomposition import PCA

pca = PCA(n_components=2)
X_reduced = pca.fit_transform(X)
print(pca.explained_variance_ratio_)`,
        exercises: [
          "Reduce a dataset with many features down to 2 components and plot them.",
          "Print `explained_variance_ratio_` and interpret what percentage of information was kept.",
          "Explain in plain language what a 'principal component' represents.",
        ],
        challenge:
          "Take a dataset with 10+ numeric features, reduce it to 2 with PCA, and visualize it colored by class label.",
        mistakes: [
          "Applying PCA before scaling features — features with larger scales will dominate the components.",
          "Treating principal components as if they still mean the same thing as the original features — they're new combined axes, not directly interpretable the same way.",
        ],
        quiz: [
          {
            q: "What does PCA try to preserve when reducing dimensions?",
            a: "As much of the original data's variance (spread/information) as possible.",
          },
          {
            q: "Why scale data before PCA?",
            a: "PCA is based on variance, so unscaled large-range features would dominate the components unfairly.",
          },
        ],
      },
    ],
  },
  {
    id: "prep",
    name: "Data Preprocessing",
    color: "var(--eval)",
    topics: [
      {
        id: "missing-outliers",
        title: "Missing Values & Outliers",
        concept:
          "Missing values need to be filled or dropped; outliers are extreme values that can skew a model — both need a deliberate strategy, not a default one.",
        why: "Models trained on unhandled missing/outlier data can learn the wrong patterns or crash entirely.",
        example: `df["age"] = df["age"].fillna(df["age"].median())

q1, q3 = df["income"].quantile([0.25, 0.75])
iqr = q3 - q1
df = df[(df["income"] >= q1 - 1.5*iqr) & (df["income"] <= q3 + 1.5*iqr)]`,
        exercises: [
          "Identify missing values in a dataset with `.isnull().sum()`.",
          "Fill missing numeric values with the median, and missing categorical values with the mode.",
          "Detect outliers in a column using the IQR method.",
        ],
        challenge:
          "Take a dataset, document each missing/outlier issue you find, and justify the strategy you chose for each.",
        mistakes: [
          "Automatically deleting every row with any missing value, potentially losing a large chunk of usable data.",
          "Removing outliers without checking if they're genuine (rare but real) or actual data-entry errors.",
        ],
        quiz: [
          {
            q: "What does the IQR method use to flag outliers?",
            a: "Values below Q1 - 1.5*IQR or above Q3 + 1.5*IQR, where IQR = Q3 - Q1.",
          },
          {
            q: "Why might you fill rather than drop missing values?",
            a: "Dropping can lose too much data, especially if missingness is common across many rows.",
          },
        ],
      },
      {
        id: "encoding",
        title: "Categorical Encoding",
        concept:
          "Models need numbers, not text categories. One-hot encoding creates a binary column per category; label encoding assigns each category an integer.",
        why: "Almost every real dataset has categorical columns (city, gender, product type) that must be encoded before a model can use them.",
        example: `import pandas as pd
df_encoded = pd.get_dummies(df, columns=["city"])

from sklearn.preprocessing import LabelEncoder
le = LabelEncoder()
df["size_encoded"] = le.fit_transform(df["size"])`,
        exercises: [
          "One-hot encode a categorical column with `pd.get_dummies()`.",
          "Label-encode an ordinal column (like size: small/medium/large) and check the resulting integers make logical sense.",
          "Explain when label encoding would mislead a model that isn't a tree-based model.",
        ],
        challenge:
          "Take a dataset with 2+ categorical columns and correctly encode each based on whether it's ordinal or nominal.",
        mistakes: [
          "Using label encoding on a non-ordinal category (like city names) — it implies a false order (e.g. Chicago > Boston) that misleads models like linear regression.",
          "One-hot encoding a column with hundreds of unique categories, exploding the number of columns.",
        ],
        quiz: [
          {
            q: "When is label encoding safe to use?",
            a: "When the categories have a genuine order (ordinal), like small/medium/large.",
          },
          {
            q: "What's the downside of one-hot encoding a high-cardinality column?",
            a: "It creates a huge number of new columns, increasing dimensionality and sparsity.",
          },
        ],
      },
      {
        id: "scaling",
        title: "Feature Scaling",
        concept:
          "StandardScaler rescales features to mean 0, std 1; MinMaxScaler rescales to a fixed range like [0,1]. Distance-based and gradient-based models need this.",
        why: "Without scaling, features with larger numeric ranges dominate distance calculations (KNN, K-Means) or slow down gradient-based training.",
        example: `from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)   # note: transform only, not fit again`,
        exercises: [
          "Apply StandardScaler to a dataset and check the mean/std of the result.",
          "Apply MinMaxScaler and check the min/max of the result.",
          "Explain why you must `.fit()` only on training data, never on test data.",
        ],
        challenge:
          "Compare a KNN model's accuracy with and without scaling the features — report the difference.",
        mistakes: [
          "Fitting the scaler on the full dataset (including test data) before splitting — this leaks test information into training, a form of data leakage.",
          "Forgetting tree-based models (decision trees, random forests) generally don't need scaling at all.",
        ],
        quiz: [
          {
            q: "Why fit the scaler only on training data?",
            a: "To avoid data leakage — the test set must simulate truly unseen data, including its scale.",
          },
          {
            q: "Which models are usually scale-insensitive?",
            a: "Tree-based models like decision trees and random forests, since they split on thresholds rather than distances.",
          },
        ],
      },
      {
        id: "split-leakage",
        title: "Train/Test Split & Data Leakage",
        concept:
          "`train_test_split` divides your data so you can honestly evaluate a model on unseen examples. Data leakage happens when information from the test set (or the future) sneaks into training.",
        why: "A model that looks great due to leakage will fail in the real world — this is one of the most common and costly ML mistakes.",
        example: `from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)`,
        exercises: [
          "Split a dataset 80/20 into train/test.",
          "Explain what `random_state` controls and why it's set.",
          "Give an example of data leakage that isn't about scaling (e.g. using a future value as a feature).",
        ],
        challenge:
          "Review a preprocessing pipeline you've written so far and check every step for potential leakage (scaling, encoding, imputation) — fix any you find.",
        mistakes: [
          "Scaling, encoding, or imputing using statistics computed from the full dataset (including test rows) before splitting.",
          "Including a feature that wouldn't be available at prediction time in the real world (e.g. a feature only known after the outcome already happened).",
        ],
        quiz: [
          {
            q: "What is data leakage?",
            a: "When information that wouldn't be available at prediction time (like test-set stats or future data) influences training, inflating apparent performance.",
          },
          {
            q: "Why set random_state in train_test_split?",
            a: "So the split is reproducible — you get the same train/test rows every time you run the code.",
          },
        ],
      },
    ],
  },
  {
    id: "eval",
    name: "Model Evaluation",
    color: "var(--eval)",
    topics: [
      {
        id: "reg-metrics",
        title: "Regression Metrics",
        concept:
          "MAE (mean absolute error), MSE (mean squared error), RMSE (root MSE), and R² each summarize how far predictions are from actual values, in different ways.",
        why: "You can't say a regression model is 'good' without a number — these metrics are how you compare models and communicate performance.",
        example: `from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import numpy as np

mae = mean_absolute_error(y_test, preds)
rmse = np.sqrt(mean_squared_error(y_test, preds))
r2 = r2_score(y_test, preds)
print(mae, rmse, r2)`,
        exercises: [
          "Compute MAE, RMSE, and R² for a regression model's predictions.",
          "Explain in plain words what an R² of 0.85 means.",
          "Explain why RMSE penalizes large errors more than MAE does.",
        ],
        challenge:
          "Train two different regression models on the same data and pick the better one based on RMSE and R² together.",
        mistakes: [
          "Using only R² and ignoring MAE/RMSE — R² can look fine while individual errors are still large in practical terms.",
          "Comparing RMSE across datasets with different target scales — RMSE isn't directly comparable unless the units match.",
        ],
        quiz: [
          {
            q: "What does R² measure?",
            a: "The proportion of variance in the target explained by the model (1.0 = perfect, 0 = no better than predicting the mean).",
          },
          {
            q: "Why is RMSE more sensitive to large errors than MAE?",
            a: "RMSE squares errors before averaging, so bigger mistakes are penalized disproportionately more.",
          },
        ],
      },
      {
        id: "cls-metrics",
        title: "Classification Metrics",
        concept:
          "Accuracy, precision, recall, F1, the confusion matrix, and ROC-AUC each answer a different question about a classifier's correctness — especially important when classes are imbalanced.",
        why: "Accuracy alone can be badly misleading (e.g. 95% accuracy on 95%-negative data by always predicting negative) — you need the right metric for the problem.",
        example: `from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix, roc_auc_score

print(accuracy_score(y_test, preds))
print(precision_score(y_test, preds), recall_score(y_test, preds), f1_score(y_test, preds))
print(confusion_matrix(y_test, preds))
print(roc_auc_score(y_test, probs[:,1]))`,
        exercises: [
          "Compute accuracy, precision, recall, and F1 for a classifier.",
          "Print and interpret a confusion matrix — label which cell is a false positive vs false negative.",
          "Explain a scenario where recall matters more than precision (and vice versa).",
        ],
        challenge:
          "On an imbalanced dataset (e.g. fraud detection), evaluate a model with accuracy AND F1, and explain why they tell different stories.",
        mistakes: [
          "Reporting only accuracy on an imbalanced dataset — it hides poor performance on the minority class.",
          "Confusing precision (of predicted positives, how many were right) with recall (of actual positives, how many were caught).",
        ],
        quiz: [
          {
            q: "In a cancer-screening model, why would you prioritize recall over precision?",
            a: "Missing an actual positive case (false negative) is far more costly than a false alarm — you want to catch as many true cases as possible.",
          },
          {
            q: "What does the confusion matrix's diagonal represent?",
            a: "Correct predictions (true positives and true negatives).",
          },
        ],
      },
      {
        id: "crossval",
        title: "Cross-Validation",
        concept:
          "Cross-validation splits data into k folds, trains/evaluates k times (each fold as test once), and averages the results — a more reliable estimate than one train/test split.",
        why: "A single split can be lucky or unlucky; cross-validation gives a more trustworthy, stable measure of how a model performs.",
        example: `from sklearn.model_selection import cross_val_score

scores = cross_val_score(model, X, y, cv=5, scoring="accuracy")
print(scores, scores.mean())`,
        exercises: [
          "Run 5-fold cross-validation on a model and print the mean and standard deviation of scores.",
          "Explain what a high standard deviation across folds suggests about a model's stability.",
          "Compare a single train/test split's score to the cross-validation average.",
        ],
        challenge:
          "Cross-validate two different models on the same dataset and pick the more reliable one based on both mean score and variance across folds.",
        mistakes: [
          "Doing preprocessing (scaling/encoding) before cross-validation instead of inside each fold — this leaks information across folds.",
          "Using a single split's score to make a final decision when cross-validation was available and more reliable.",
        ],
        quiz: [
          {
            q: "Why average scores across k folds instead of trusting one split?",
            a: "It reduces the risk that your evaluation was just a lucky or unlucky particular split of the data.",
          },
          {
            q: "What does a high variance across folds suggest?",
            a: "The model's performance is unstable/sensitive to which data it happens to see — worth investigating further.",
          },
        ],
      },
      {
        id: "tuning",
        title: "Hyperparameter Tuning",
        concept:
          "Hyperparameters (like `max_depth` or `k`) aren't learned from data — you search for good values. GridSearchCV tries every combination; RandomizedSearchCV samples combinations randomly.",
        why: "Default hyperparameters are rarely optimal — proper tuning is often the difference between a mediocre model and a strong one.",
        example: `from sklearn.model_selection import GridSearchCV

params = {"max_depth": [3, 5, 7, None], "n_estimators": [100, 200]}
grid = GridSearchCV(model, params, cv=5, scoring="accuracy")
grid.fit(X_train, y_train)
print(grid.best_params_, grid.best_score_)`,
        exercises: [
          "Run GridSearchCV over 2 hyperparameters for a model and print the best combination.",
          "Try RandomizedSearchCV instead and compare runtime and results.",
          "Explain when you'd prefer RandomizedSearchCV over GridSearchCV.",
        ],
        challenge:
          "Tune a RandomForestClassifier's `n_estimators` and `max_depth` with GridSearchCV, then evaluate the tuned model on the held-out test set.",
        mistakes: [
          "Tuning hyperparameters using the test set directly instead of cross-validation on the training set — this leaks test information into model selection.",
          "Searching an enormous grid that takes hours when a smaller, smarter search (or RandomizedSearchCV) would do.",
        ],
        quiz: [
          {
            q: "What's the main tradeoff of GridSearchCV vs RandomizedSearchCV?",
            a: "GridSearchCV is exhaustive but slow as the grid grows; RandomizedSearchCV samples a subset, faster but not guaranteed to find the absolute best combo.",
          },
          {
            q: "Why tune using cross-validation rather than the final test set?",
            a: "To keep the test set as an untouched, honest final check — tuning against it would leak information and inflate reported performance.",
          },
        ],
      },
    ],
  },
  {
    id: "projects",
    name: "ML Projects",
    color: "var(--ml)",
    topics: [
      {
        id: "project-template",
        title: "Project Architecture & Workflow",
        isProject: true,
        concept:
          "Every solid ML project follows the same shape: define the objective, get and explore data, preprocess, choose and train a model, evaluate, save it, then expose it via an API.",
        why: "This structure is what separates a scattered notebook from a project you can actually show, explain, and deploy.",
        example: `project/
├── data/            # raw + processed datasets
├── notebooks/        # EDA and experimentation
├── src/
│   ├── preprocess.py
│   ├── train.py
│   └── predict.py
├── models/           # saved .pkl model files
├── api/              # FastAPI/Flask app
├── requirements.txt
└── README.md`,
        exercises: [
          "Set up this folder structure for a new project.",
          "Write a one-paragraph project objective for a dataset you're interested in.",
          "List the exact preprocessing steps you'd expect to need before modeling it.",
        ],
        challenge:
          "Pick one beginner project (Student Score Predictor, House Price Predictor, Salary Predictor, or Iris Classifier) and complete steps 1-6 (objective through EDA) before moving to modeling.",
        mistakes: [
          "Jumping straight to modeling before understanding the data (skipping EDA).",
          "Not documenting decisions (why you dropped a column, why you chose a model) — makes the project hard to explain later.",
        ],
        quiz: [
          {
            q: "What comes right after data preprocessing in this workflow?",
            a: "Exploratory Data Analysis (EDA), before model selection.",
          },
          {
            q: "Why keep raw and processed data separate in the folder structure?",
            a: "So you can always reproduce processing from the original source and never lose the untouched raw data.",
          },
        ],
      },
      {
        id: "project-beginner",
        title: "Beginner Projects",
        isProject: true,
        concept:
          "Student Score Predictor, House Price Predictor, Salary Predictor, and Iris Classifier — each a small, complete regression or classification pipeline end-to-end.",
        why: "These are the reps that turn 'I understand Linear Regression' into 'I've shipped a working model'.",
        example: `# Student Score Predictor — rough shape
# features: study_hours, attendance, past_score
# target:   final_score (regression)
#
# 1. load csv -> 2. clean -> 3. train_test_split
# 4. LinearRegression().fit() -> 5. evaluate with RMSE/R2
# 6. joblib.dump(model, "model.pkl")`,
        exercises: [
          "Build the Student Score Predictor end to end (data → model → evaluation).",
          "Build the Iris Classifier using LogisticRegression or KNN and report accuracy/F1.",
          "Write a short README for one of these projects explaining what it does and how to run it.",
        ],
        challenge:
          "Complete the House Price Predictor with proper EDA, at least one visualization, feature scaling, and a trained + saved model file.",
        mistakes: [
          "Treating the Iris dataset (classification, 3 classes) with regression metrics, or vice versa with the House Price data.",
          "Skipping the README — a project without documentation is much less useful as a portfolio piece.",
        ],
        quiz: [
          {
            q: "Which of these four projects is a classification problem, not regression?",
            a: "Iris Classifier.",
          },
          {
            q: "What's a reasonable evaluation metric for the Salary Predictor?",
            a: "RMSE and R² — it's a regression problem predicting a continuous salary value.",
          },
        ],
      },
      {
        id: "project-intermediate",
        title: "Intermediate Projects",
        isProject: true,
        concept:
          "Student Performance Prediction, Customer Churn, Loan Approval, Spam Classifier, Employee Attrition, Sales Prediction — these add real-world messiness: imbalance, categorical encoding, and business-relevant metrics.",
        why: "These projects mirror actual industry ML use cases and are strong resume/portfolio pieces.",
        example: `# Customer Churn Prediction — rough shape
# features: tenure, monthly_charges, contract_type, support_calls...
# target:   churned (0/1) — often imbalanced!
#
# encode categoricals -> scale numerics -> RandomForestClassifier
# evaluate with precision/recall/F1 (not just accuracy)`,
        exercises: [
          "Build the Spam Classifier using text features (start simple: word counts) and Logistic Regression or Naive Bayes.",
          "Build the Customer Churn model and report precision/recall, explaining which matters more for the business.",
          "Build the Loan Approval model and check for class imbalance before evaluating.",
        ],
        challenge:
          "Pick Employee Attrition or Sales Prediction and complete the full 16-step project checklist from the Project Architecture topic, including a saved model and a short prediction API.",
        mistakes: [
          "Reporting only accuracy on inherently imbalanced problems like churn or attrition.",
          "Using raw categorical text features (contract type, department) without encoding them first.",
        ],
        quiz: [
          {
            q: "Why is Customer Churn typically an imbalanced classification problem?",
            a: "Most customers usually don't churn in a given period, so the 'churned' class is much smaller than 'not churned'.",
          },
          {
            q: "What's a good first metric to check before trusting overall accuracy on Loan Approval data?",
            a: "The class balance of the target (approved vs denied) — to know if accuracy alone would be misleading.",
          },
        ],
      },
      {
        id: "project-advanced",
        title: "Advanced Projects",
        isProject: true,
        concept:
          "Recommendation Systems, Sentiment Analysis, Fraud Detection, Image Classification, and Time-Series Forecasting each need a specialized approach beyond standard tabular ML.",
        why: "These are the projects that show you can adapt ML techniques to different data types (text, images, sequences, highly imbalanced data) — not just tabular CSVs.",
        example: `# Fraud Detection — rough shape
# target is EXTREMELY imbalanced (often <1% fraud)
# techniques: class_weight="balanced", SMOTE oversampling,
#             precision-recall curve instead of ROC,
#             threshold tuning instead of default 0.5`,
        exercises: [
          "Read about SMOTE (oversampling) and explain in your own words how it helps imbalanced datasets.",
          "Build a simple sentiment classifier on short text reviews (positive/negative) using TF-IDF + Logistic Regression.",
          "Look up how time-series forecasting differs from standard train/test splitting (hint: you can't shuffle time).",
        ],
        challenge:
          "Pick one advanced project and scope it: what data source, what specialized technique it needs, and how you'd evaluate it appropriately (not with default accuracy).",
        mistakes: [
          "Shuffling time-series data randomly before splitting — this leaks future information into training, since order matters.",
          "Using standard accuracy on a fraud dataset where fraud is <1% of the data — a model predicting 'never fraud' would score 99% accuracy while being useless.",
        ],
        quiz: [
          {
            q: "Why can't you randomly shuffle time-series data before a train/test split?",
            a: "It would let the model 'see the future' during training — time-series splits must respect chronological order.",
          },
          {
            q: "What metric is often more informative than ROC-AUC for extremely imbalanced problems like fraud?",
            a: "Precision-recall AUC, since it focuses on the rare positive class rather than being dominated by the abundant negative class.",
          },
        ],
      },
    ],
  },
  {
    id: "deploy",
    name: "Deployment",
    color: "var(--deploy)",
    topics: [
      {
        id: "save-load",
        title: "Saving & Loading Models",
        concept:
          "`joblib` (or `pickle`) serializes a trained model to a file, so you can load and reuse it later without retraining.",
        why: "Training happens once (or periodically); serving predictions happens constantly — you need the trained model saved and loadable in your API.",
        example: `import joblib

joblib.dump(model, "model.pkl")

loaded_model = joblib.load("model.pkl")
prediction = loaded_model.predict(new_data)`,
        exercises: [
          "Train a simple model and save it with `joblib.dump()`.",
          "Load it back in a fresh script and make a prediction.",
          "Also save the scaler/encoder objects you used — not just the model.",
        ],
        challenge:
          "Write a `train.py` that trains and saves a model, and a separate `predict.py` that loads it and predicts on new hard-coded input.",
        mistakes: [
          "Saving only the model but forgetting the scaler/encoder — predictions on raw new data will be wrong without the same preprocessing.",
          "Loading a model saved with a very different scikit-learn version, which can cause compatibility issues — pin your versions.",
        ],
        quiz: [
          {
            q: "Why must you save the scaler along with the model?",
            a: "New incoming data must be preprocessed identically to training data (same scale/encoding) before prediction, or results will be wrong.",
          },
          {
            q: "What's the file extension convention for joblib-saved models?",
            a: ".pkl (or .joblib) — either works, .pkl is just the common convention.",
          },
        ],
      },
      {
        id: "fastapi",
        title: "Building a FastAPI Prediction Endpoint",
        concept:
          "FastAPI is a modern Python web framework for building APIs quickly, with automatic request validation and interactive docs.",
        why: "This is how your trained model becomes a real service other applications (a website, a Spring Boot backend, a mobile app) can call.",
        example: `from fastapi import FastAPI
from pydantic import BaseModel
import joblib

app = FastAPI()
model = joblib.load("model.pkl")

class InputData(BaseModel):
    study_hours: float
    attendance: float

@app.post("/predict")
def predict(data: InputData):
    x = [[data.study_hours, data.attendance]]
    pred = model.predict(x)
    return {"prediction": pred[0]}`,
        exercises: [
          "Build this endpoint and run it with `uvicorn main:app --reload`.",
          "Test it at `/docs` (FastAPI's auto-generated interactive UI).",
          "Send a POST request to `/predict` with `requests` or `curl` and print the JSON response.",
        ],
        challenge:
          "Wrap one of your trained models (Student Score Predictor works well) in a FastAPI `/predict` endpoint, including input validation via Pydantic.",
        mistakes: [
          "Loading the model inside the `predict()` function instead of once at startup — much slower per request.",
          "Not validating input shape/types, so bad requests crash the endpoint instead of returning a clean error.",
        ],
        quiz: [
          {
            q: "What library does FastAPI use for automatic request validation?",
            a: "Pydantic (via BaseModel classes).",
          },
          {
            q: "What URL does FastAPI auto-generate for interactive API testing?",
            a: "/docs (Swagger UI).",
          },
        ],
      },
      {
        id: "flask",
        title: "Flask Alternative",
        concept:
          "Flask is a simpler, more minimal Python web framework — a common alternative to FastAPI, especially for smaller or legacy projects.",
        why: "You'll encounter both in the wild; knowing Flask's request/response pattern makes any Python API code readable.",
        example: `from flask import Flask, request, jsonify
import joblib

app = Flask(__name__)
model = joblib.load("model.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    x = [[data["study_hours"], data["attendance"]]]
    pred = model.predict(x)
    return jsonify({"prediction": pred[0]})

if __name__ == "__main__":
    app.run(debug=True)`,
        exercises: [
          "Build the same `/predict` endpoint in Flask and run it locally.",
          "Send it a POST request and confirm you get the same result as your FastAPI version.",
          "List two differences you notice between the Flask and FastAPI code.",
        ],
        challenge:
          "Rebuild your FastAPI endpoint from the previous topic in Flask, and compare lines of code and features (like auto-docs) between the two.",
        mistakes: [
          "Running Flask with `debug=True` in production — it exposes a debugger that's a security risk.",
          "Forgetting `request.get_json()` returns None if the request's Content-Type isn't set to application/json.",
        ],
        quiz: [
          {
            q: "What does FastAPI provide out of the box that plain Flask doesn't?",
            a: "Automatic request validation (via Pydantic) and interactive API docs (Swagger UI) without extra libraries.",
          },
          {
            q: "Why is debug=True unsafe in production?",
            a: "It can expose an interactive debugger and stack traces to anyone hitting the app, leaking internals.",
          },
        ],
      },
      {
        id: "spring-bridge",
        title: "Connecting an ML API to Java/Spring Boot",
        concept:
          "Your Python ML API runs as its own service; a Spring Boot backend calls it over HTTP (using `RestTemplate` or `WebClient`) just like any other external API, then integrates the response into its own business logic.",
        why: "In real systems, ML models are rarely embedded directly inside a Java backend — they're served independently and consumed over HTTP, keeping each part in its best-fit language.",
        example: `// Spring Boot side
@Service
public class MlClient {
  private final RestTemplate restTemplate;

  public MlClient(RestTemplate restTemplate) {
    this.restTemplate = restTemplate;
  }

  public PredictionResponse getPrediction(PredictionRequest req) {
    String url = "http://localhost:8000/predict";
    return restTemplate.postForObject(url, req, PredictionResponse.class);
  }
}`,
        exercises: [
          "Start your FastAPI `/predict` service locally on port 8000.",
          "Write a Spring Boot `@Service` that calls it with `RestTemplate` and returns the result via your own `@RestController`.",
          "Define matching `PredictionRequest`/`PredictionResponse` DTOs on the Java side that mirror your Pydantic model.",
        ],
        challenge:
          "Build a small Spring Boot endpoint `/api/score` that accepts a student's study hours + attendance, calls your Python ML API, and returns the predicted score as JSON.",
        mistakes: [
          "Mismatched field names/types between the Java DTO and the Python Pydantic model, causing silent nulls or 422 errors.",
          "Hardcoding the ML API's URL instead of putting it in `application.properties`, making it painful to change for different environments.",
        ],
        quiz: [
          {
            q: "Why keep the ML model as a separate service instead of rewriting it in Java?",
            a: "Python's ML ecosystem (scikit-learn, pandas) is far more mature, and separating services lets each be developed, scaled, and deployed independently.",
          },
          {
            q: "What Spring class is commonly used to call an external REST API?",
            a: "RestTemplate (or the newer WebClient).",
          },
        ],
      },
      {
        id: "deploying",
        title: "Deploying the ML API",
        concept:
          "Deployment means running your FastAPI/Flask app somewhere reachable outside your laptop — typically packaged with Docker and hosted on a cloud platform.",
        why: "A model that only runs on your machine isn't usable by anyone else — deployment is what makes it a real, working product.",
        example: `# Dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
        exercises: [
          "Write a Dockerfile for your FastAPI app.",
          "Build and run the Docker image locally, confirming `/predict` still works.",
          "Read about one hosting option (Render, Railway, AWS, or a VPS) and note the basic deployment steps.",
        ],
        challenge:
          "Containerize your Student Score Predictor API with Docker, run it locally in a container, and document the exact steps in a README so anyone could reproduce it.",
        mistakes: [
          "Forgetting to expose/bind to `0.0.0.0` instead of `127.0.0.1`, making the app unreachable from outside the container.",
          "Not pinning dependency versions in requirements.txt, causing 'works on my machine, breaks in deployment' issues.",
        ],
        quiz: [
          {
            q: "Why bind to 0.0.0.0 instead of 127.0.0.1 inside a Docker container?",
            a: "127.0.0.1 only accepts connections from inside the container itself; 0.0.0.0 accepts connections from outside, which is required for the host/network to reach it.",
          },
          {
            q: "What's one benefit of packaging your API with Docker?",
            a: "Consistent, reproducible environments — the same image runs identically on your machine, a teammate's, or a cloud server.",
          },
        ],
      },
    ],
  },
];

/* ===================== STATE & RENDER ===================== */
const allTopics = [];
PHASES.forEach((p) =>
  p.topics.forEach((t) =>
    allTopics.push({
      ...t,
      phaseId: p.id,
      phaseName: p.name,
      phaseColor: p.color,
    }),
  ),
);

let done = {};
try {
  done = JSON.parse(localStorage.getItem("ml_course_progress") || "{}");
} catch (e) {
  done = {};
}

let currentId = allTopics[0].id;

function saveProgress() {
  try {
    localStorage.setItem("ml_course_progress", JSON.stringify(done));
  } catch (e) {}
}

function buildSidebar() {
  const nav = document.getElementById("phase-nav");
  nav.innerHTML = "";
  PHASES.forEach((phase) => {
    const group = document.createElement("div");
    group.className = "phase-group";
    group.style.setProperty("--phase-color", phase.color);

    const toggle = document.createElement("div");
    toggle.className = "phase-toggle";
    toggle.innerHTML = `<span class="chev">▾</span><span class="phase-dot"></span><span>${phase.name}</span>`;
    const list = document.createElement("div");
    list.className = "topic-list";

    toggle.onclick = () => {
      toggle.classList.toggle("collapsed");
      list.classList.toggle("collapsed");
    };

    phase.topics.forEach((t) => {
      const item = document.createElement("div");
      item.className =
        "topic-item" +
        (t.id === currentId ? " active" : "") +
        (done[t.id] ? " done" : "");
      item.dataset.id = t.id;
      item.innerHTML = `<input type="checkbox" ${done[t.id] ? "checked" : ""}/><span class="t-name">${t.title}</span>`;
      item.querySelector("input").onclick = (e) => {
        e.stopPropagation();
        done[t.id] = e.target.checked;
        item.classList.toggle("done", e.target.checked);
        saveProgress();
        updateProgressBar();
      };
      item.querySelector(".t-name").onclick = () => selectTopic(t.id);
      list.appendChild(item);
    });

    group.appendChild(toggle);
    group.appendChild(list);
    nav.appendChild(group);
  });
}

function updateProgressBar() {
  const total = allTopics.length;
  const completed = allTopics.filter((t) => done[t.id]).length;
  document.getElementById("progress-bar-fill").style.width =
    (completed / total) * 100 + "%";
  document.getElementById("progress-label").textContent =
    `${completed} / ${total} topics complete`;
}

function renderQuiz(quiz) {
  return quiz
    .map(
      (qa, i) => `
    <div class="quiz-item" onclick="this.classList.toggle('open')">
      <div class="q">Q${i + 1}. ${qa.q}</div>
      <div class="a">${qa.a}</div>
      <div class="hint">click to reveal answer</div>
    </div>`,
    )
    .join("");
}

function selectTopic(id) {
  currentId = id;
  const t = allTopics.find((x) => x.id === id);
  const idx = allTopics.findIndex((x) => x.id === id);
  const prev = allTopics[idx - 1];
  const next = allTopics[idx + 1];

  document.querySelectorAll(".topic-item").forEach((el) => {
    el.classList.toggle("active", el.dataset.id === id);
  });

  const content = document.getElementById("content");
  content.style.setProperty("--tc", t.phaseColor);
  content.innerHTML = `
    <div class="topic-head" style="--tc:${t.phaseColor}">
      <div class="kicker" style="color:${t.phaseColor}">${t.phaseName}${t.isProject ? " · Project" : ""}</div>
      <h2>${t.title}</h2>
    </div>

    <div class="block">
      <h3>Concept</h3>
      <p>${t.concept}</p>
    </div>
    <div class="block">
      <h3>Why It Matters</h3>
      <p>${t.why}</p>
    </div>
    <div class="block">
      <h3>Example</h3>
      <pre><code>${hl(t.example)}</code></pre>
    </div>
    <div class="block">
      <h3>Practice Exercises</h3>
      <ul>${t.exercises.map((e) => `<li>${e}</li>`).join("")}</ul>
    </div>
    <div class="block">
      <h3>Mini Challenge</h3>
      <div class="card"><p style="margin:0">${t.challenge}</p></div>
    </div>
    <div class="block">
      <h3>Common Mistakes</h3>
      <ul>${t.mistakes.map((m) => `<li>${m}</li>`).join("")}</ul>
    </div>
    <div class="block">
      <h3>Quick Quiz</h3>
      ${renderQuiz(t.quiz)}
    </div>

    <div class="nav-buttons" style="--tc:${t.phaseColor}">
      <button class="nav-btn" ${!prev ? "disabled" : ""} onclick="${prev ? `selectTopic('${prev.id}')` : ""}">← ${prev ? prev.title : "Start"}</button>
      <button class="nav-btn" ${!next ? "disabled" : ""} onclick="${next ? `selectTopic('${next.id}')` : ""}">${next ? next.title : "Finished!"} →</button>
    </div>
  `;
  document.getElementById("main").scrollTop = 0;
  buildSidebar();
  updateProgressBar();
  if (window.innerWidth <= 800)
    document.getElementById("sidebar").classList.remove("open");
}

buildSidebar();
updateProgressBar();
selectTopic(currentId);
