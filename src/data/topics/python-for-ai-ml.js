// Topic: Python for AI/ML (AI category). Copy this file to add another topic, then import it in ../question-data.js
export const pythonForAiMl = {
  name: 'Python for AI/ML',
  slug: 'python-for-ai-ml',
  questions: [
    {
      title: 'What are Python\'s main built-in data types?',
      level: 'EASY', asked: 60, companies: ['Morgan Stanley', 'Capgemini', 'Red Hat', 'Google', 'Razorpay', 'Intel', 'HCL', 'Bosch', 'Snap', 'Walmart', 'Salesforce', 'Siemens', 'KPMG'],
      answer: {
        summary: 'Split by mutability: mutable objects can change after creation, immutable ones cannot.',
        blocks: [
          { type: 'compare',
            left: { title: 'Immutable', items: ['int, float, bool', 'str, tuple, bytes'] },
            right: { title: 'Mutable', items: ['list, dict, set', 'bytearray'] } },
        ],
      },
    },
    {
      title: 'What is mutability and why does it matter?',
      level: 'MEDIUM', asked: 66, companies: ['Juniper', 'Snap', 'Slack', 'Red Hat', 'Google', 'Netflix', 'Infosys', 'Airbnb', 'Accenture', 'Flipkart', 'Razorpay', 'TCS', 'AMD', 'EY'],
      answer: {
        summary: 'It decides whether an object can be changed in place, which affects bugs, memory and speed.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Shared references', text: 'Two names can point to one mutable object; changing it via one alters it for the other (sale_prices = original_prices ruins the original).' },
            { title: 'Mutable default arguments', text: 'A default list is created once at function definition and reused across calls.' },
            { title: 'Immutable benefits', text: 'Small ints and short strings can be reused; copying only copies the reference.' },
            { title: 'Mutable benefits', text: 'Appending to a huge list is in place and fast; an immutable one would need a full copy.' },
          ] },
        ],
      },
    },
    {
      title: 'is vs ==?',
      level: 'EASY', asked: 58, companies: ['Cognizant', 'ServiceNow', 'Bosch', 'Nokia', 'Arista', 'Juniper', 'Broadcom', 'NetApp', 'Deloitte', 'Swiggy', 'Qualcomm', 'Goldman Sachs'],
      answer: {
        summary: '== compares values; is compares identity (same object in memory).',
        blocks: [
          { type: 'tip', text: 'x = [1, 2]; y = [1, 2] gives x == y True but x is y False. Use "is" only for None, True and False.' },
        ],
      },
    },
    {
      title: 'Shallow copy vs deep copy?',
      level: 'EASY', asked: 62, companies: ['Myntra', 'Mphasis', 'Cisco', 'Qualcomm', 'Stripe', 'Adobe', 'Cognizant', 'Goldman Sachs', 'GitLab', 'Samsung', 'SAP', 'Broadcom'],
      answer: {
        summary: 'A shallow copy shares nested objects; a deep copy duplicates the whole object graph.',
        blocks: [
          { type: 'compare',
            left: { title: 'Shallow (copy.copy)', items: ['New top-level object', 'Nested objects still shared'] },
            right: { title: 'Deep (copy.deepcopy)', items: ['Recursively copies everything', 'Changes never affect the original'] } },
          { type: 'tip', text: 'old = [[1, 2], [3]]; after old[0].append(99), the shallow copy shows [1, 2, 99] but the deep copy stays [1, 2].' },
        ],
      },
    },
    {
      title: 'List vs tuple vs set vs dict?',
      level: 'EASY', asked: 64, companies: ['Goldman Sachs', 'Freshworks', 'Nokia', 'Cisco', 'LTIMindtree', 'Google', 'TCS', 'Airbnb', 'Cloudflare', 'Zoom', 'Tesla', 'AMD', 'Zoho', 'Myntra'],
      answer: {
        summary: 'They differ in ordering, mutability, duplicates and typical use.',
        blocks: [
          { type: 'cards', items: [
            { title: 'list', text: 'Ordered, mutable, allows duplicates. Sequences.' },
            { title: 'tuple', text: 'Ordered, immutable, allows duplicates. Fixed records, dict keys.' },
            { title: 'set', text: 'Unordered, mutable, no duplicates. Membership and dedupe.' },
            { title: 'dict', text: 'Ordered (3.7+), mutable, unique keys. Key-value lookup.' },
          ] },
        ],
      },
    },
    {
      title: 'What is a list comprehension? Give dict and set versions.',
      level: 'EASY', asked: 67, companies: ['Morgan Stanley', 'Tech Mahindra', 'Amazon', 'Cloudflare', 'Deloitte', 'Fortinet', 'Salesforce', 'PayPal', 'Snowflake', 'Meta', 'JPMorgan', 'Snap', 'Dell'],
      answer: {
        summary: 'A concise way to build a collection from an iterable with an optional filter.',
        blocks: [
          { type: 'cards', items: [
            { title: 'List', text: '[expression for item in iterable if condition], e.g. [x * x for x in range(5) if x % 2 == 0].' },
            { title: 'Dict', text: '{x: x ** 3 for x in numbers}, using key: value pairs.' },
            { title: 'Set', text: '{len(w.lower()) for w in words}; duplicates removed automatically, order ignored.' },
          ] },
        ],
      },
    },
    {
      title: 'How do you remove duplicates from a list while keeping order?',
      level: 'EASY', asked: 55, companies: ['ServiceNow', 'Freshworks', 'PhonePe', 'LinkedIn', 'Walmart', 'Goldman Sachs', 'Barclays', 'EY', 'PwC', 'Slack', 'HPE', 'Twilio', 'Honeywell', 'Zoom', 'Myntra'],
      answer: {
        summary: 'Use dict.fromkeys(); dicts preserve insertion order and keys are unique.',
        blocks: [
          { type: 'tip', text: 'list(dict.fromkeys([3, 1, 3, 2, 1])) gives [3, 1, 2].' },
        ],
      },
    },
    {
      title: 'What is the mutable default argument trap?',
      level: 'MEDIUM', asked: 78, companies: ['Morgan Stanley', 'Accenture', 'Capgemini', 'Airtel', 'Deloitte', 'Qualcomm', 'Adobe', 'Jio', 'Tech Mahindra', 'Flipkart', 'Nvidia', 'Zomato', 'Slack', 'GitHub', 'MediaTek'],
      answer: {
        summary: 'Default arguments are evaluated once at definition, so a mutable default is shared across every call.',
        blocks: [
          { type: 'steps', title: 'Fix it', items: [
            { title: 'Use None as the default', text: 'None is immutable and safe' },
            { title: 'Create the object inside', text: 'if target_list is None: target_list = [] gives a fresh list each call' },
          ] },
          { type: 'tip', text: 'Buggy: append_to_list("apple") then append_to_list("banana") returns [\'apple\', \'banana\'] because the default list persists.' },
        ],
      },
    },
    {
      title: 'When is a mutable default argument actually useful?',
      level: 'MEDIUM', asked: 40, companies: ['Nokia', 'Dell', 'Palo Alto Networks', 'Wipro', 'Salesforce', 'Microsoft', 'AMD', 'Adobe', 'Qualcomm', 'Juniper', 'F5', 'Google', 'Nvidia', 'Cognizant'],
      answer: {
        summary: 'When used deliberately as a memoization cache that persists across calls.',
        blocks: [
          { type: 'points', items: [
            'A default empty dict survives between executions',
            'Lets a function cache expensive results without global variables',
            'It is only a trap when accidental',
          ] },
        ],
      },
    },
    {
      title: 'How does dict.get() differ from dict[key]?',
      level: 'EASY', asked: 52, companies: ['Huawei', 'Fortinet', 'Airtel', 'Broadcom', 'Juniper', 'NetApp', 'Deloitte', 'Barclays', 'Nvidia', 'PwC', 'Cognizant', 'JPMorgan', 'Nagarro', 'Meta'],
      answer: {
        summary: 'dict[key] raises KeyError for a missing key; dict.get(key) returns a fallback (None by default).',
        blocks: [
          { type: 'compare',
            left: { title: 'dict[key]', items: ['Raises KeyError if missing', 'Good when a missing key is a bug'] },
            right: { title: 'dict.get(key, default)', items: ['Returns None or your default', 'No crash'] } },
        ],
      },
    },
    {
      title: 'What do zip, enumerate and sorted(key=...) do?',
      level: 'EASY', asked: 59, companies: ['Stripe', 'Nokia', 'LinkedIn', 'Morgan Stanley', 'Visa', 'GitHub', 'Infosys', 'Zomato', 'Goldman Sachs', 'Capgemini', 'Dropbox', 'HPE', 'Tesla', 'IBM', 'Nagarro'],
      answer: {
        summary: 'Three built-ins for looping and ordering data without bulky manual loops.',
        blocks: [
          { type: 'cards', items: [
            { title: 'zip()', text: 'Pairs items from several iterables at the same position; stops at the shortest.' },
            { title: 'enumerate()', text: 'Gives index and item together; start= changes the first index (default 0).' },
            { title: 'sorted(..., key=...)', text: 'Returns a new sorted list; key tells Python how to compare, e.g. sorted(fruits, key=len).' },
          ] },
        ],
      },
    },
    {
      title: 'How are strings formatted? What are f-strings?',
      level: 'EASY', asked: 54, companies: ['MongoDB', 'Capgemini', 'Netflix', 'Jio', 'Samsung', 'Broadcom', 'Tech Mahindra', 'Amazon', 'Accenture', 'Nvidia', 'Flipkart', 'Huawei', 'Razorpay', 'Zoho'],
      answer: {
        summary: 'f-strings (Python 3.6+) embed expressions in {} and are the modern standard.',
        blocks: [
          { type: 'cards', items: [
            { title: '% formatting', text: '"Hello %s" % name. Oldest, C-style, hard to read.' },
            { title: '.format()', text: '"Hello {}".format(name). Better but verbose.' },
            { title: 'f-strings', text: 'f"Hello {name}". Cleanest, fastest, supports specs like {score:.2%}.' },
          ] },
        ],
      },
    },
    {
      title: 'What is the GIL? Why does Python have a GIL?',
      level: 'HARD', pro: true, asked: 79, companies: ['Intel', 'Meesho', 'Ericsson', 'Uber', 'Goldman Sachs', 'Huawei', 'Qualcomm', 'Nagarro', 'Meta', 'Cisco', 'VMware', 'GitHub', 'Tech Mahindra', 'Bosch', 'Persistent'],
      answer: {
        summary: 'A lock in CPython so only one thread runs Python bytecode at a time, protecting reference counting.',
        blocks: [
          { type: 'points', title: 'Why it exists', items: [
            'CPython frees memory using reference counts',
            'Simultaneous threads could corrupt counts, causing leaks or crashes',
            'So the whole interpreter is locked',
          ] },
          { type: 'points', title: 'How to bypass it', items: [
            'multiprocessing: separate processes, each with its own interpreter and GIL',
            'C-extensions (NumPy, Pandas) release the GIL during heavy math',
          ] },
        ],
      },
    },
    {
      title: 'What does if __name__ == "__main__": do?',
      level: 'EASY', asked: 63, companies: ['MediaTek', 'Amazon', 'Arista', 'Paytm', 'Microsoft', 'Broadcom', 'Flipkart', 'Deloitte', 'Ericsson', 'NetApp', 'Honeywell', 'ServiceNow', 'Persistent', 'PayPal'],
      answer: {
        summary: 'It runs a block only when the file is executed directly, not when imported.',
        blocks: [
          { type: 'compare',
            left: { title: 'Run directly', items: ['python script.py', '__name__ is "__main__"', 'Block executes'] },
            right: { title: 'Imported', items: ['import script', '__name__ is "script"', 'Block ignored, so tests and demos do not run on import'] } },
        ],
      },
    },
    {
      title: 'What are *unpacking and the walrus operator?',
      level: 'MEDIUM', asked: 48, companies: ['Databricks', 'LinkedIn', 'Nokia', 'ServiceNow', 'Wipro', 'Paytm', 'Dell', 'Dropbox', 'Atlassian', 'Deloitte', 'Zoom', 'Nvidia', 'Siemens'],
      answer: {
        summary: 'Unpacking assigns elements of an iterable to variables; * and ** collect or spread arguments.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Basic and extended', text: 'a, b, c = [10, 20, 30]; first, *middle, last = [1, 2, 3, 4, 5] (middle is always a list).' },
            { title: 'Swap', text: 'a, b = b, a.' },
            { title: '* and **', text: '* unpacks iterables into positional arguments; ** unpacks dicts into keyword arguments or merges them: {**a, **b}.' },
            { title: 'Walrus :=', text: 'Assigns a value inside an expression.' },
          ] },
        ],
      },
    },
    {
      title: 'What are *args and **kwargs?',
      level: 'EASY', asked: 65, companies: ['Twitter (X)', 'Cognizant', 'Snowflake', 'Samsung', 'PayPal', 'NetApp', 'Uber', 'Google', 'JPMorgan', 'Microsoft', 'Databricks', 'Adobe', 'Jio'],
      answer: {
        summary: 'They let a function accept a variable number of arguments.',
        blocks: [
          { type: 'compare',
            left: { title: '*args', items: ['Extra positional arguments', 'Collected into a tuple'] },
            right: { title: '**kwargs', items: ['Extra keyword arguments', 'Collected into a dict'] } },
        ],
      },
    },
    {
      title: 'What is a closure?',
      level: 'MEDIUM', asked: 56, companies: ['Walmart', 'Samsung', 'Qualcomm', 'Wipro', 'Flipkart', 'Atlassian', 'Adobe', 'Tech Mahindra', 'Swiggy', 'Microsoft', 'Freshworks', 'Dell', 'Twilio', 'Cognizant', 'IBM'],
      answer: {
        summary: 'A nested function that remembers variables from its enclosing function even after it returns.',
        blocks: [
          { type: 'steps', title: 'Three conditions', items: [
            { title: 'Nested function', text: 'A function inside a function' },
            { title: 'References outer value', text: 'The inner function uses a variable from the outer scope' },
            { title: 'Returned', text: 'The outer function returns the inner function' },
          ] },
          { type: 'tip', text: 'make_multiplier(2) returns a function that multiplies by 2; make_multiplier(3) another that multiplies by 3.' },
        ],
      },
    },
    {
      title: 'What is a decorator?',
      level: 'MEDIUM', asked: 70, companies: ['Mphasis', 'Nokia', 'Arista', 'Amazon', 'Adobe', 'Zomato', 'Meta', 'EY', 'Razorpay', 'Ericsson', 'Uber', 'Samsung', 'Swiggy', 'Myntra'],
      answer: {
        summary: 'A function that takes a function, extends its behaviour and returns a new function, without changing the original source.',
        blocks: [
          { type: 'points', items: [
            'Built on closures and *args / **kwargs',
            'Applied with @decorator_name above a function',
            'The wrapper runs code before and after the original call',
          ] },
        ],
      },
    },
    {
      title: 'Write a decorator that takes arguments.',
      level: 'HARD', pro: true, asked: 61, companies: ['Barclays', 'Broadcom', 'AMD', 'Ericsson', 'Samsung', 'F5', 'Airtel', 'Nvidia', 'Uber', 'Paytm', 'Dell', 'Qualcomm', 'Cisco'],
      answer: {
        summary: 'Add an outer factory layer for a three-level nested structure.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Outermost', text: 'Accepts the decorator arguments (e.g. times, delay)' },
            { title: 'Middle', text: 'Receives the function to decorate' },
            { title: 'Innermost wrapper', text: 'Takes *args, **kwargs, calls the function; use @functools.wraps to keep metadata' },
          ] },
          { type: 'tip', text: 'Classic example: retry(times=3, delay=1.0), looping attempts and sleeping delay * attempt, re-raising on the last attempt.' },
        ],
      },
    },
    {
      title: 'What is a generator and why use one?',
      level: 'MEDIUM', asked: 68, companies: ['Amazon', 'MongoDB', 'Microsoft', 'Atlassian', 'VMware', 'Ericsson', 'Zoom', 'Capgemini', 'Zomato', 'Huawei', 'Walmart', 'Airbnb', 'Broadcom', 'Texas Instruments', 'Meta'],
      answer: {
        summary: 'A function using yield that produces values one at a time, pausing and resuming its state.',
        blocks: [
          { type: 'compare',
            left: { title: 'Normal function (return)', items: ['Runs start to finish', 'Builds the whole list in memory'] },
            right: { title: 'Generator (yield)', items: ['Pauses and resumes at each yield', 'Generates one item at a time; calling it returns a generator object'] } },
        ],
      },
    },
    {
      title: 'Iterator vs iterable?',
      level: 'MEDIUM', asked: 57, companies: ['NetApp', 'Palo Alto Networks', 'Amazon', 'Microsoft', 'Ericsson', 'Akamai', 'Morgan Stanley', 'Deloitte', 'Atlassian', 'Flipkart', 'Datadog', 'Broadcom'],
      answer: {
        summary: 'An iterable can be looped over; an iterator is the stateful object doing the looping.',
        blocks: [
          { type: 'compare',
            left: { title: 'Iterable', items: ['Has __iter__', 'Lists, tuples, strings, dicts, sets', 'next(list) raises TypeError'] },
            right: { title: 'Iterator', items: ['Has __next__ and keeps position', 'Get one with iter(iterable)', 'Raises StopIteration when empty; generators are iterators'] } },
        ],
      },
    },
    {
      title: 'lambda, map, filter: when to use them?',
      level: 'EASY', asked: 53, companies: ['Mphasis', 'Dropbox', 'Huawei', 'HCL', 'Atlassian', 'Samsung', 'TCS', 'Datadog', 'SAP', 'Twitter (X)', 'F5', 'Wipro', 'PwC', 'Palo Alto Networks'],
      answer: {
        summary: 'Concise tools for manipulating collections; comprehensions are usually clearer than map or filter with lambda.',
        blocks: [
          { type: 'cards', items: [
            { title: 'lambda', text: 'Small anonymous one-expression function; great as a sort key, e.g. key=lambda u: u["age"].' },
            { title: 'map()', text: 'Applies a function to every item. Good with an existing function (str.upper); avoid map + lambda.' },
            { title: 'filter()', text: 'Keeps items where a function is truthy; filter(None, data) removes falsy values. Avoid filter + lambda.' },
          ] },
          { type: 'tip', text: 'Prefer [x**2 for x in nums] and [x for x in nums if x % 2 == 0].' },
        ],
      },
    },
    {
      title: 'What is LEGB scope?',
      level: 'MEDIUM', pro: true, asked: 58, companies: ['Amazon', 'Zoom', 'Mphasis', 'Red Hat', 'Oracle', 'Cognizant', 'Microsoft', 'Arista', 'Spotify', 'LTIMindtree', 'Stripe', 'PayPal', 'LinkedIn', 'Shopify'],
      answer: {
        summary: 'The order Python searches for a name: Local, Enclosing, Global, Built-in; failure raises NameError.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Local', text: 'Variables inside the current function.' },
            { title: 'Enclosing', text: 'Variables in an outer function of nested functions.' },
            { title: 'Global', text: 'Top-level variables of the module.' },
            { title: 'Built-in', text: 'print, len, range, ValueError, etc.' },
          ] },
          { type: 'tip', text: 'Assigning to an outer name creates a new local. Use global x (module level) or nonlocal x (enclosing) to modify it.' },
        ],
      },
    },
    {
      title: 'What is functools.lru_cache?',
      level: 'MEDIUM', asked: 63, companies: ['Huawei', 'Walmart', 'Ericsson', 'GitHub', 'Nagarro', 'HCL', 'Tesla', 'Datadog', 'Razorpay', 'Myntra', 'Bosch', 'Zomato', 'Zoho', 'IBM'],
      answer: {
        summary: 'A decorator that memoizes results by arguments, evicting the least recently used when full.',
        blocks: [
          { type: 'points', items: [
            '@lru_cache(maxsize=128) caches the 128 most recent calls',
            'Same arguments return the stored result instantly',
            'fibonacci(35) drops from seconds and millions of calls to about 36 calls',
          ] },
        ],
      },
    },
    {
      title: 'Pass by value or reference?',
      level: 'MEDIUM', asked: 59, companies: ['Siemens', 'KPMG', 'HPE', 'Mphasis', 'LinkedIn', 'Visa', 'GitHub', 'EY', 'Razorpay', 'Freshworks', 'Fortinet', 'Broadcom', 'Slack', 'Wipro'],
      answer: {
        summary: 'Neither: Python uses pass-by-assignment (pass-by-object-reference). Python copies the label, not the object.',
        blocks: [
          { type: 'compare',
            left: { title: 'Immutable (int, str, tuple)', items: ['Reassigning inside creates a new object', 'Original is untouched (acts like by-value)'] },
            right: { title: 'Mutable (list, dict, set)', items: ['In-place methods (.append, .update) change the original', 'Acts like by-reference'] } },
        ],
      },
    },
    {
      title: 'What are the four pillars of OOP in Python terms?',
      level: 'MEDIUM', asked: 71, companies: ['Intel', 'Samsung', 'Mphasis', 'GitHub', 'HPE', 'Deloitte', 'Accenture', 'Databricks', 'Texas Instruments', 'Capgemini', 'Palo Alto Networks', 'Cisco', 'Ericsson'],
      answer: {
        summary: 'Encapsulation, inheritance, polymorphism and abstraction.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Encapsulation', text: 'Bundle data and methods; _var is protected by convention, __var is private (name mangling). Use getters and setters.' },
            { title: 'Inheritance', text: 'A child class reuses a parent; super() calls parent methods; keeps code DRY.' },
            { title: 'Polymorphism', text: 'Different classes share a method name with different behaviour (Cat.speak, Dog.speak).' },
            { title: 'Abstraction', text: 'Hide complexity using abc.ABC and @abstractmethod; the abstract class cannot be instantiated.' },
          ] },
        ],
      },
    },
    {
      title: 'What do self, __init__, __repr__, __str__ and __len__ do?',
      level: 'EASY', asked: 62, companies: ['Shopify', 'Cognizant', 'Cloudflare', 'Goldman Sachs', 'Samsung', 'Ericsson', 'Databricks', 'Red Hat', 'Google', 'HPE', 'Twilio', 'GitHub'],
      answer: {
        summary: 'Core class building blocks and dunder methods.',
        blocks: [
          { type: 'cards', items: [
            { title: 'self', text: 'The current instance; a strong convention, not a keyword.' },
            { title: '__init__', text: 'Initializes attributes right after the object is created.' },
            { title: '__str__', text: 'User-friendly string, used by print() and str().' },
            { title: '__repr__', text: 'Unambiguous developer string for debugging; ideally looks like code that recreates the object.' },
            { title: '__len__', text: 'Makes len(obj) work; must return a non-negative integer.' },
          ] },
        ],
      },
    },
    {
      title: '@classmethod vs @staticmethod vs instance method?',
      level: 'MEDIUM', asked: 66, companies: ['Salesforce', 'Cloudflare', 'Huawei', 'Palo Alto Networks', 'Qualcomm', 'VMware', 'Capgemini', 'Ericsson', 'Cisco', 'Arista', 'Google', 'Broadcom', 'Tech Mahindra'],
      answer: {
        summary: 'They differ in their first parameter and what they can access.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Instance method', text: 'Takes self; accesses instance and class data.' },
            { title: '@classmethod', text: 'Takes cls; can modify class-level state; often a factory (CoffeeCup.from_size_name("Large")).' },
            { title: '@staticmethod', text: 'No self or cls; an isolated utility placed in the class logically (celsius_to_fahrenheit).' },
          ] },
        ],
      },
    },
    {
      title: 'What is @property?',
      level: 'MEDIUM', asked: 55, companies: ['Honeywell', 'Shopify', 'Lenovo', 'Tesla', 'Google', 'Nagarro', 'Deloitte', 'VMware', 'Barclays', 'AMD', 'Ericsson', 'Airtel', 'Microsoft'],
      answer: {
        summary: 'Define a method but access it like an attribute, enabling getters, setters and deleters without changing the interface.',
        blocks: [
          { type: 'points', items: [
            '@property defines the getter; @name.setter runs validation on assignment',
            'Example: wallet.balance = -50 raises ValueError',
            'Store the real value in a protected attribute like _balance',
          ] },
        ],
      },
    },
    {
      title: 'What is MRO?',
      level: 'HARD', pro: true, asked: 52, companies: ['Visa', 'LinkedIn', 'ServiceNow', 'MediaTek', 'Lenovo', 'Adobe', 'Ericsson', 'PayPal', 'Amazon', 'Texas Instruments', 'Arista', 'Nvidia', 'Snap', 'Datadog', 'NetApp'],
      answer: {
        summary: 'Method Resolution Order: the sequence Python searches classes for a method, computed by C3 Linearization.',
        blocks: [
          { type: 'points', items: [
            'A child is checked before its parents, and left-to-right order of bases is preserved',
            'Inspect with Class.__mro__ or Class.mro()',
            'Diamond problem: class D(B, C) with B and C inheriting A resolves D, B, C, A',
            'MRO and super() are what make multiple inheritance work cleanly',
          ] },
        ],
      },
    },
    {
      title: 'How do you define an abstract class?',
      level: 'MEDIUM', asked: 48, companies: ['AMD', 'Cisco', 'VMware', 'Arista', 'Morgan Stanley', 'Amazon', 'PhonePe', 'Datadog', 'Broadcom', 'Palo Alto Networks', 'Visa', 'GitHub', 'Airbnb', 'Accenture', 'Tech Mahindra'],
      answer: {
        summary: 'Inherit from ABC and mark methods with @abstractmethod.',
        blocks: [
          { type: 'points', items: [
            'Instantiating an abstract class raises TypeError',
            'Concrete subclasses must override every abstract method, otherwise they stay abstract too',
            'Abstract classes can also contain normal methods (e.g. describe())',
          ] },
        ],
      },
    },
    {
      title: 'What is a dataclass and when to use it?',
      level: 'EASY', asked: 57, companies: ['Datadog', 'MediaTek', 'Oracle', 'Ericsson', 'Slack', 'Cisco', 'EY', 'Lenovo', 'Amazon', 'Huawei', 'Flipkart', 'KPMG'],
      answer: {
        summary: 'A decorator that generates __init__, __repr__ and __eq__ for classes that mostly store data.',
        blocks: [
          { type: 'tip', text: '@dataclass class Product: name: str; price: float; in_stock: bool = True. Two equal products compare True because values are compared, not addresses.' },
        ],
      },
    },
    {
      title: 'Dataclass vs Pydantic model?',
      level: 'MEDIUM', asked: 69, companies: ['Razorpay', 'Walmart', 'Infosys', 'Zoom', 'PhonePe', 'Palo Alto Networks', 'Intel', 'Apple', 'LinkedIn', 'Zomato', 'Stripe', 'Spotify', 'Dropbox', 'Arista'],
      answer: {
        summary: 'Dataclasses trust whatever you pass; Pydantic validates types at runtime and raises a ValidationError.',
        blocks: [
          { type: 'compare',
            left: { title: 'Dataclass', items: ['Built-in, no dependencies, fastest', 'Accepts wrong types silently', 'For data passed between your own functions'] },
            right: { title: 'Pydantic BaseModel', items: ['Parses and validates (coerces "123" to 123)', 'Clear errors immediately', 'For JSON from APIs (FastAPI), env vars, user forms'] } },
        ],
      },
    },
    {
      title: 'How does exception handling work? What do else and finally do?',
      level: 'EASY', asked: 60, companies: ['Wipro', 'Ola', 'SAP', 'Cognizant', 'Flipkart', 'Barclays', 'Cisco', 'Honeywell', 'Mphasis', 'Zoho', 'Google', 'Ericsson', 'HCL', 'Intel'],
      answer: {
        summary: 'try / except / else / finally prevents crashes and guarantees cleanup.',
        blocks: [
          { type: 'cards', items: [
            { title: 'try', text: 'Code that might fail; an error jumps to a matching except.' },
            { title: 'except', text: 'Handles specific exceptions; stack several for different types.' },
            { title: 'else', text: 'Runs only if try raised nothing.' },
            { title: 'finally', text: 'Always runs, even after a return; use for cleanup like closing files.' },
          ] },
        ],
      },
    },
    {
      title: 'How do you create a custom exception?',
      level: 'EASY', asked: 47, companies: ['EY', 'PayPal', 'NetApp', 'Red Hat', 'Morgan Stanley', 'Airtel', 'Shopify', 'Microsoft', 'Wipro', 'Stripe', 'Mphasis', 'Arista', 'Intel', 'Persistent'],
      answer: {
        summary: 'Subclass Exception, raise it, and catch it in try/except.',
        blocks: [
          { type: 'points', items: [
            'class InvalidAgeError(Exception): pass',
            'To attach data, override __init__ and __str__ and call super().__init__(message)',
            'Catch with except InvalidAgeError as e',
          ] },
        ],
      },
    },
    {
      title: 'What is a context manager? Write one.',
      level: 'MEDIUM', asked: 58, companies: ['Meta', 'Infosys', 'NetApp', 'Zoho', 'Jio', 'Deloitte', 'VMware', 'Netflix', 'Oracle', 'Meesho', 'Snap', 'KPMG', 'Swiggy', 'PayPal'],
      answer: {
        summary: 'An object that sets up a resource and guarantees cleanup, used with the with statement.',
        blocks: [
          { type: 'compare',
            left: { title: 'Class-based', items: ['__enter__ sets up and returns the resource', '__exit__ cleans up (return False to let exceptions propagate)'] },
            right: { title: '@contextmanager (contextlib)', items: ['Generator with one yield', 'Put cleanup in try/finally around the yield'] } },
          { type: 'tip', text: 'Classic example: a Timer that prints elapsed time on exit.' },
        ],
      },
    },
    {
      title: 'How do you read and write files safely?',
      level: 'EASY', asked: 50, companies: ['Salesforce', 'GitHub', 'Databricks', 'Dell', 'TCS', 'Google', 'MediaTek', 'Cognizant', 'Snap', 'LinkedIn', 'Accenture', 'GitLab', 'Infosys'],
      answer: {
        summary: 'Use with open(...) and always specify encoding="utf-8".',
        blocks: [
          { type: 'points', items: [
            'with closes the file even if an error interrupts the program',
            'Modes: "r" read, "w" overwrite or create, "a" append, "x" create only if it does not exist',
            'Handle FileNotFoundError when reading',
          ] },
        ],
      },
    },
    {
      title: 'How do you work with JSON and JSONL?',
      level: 'MEDIUM', asked: 64, companies: ['Oracle', 'Broadcom', 'Freshworks', 'Walmart', 'Swiggy', 'Tech Mahindra', 'Nagarro', 'Dropbox', 'Cloudflare', 'AMD', 'SAP', 'Red Hat', 'Stripe'],
      answer: {
        summary: 'JSON is one document loaded whole; JSONL is one object per line, streamable with low memory.',
        blocks: [
          { type: 'compare',
            left: { title: 'JSON', items: ['Single object or array', 'Entire file parsed in memory', 'json.dump/load for files; json.dumps/loads for strings'] },
            right: { title: 'JSONL', items: ['One JSON object per line', 'Append records easily; read line by line', 'Write json.dumps(record) + "\\n"; skip empty lines on read'] } },
        ],
      },
    },
    {
      title: 'How do you manage API keys?',
      level: 'EASY', asked: 61, companies: ['Arista', 'Amazon', 'Microsoft', 'Flipkart', 'Paytm', 'Accenture', 'Jio', 'Cognizant', 'Fortinet', 'Infosys', 'Google', 'F5', 'Cisco', 'Atlassian', 'Netflix'],
      answer: {
        summary: 'Keep them in environment variables, never in source code.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Use a .env file in development', text: 'Load it with python-dotenv (load_dotenv())' },
            { title: 'Ignore it in git', text: 'Add .env to .gitignore immediately; commit a .env.example with dummy values' },
            { title: 'Read values', text: 'os.environ["KEY"] to crash if missing; os.getenv("KEY", default) for a fallback' },
          ] },
        ],
      },
    },
    {
      title: 'What is a virtual environment and how do you use it?',
      level: 'EASY', asked: 56, companies: ['Cognizant', 'Morgan Stanley', 'Flipkart', 'Snowflake', 'Cloudflare', 'Juniper', 'VMware', 'Honeywell', 'MongoDB', 'Huawei', 'Cisco', 'Myntra'],
      answer: {
        summary: 'An isolated folder with its own interpreter and packages for one project.',
        blocks: [
          { type: 'points', title: 'Why', items: [
            'Prevent version conflicts between projects',
            'Keep the system Python clean',
            'Share an exact package list with teammates or servers',
          ] },
          { type: 'steps', title: 'Commands', items: [
            { title: 'Create', text: 'python -m venv .venv' },
            { title: 'Activate', text: 'source .venv/bin/activate (Windows: .venv\\Scripts\\activate)' },
            { title: 'Install and save', text: 'pip install -r requirements.txt; pip freeze > requirements.txt' },
            { title: 'Leave', text: 'deactivate' },
          ] },
        ],
      },
    },
    {
      title: 'Why use type hints if Python ignores them at runtime?',
      level: 'EASY', asked: 54, companies: ['Adobe', 'MongoDB', 'Databricks', 'Twitter (X)', 'Bosch', 'Paytm', 'Atlassian', 'JPMorgan', 'Walmart', 'Mphasis', 'Persistent', 'Spotify'],
      answer: {
        summary: 'They document intent, power autocomplete and let mypy or pyright catch bugs before running.',
        blocks: [
          { type: 'tip', text: 'Pydantic and FastAPI also read them at runtime. Example: def top_k(scores: list[float], k: int = 3) -> list[int], and Optional[dict] or dict | None.' },
        ],
      },
    },
    {
      title: 'What is Pydantic and why does it matter for AI apps?',
      level: 'EASY', asked: 67, companies: ['Razorpay', 'Goldman Sachs', 'KPMG', 'Airbnb', 'ServiceNow', 'Amazon', 'MongoDB', 'SAP', 'Google', 'Ola', 'Dropbox', 'Infosys', 'LinkedIn', 'Zomato', 'Lenovo'],
      answer: {
        summary: 'A library that validates and parses data against a typed schema, with clear errors. The standard way to enforce structured LLM output and API request bodies.',
        blocks: [
          { type: 'tip', text: 'class Answer(BaseModel): answer: str; confidence: float = Field(ge=0, le=1). Passing confidence="0.9" is coerced to 0.9.' },
        ],
      },
    },
    {
      title: 'How do you validate LLM JSON output with Pydantic?',
      level: 'MEDIUM', asked: 63, companies: ['Zoom', 'Shopify', 'Dropbox', 'HPE', 'GitLab', 'Honeywell', 'Infosys', 'Lenovo', 'Paytm', 'Uber', 'Microsoft', 'Akamai', 'Tech Mahindra', 'Visa'],
      answer: {
        summary: 'Parse with model_validate_json and catch ValidationError.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Parse', text: 'Answer.model_validate_json(raw)' },
            { title: 'Catch ValidationError', text: 'E.g. confidence 1.7 breaks the le=1 rule' },
            { title: 'Retry', text: 'Call the LLM again, feeding the error back' },
          ] },
        ],
      },
    },
    {
      title: 'How do you write a custom validator?',
      level: 'MEDIUM', asked: 44, companies: ['Zoom', 'Goldman Sachs', 'Airtel', 'Amazon', 'Oracle', 'Stripe', 'NetApp', 'Flipkart', 'Netflix', 'Texas Instruments', 'Atlassian', 'Freshworks', 'Jio', 'Broadcom', 'Honeywell'],
      answer: {
        summary: 'Use @field_validator plus @classmethod and raise ValueError to reject.',
        blocks: [
          { type: 'tip', text: 'Example: a Query model whose text validator raises "empty query" for blank strings and returns v.strip() otherwise.' },
        ],
      },
    },
    {
      title: 'How do you serve a RAG pipeline with FastAPI?',
      level: 'MEDIUM', asked: 73, companies: ['Datadog', 'Goldman Sachs', 'Cloudflare', 'Persistent', 'Tesla', 'Capgemini', 'Zomato', 'Ericsson', 'Databricks', 'Google', 'LinkedIn', 'Infosys', 'Airbnb', 'ServiceNow', 'Red Hat'],
      answer: {
        summary: 'Typed request and response models, an async endpoint and clean error handling.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Request model', text: 'AskRequest with question: str and top_k: int = 5' },
            { title: 'Response model', text: 'AskResponse with answer and sources' },
            { title: 'Endpoint', text: '@app.post("/ask", response_model=AskResponse) async def ask(...) awaiting rag_answer' },
            { title: 'Errors', text: 'Wrap in try/except and raise HTTPException(500)' },
          ] },
          { type: 'tip', text: 'Run with uvicorn main:app --reload.' },
        ],
      },
    },
    {
      title: 'What is dependency injection in FastAPI?',
      level: 'MEDIUM', asked: 55, companies: ['Tech Mahindra', 'Oracle', 'Broadcom', 'Akamai', 'Intel', 'LTIMindtree', 'Meesho', 'Airtel', 'Nokia', 'Lenovo', 'Cisco', 'Slack'],
      answer: {
        summary: 'Depends() declares shared resources (DB session, vector store, API client) that FastAPI creates or reuses per request.',
        blocks: [
          { type: 'tip', text: 'async def search(q: str, store=Depends(get_store)). It also makes testing easy because dependencies can be overridden.' },
        ],
      },
    },
    {
      title: 'How do you stream a response in FastAPI?',
      level: 'MEDIUM', asked: 57, companies: ['LTIMindtree', 'Intel', 'Amazon', 'Accenture', 'Juniper', 'Meta', 'Arista', 'Huawei', 'Adobe', 'Deloitte', 'Akamai', 'Siemens', 'Databricks'],
      answer: {
        summary: 'Return a StreamingResponse with a generator and media_type="text/event-stream".',
        blocks: [
          { type: 'tip', text: 'return StreamingResponse(token_stream(), media_type="text/event-stream"), useful for LLM token streaming.' },
        ],
      },
    },
    {
      title: 'def vs async def endpoints in FastAPI?',
      level: 'MEDIUM', asked: 69, companies: ['Twitter (X)', 'HPE', 'Morgan Stanley', 'Akamai', 'AMD', 'Cisco', 'Texas Instruments', 'Amazon', 'Palo Alto Networks', 'GitLab', 'Airbnb', 'Tech Mahindra', 'Deloitte', 'ServiceNow'],
      answer: {
        summary: 'async def when you await async I/O; plain def runs in a threadpool.',
        blocks: [
          { type: 'compare',
            left: { title: 'async def', items: ['Awaits async I/O', 'Never put blocking calls inside'] },
            right: { title: 'def', items: ['Runs in a threadpool', 'Safe for blocking libraries'] } },
        ],
      },
    },
    {
      title: 'Why is NumPy faster than Python lists?',
      level: 'EASY', asked: 66, companies: ['Datadog', 'JPMorgan', 'EY', 'Razorpay', 'SAP', 'Twitter (X)', 'Airbnb', 'LinkedIn', 'Freshworks', 'Meesho', 'Walmart', 'MediaTek'],
      answer: {
        summary: 'Same-typed values in contiguous memory, with operations running in compiled C (vectorization).',
        blocks: [
          { type: 'tip', text: 'x = np.arange(1_000_000); y = x * 2 + 1 runs with no Python loop.' },
        ],
      },
    },
    {
      title: 'What is broadcasting?',
      level: 'MEDIUM', asked: 58, companies: ['Databricks', 'KPMG', 'Snowflake', 'MediaTek', 'Meta', 'Cognizant', 'PwC', 'Airtel', 'Persistent', 'IBM', 'Apple', 'LinkedIn', 'Stripe', 'Netflix', 'Tech Mahindra'],
      answer: {
        summary: 'NumPy\'s rule for combining arrays of different shapes by stretching size-1 dimensions, with no manual copying.',
        blocks: [
          { type: 'tip', text: 'A (3, 4) array plus a shape (4,) array gives shape (3, 4).' },
        ],
      },
    },
    {
      title: 'Compute cosine similarity between two embeddings.',
      level: 'MEDIUM', asked: 72, companies: ['Accenture', 'Shopify', 'LinkedIn', 'Barclays', 'Snap', 'Goldman Sachs', 'Siemens', 'Airbnb', 'PhonePe', 'Tesla', 'Honeywell', 'Zomato', 'Ola', 'Cognizant', 'GitHub'],
      answer: {
        summary: 'Dot product divided by the product of the norms.',
        blocks: [
          { type: 'tip', text: 'float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b))) after np.asarray on both inputs.' },
        ],
      },
    },
    {
      title: 'If Python can already handle arrays and calculations, why do we still use NumPy?',
      level: 'EASY', asked: 50, companies: ['Amazon', 'SAP', 'Meta', 'Swiggy', 'Siemens', 'Mphasis', 'HCL', 'Fortinet', 'Paytm', 'F5', 'Capgemini', 'GitLab', 'Infosys'],
      answer: {
        summary: 'It makes numerical computation much faster and more memory-efficient than lists.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Performance', text: 'Optimized low-level C code.' },
            { title: 'Memory', text: 'Arrays use less memory than lists.' },
            { title: 'Vectorization', text: 'Operate on whole arrays without explicit loops (a + b instead of zip).' },
            { title: 'N-dimensional data and math', text: 'Linear algebra, statistics and matrix operations built in.' },
          ] },
          { type: 'tip', text: 'Lists are general-purpose; arrays are specialized for numerical computing.' },
        ],
      },
    },
    {
      title: 'Find top-k most similar documents for a query (vectorized).',
      level: 'HARD', pro: true, asked: 64, companies: ['AMD', 'Datadog', 'Amazon', 'Accenture', 'Lenovo', 'Snowflake', 'Infosys', 'Databricks', 'IBM', 'Nokia', 'Stripe', 'Jio'],
      answer: {
        summary: 'Compute all cosine similarities in one matrix operation, select the top k in O(n) and sort only the winners.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Similarities', text: '(matrix @ query) / (norm of each row * norm of query)' },
            { title: 'Select top k', text: 'np.argpartition(-sims, k)[:k], O(n)' },
            { title: 'Sort winners', text: 'idx[np.argsort(-sims[idx])]' },
          ] },
        ],
      },
    },
    {
      title: 'What is the difference between a view and a copy in NumPy?',
      level: 'MEDIUM', asked: 46, companies: ['Cisco', 'Zoho', 'Oracle', 'Airbnb', 'TCS', 'Huawei', 'AMD', 'Mphasis', 'Atlassian', 'Swiggy', 'Goldman Sachs', 'HPE', 'Razorpay', 'Airtel', 'GitHub'],
      answer: {
        summary: 'Basic slicing returns a view; fancy or boolean indexing returns a copy.',
        blocks: [
          { type: 'compare',
            left: { title: 'View', items: ['Shares memory', 'Edits affect the original'] },
            right: { title: 'Copy', items: ['Independent memory', 'Use .copy() when you need independence'] } },
        ],
      },
    },
    {
      title: 'How do you handle missing data in Pandas?',
      level: 'EASY', asked: 60, companies: ['IBM', 'Capgemini', 'Nokia', 'Qualcomm', 'NetApp', 'AMD', 'Salesforce', 'Samsung', 'Adobe', 'Cloudflare', 'Paytm', 'Meta', 'Apple'],
      answer: {
        summary: 'Count, drop or fill missing values.',
        blocks: [
          { type: 'points', items: [
            'df.isna().sum() counts missing per column',
            'df.dropna(subset=["text"]) drops rows missing a column',
            'df["score"].fillna(df["score"].median()) fills with a statistic',
          ] },
        ],
      },
    },
    {
      title: 'groupby, merge, and apply: show each.',
      level: 'MEDIUM', asked: 62, companies: ['ServiceNow', 'Nokia', 'Adobe', 'Oracle', 'PwC', 'Dell', 'Zomato', 'TCS', 'Flipkart', 'Meta', 'Wipro', 'Bosch', 'Tesla', 'MediaTek'],
      answer: {
        summary: 'Aggregate, join and transform.',
        blocks: [
          { type: 'cards', items: [
            { title: 'groupby', text: 'df.groupby("model")["score"].agg(["mean", "std", "count"]).' },
            { title: 'merge', text: 'results.merge(meta, on="doc_id", how="left").' },
            { title: 'apply', text: 'df["text"].apply(lambda t: len(t.split())); prefer vectorized df["text"].str.split().str.len().' },
          ] },
        ],
      },
    },
    {
      title: 'loc vs iloc?',
      level: 'EASY', asked: 59, companies: ['LinkedIn', 'Huawei', 'Mphasis', 'PayPal', 'Barclays', 'Cloudflare', 'Microsoft', 'PwC', 'Juniper', 'Databricks', 'Arista', 'Visa', 'Twitter (X)', 'Salesforce'],
      answer: {
        summary: 'loc selects by label (and boolean masks); iloc selects by integer position.',
        blocks: [
          { type: 'tip', text: 'df.loc[df["score"] > 0.8, ["question", "score"]] versus df.iloc[:5, :2].' },
        ],
      },
    },
    {
      title: 'How do you read large CSV files efficiently?',
      level: 'MEDIUM', asked: 53, companies: ['VMware', 'Juniper', 'Fortinet', 'PhonePe', 'Tech Mahindra', 'Dropbox', 'Zoho', 'Cisco', 'Netflix', 'Apple', 'Broadcom', 'Capgemini', 'Lenovo'],
      answer: {
        summary: 'Read in chunks, load only needed columns, use smaller dtypes, and prefer Parquet.',
        blocks: [
          { type: 'tip', text: 'for chunk in pd.read_csv("big.csv", chunksize=100_000, usecols=["id", "text"]): process(chunk)' },
        ],
      },
    },
    {
      title: 'How do you call an LLM API from Python?',
      level: 'EASY', asked: 75, companies: ['Dell', 'Mphasis', 'Meesho', 'Nagarro', 'Fortinet', 'SAP', 'HCL', 'Shopify', 'Google', 'Akamai', 'Dropbox', 'Myntra', 'Microsoft', 'Deloitte', 'GitLab'],
      answer: {
        summary: 'Create a client, name a model, pass a list of messages and sampling parameters.',
        blocks: [
          { type: 'points', items: [
            'OpenAI(): reads OPENAI_API_KEY from the environment',
            'client.chat.completions.create(model=..., messages=[system, user], temperature=0.2)',
            'Read resp.choices[0].message.content',
            'Same pattern for the Anthropic and Gemini SDKs',
          ] },
        ],
      },
    },
    {
      title: 'How do you stream tokens?',
      level: 'MEDIUM', asked: 58, companies: ['Flipkart', 'Tesla', 'Walmart', 'Amazon', 'KPMG', 'Slack', 'Airbnb', 'Uber', 'Fortinet', 'MediaTek', 'Datadog', 'Jio', 'Paytm', 'Salesforce'],
      answer: {
        summary: 'Pass stream=True and print each chunk\'s delta as it arrives.',
        blocks: [
          { type: 'tip', text: 'for chunk in stream: delta = chunk.choices[0].delta.content; if delta: print(delta, end="", flush=True)' },
        ],
      },
    },
    {
      title: 'What are embeddings and how do you generate them?',
      level: 'EASY', asked: 68, companies: ['EY', 'Ericsson', 'PayPal', 'Paytm', 'AMD', 'Capgemini', 'TCS', 'HCL', 'Intel', 'Arista', 'F5', 'Broadcom', 'Samsung', 'Apple'],
      answer: {
        summary: 'Fixed-length vectors placing semantically similar text close together. Batch inputs to reduce latency and cost.',
        blocks: [
          { type: 'tip', text: 'client.embeddings.create(model="text-embedding-3-small", input=["cat", "kitten"]), then [d.embedding for d in res.data].' },
        ],
      },
    },
    {
      title: 'Explain a RAG pipeline end to end.',
      level: 'MEDIUM', asked: 85, companies: ['Twitter (X)', 'JPMorgan', 'Intel', 'MediaTek', 'Snowflake', 'Oracle', 'Honeywell', 'Qualcomm', 'Airtel', 'EY', 'VMware', 'Datadog', 'NetApp', 'Mphasis', 'Dell'],
      answer: {
        summary: 'Ingest documents into a vector DB, then retrieve and generate at query time. Evaluate retrieval and generation separately.',
        blocks: [
          { type: 'steps', title: 'Ingest', items: [
            { title: 'Load', text: 'Read documents' },
            { title: 'Chunk', text: 'Split into chunks' },
            { title: 'Embed and store', text: 'Save vectors in a vector DB' },
          ] },
          { type: 'steps', title: 'Query', items: [
            { title: 'Embed the question', text: 'Same model as ingestion' },
            { title: 'Retrieve top-k', text: 'Search the store' },
            { title: 'Build prompt', text: 'Context plus question, "answer using only the context"' },
            { title: 'Call LLM and return', text: 'Answer with sources' },
          ] },
        ],
      },
    },
    {
      title: 'How do you chunk text? What trade-offs matter?',
      level: 'MEDIUM', asked: 70, companies: ['Flipkart', 'IBM', 'Zoho', 'Meesho', 'PayPal', 'Accenture', 'Samsung', 'Oracle', 'Arista', 'Adobe', 'Uber', 'Swiggy', 'KPMG'],
      answer: {
        summary: 'Small chunks improve precision but lose context; large chunks keep context but dilute relevance and cost more tokens.',
        blocks: [
          { type: 'points', items: [
            'Overlap avoids cutting an idea in half',
            'Prefer splitting on structure (paragraphs, headings) over fixed characters',
            'Simple version: size 800, overlap 100, step = size - overlap',
          ] },
        ],
      },
    },
    {
      title: 'How does a vector database search work? Show a minimal FAISS example.',
      level: 'HARD', pro: true, asked: 60, companies: ['Capgemini', 'Nokia', 'Cisco', 'Deloitte', 'Palo Alto Networks', 'Huawei', 'F5', 'Google', 'HCL', 'Atlassian', 'NetApp', 'Airtel', 'Netflix', 'Meta', 'Apple'],
      answer: {
        summary: 'It finds nearest neighbours of the query vector; large stores use approximate indexes (HNSW, IVF) to trade a little recall for speed.',
        blocks: [
          { type: 'steps', title: 'Minimal FAISS', items: [
            { title: 'Prepare vectors', text: 'float32 array, faiss.normalize_L2(vecs) so inner product equals cosine' },
            { title: 'Build index', text: 'faiss.IndexFlatIP(384) then index.add(vecs)' },
            { title: 'Search', text: 'scores, ids = index.search(q, 5)' },
          ] },
        ],
      },
    },
    {
      title: 'How do you get reliable structured output from an LLM?',
      level: 'MEDIUM', asked: 65, companies: ['LinkedIn', 'Infosys', 'Dell', 'Airtel', 'Zoho', 'Broadcom', 'VMware', 'Arista', 'Morgan Stanley', 'Datadog', 'Ericsson', 'Capgemini', 'LTIMindtree', 'Red Hat'],
      answer: {
        summary: 'Use the provider\'s structured output or JSON-schema mode, validate with Pydantic, and retry with the error fed back.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Request JSON', text: 'Structured-output mode or "Return JSON only"' },
            { title: 'Validate', text: 'Answer.model_validate_json(raw)' },
            { title: 'Retry with the error', text: 'Append the ValidationError to the prompt; cap retries and raise at the end' },
          ] },
        ],
      },
    },
    {
      title: 'How does tool calling (function calling) work?',
      level: 'MEDIUM', asked: 76, companies: ['Oracle', 'Adobe', 'Airtel', 'F5', 'Intel', 'Morgan Stanley', 'Juniper', 'Huawei', 'ServiceNow', 'Fortinet', 'EY', 'Nokia', 'Tesla', 'Slack'],
      answer: {
        summary: 'You describe functions with a JSON schema; the model asks to call one; your code runs it and returns the result. An agent repeats this loop.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Describe tools', text: 'JSON schema for each function' },
            { title: 'Model requests a call', text: 'Returns tool_calls with arguments' },
            { title: 'Run it', text: 'Execute and append a tool message with tool_call_id' },
            { title: 'Repeat', text: 'Until no tool calls are requested' },
          ] },
          { type: 'tip', text: 'Always cap the loop (max_steps=5) and return a clear "max steps reached" message.' },
        ],
      },
    },
    {
      title: 'How do you count tokens and control cost?',
      level: 'EASY', asked: 56, companies: ['Myntra', 'Palo Alto Networks', 'PayPal', 'Infosys', 'NetApp', 'Zoho', 'Arista', 'Microsoft', 'Cloudflare', 'Nvidia', 'Airtel', 'Paytm', 'Dell'],
      answer: {
        summary: 'Count with tiktoken and reduce what you send.',
        blocks: [
          { type: 'points', items: [
            'enc = tiktoken.get_encoding("cl100k_base"); len(enc.encode(text))',
            'Cap max_tokens; trim or summarize history',
            'Cache repeated calls; batch embeddings',
            'Use a smaller model for easy steps',
          ] },
        ],
      },
    },
    {
      title: 'How do you evaluate a RAG system?',
      level: 'HARD', pro: true, asked: 69, companies: ['Paytm', 'Atlassian', 'Capgemini', 'LinkedIn', 'Ericsson', 'Flipkart', 'Cloudflare', 'IBM', 'VMware', 'NetApp', 'JPMorgan', 'PhonePe', 'Databricks'],
      answer: {
        summary: 'Evaluate retrieval and generation separately.',
        blocks: [
          { type: 'compare',
            left: { title: 'Retrieval', items: ['recall@k', 'precision@k', 'MRR'] },
            right: { title: 'Generation', items: ['Faithfulness (supported by context)', 'Answer relevance', 'Correctness against a labeled set'] } },
          { type: 'tip', text: 'LLM-as-judge works at scale but must be calibrated against human labels.' },
        ],
      },
    },
    {
      title: 'How do you reduce hallucinations in a RAG app?',
      level: 'MEDIUM', asked: 71, companies: ['Arista', 'Nokia', 'Cisco', 'Capgemini', 'Google', 'LinkedIn', 'Databricks', 'Ericsson', 'Palo Alto Networks', 'Microsoft', 'VMware', 'Lenovo'],
      answer: {
        summary: 'Improve retrieval, constrain the prompt and check faithfulness.',
        blocks: [
          { type: 'points', items: [
            'Better retrieval: hybrid search and reranking',
            'Instruct "answer only from context" and allow "I don\'t know"',
            'Low temperature; cite source chunks; run a faithfulness check',
            'Guard against prompt injection in retrieved text',
          ] },
        ],
      },
    },
    {
      title: 'What is hybrid search and reranking?',
      level: 'HARD', pro: true, asked: 62, companies: ['Zomato', 'Huawei', 'Microsoft', 'Tech Mahindra', 'VMware', 'Nvidia', 'Dell', 'Nokia', 'Ericsson', 'Atlassian', 'Amazon', 'HCL', 'NetApp'],
      answer: {
        summary: 'Hybrid search merges keyword (BM25) and vector results; a cross-encoder reranker rescoring the top 20 to 50 improves precision at extra latency.',
        blocks: [
          { type: 'tip', text: 'Reciprocal rank fusion: score(doc) = sum of 1 / (k + position) across ranked lists, k = 60, then sort by score.' },
        ],
      },
    },
    {
      title: 'How do you write tests with pytest?',
      level: 'EASY', asked: 58, companies: ['Amazon', 'Mphasis', 'Barclays', 'PwC', 'Jio', 'Wipro', 'F5', 'Twitter (X)', 'Deloitte', 'Swiggy', 'Netflix', 'Siemens', 'Fortinet', 'Broadcom', 'Freshworks'],
      answer: {
        summary: 'Name files test_*.py, use plain asserts, fixtures for setup and parametrize for many cases.',
        blocks: [
          { type: 'points', items: [
            '@pytest.fixture for reusable setup',
            '@pytest.mark.parametrize("size,expected", [...]) for multiple cases',
            'with pytest.raises(ValueError): to test errors',
          ] },
        ],
      },
    },
    {
      title: 'How do you test code that calls an LLM?',
      level: 'MEDIUM', asked: 61, companies: ['Tesla', 'Zoom', 'KPMG', 'Twitter (X)', 'Spotify', 'Jio', 'Accenture', 'Barclays', 'Goldman Sachs', 'Zoho', 'Meesho', 'Uber', 'Qualcomm'],
      answer: {
        summary: 'Never hit the real API in unit tests; mock the client.',
        blocks: [
          { type: 'points', items: [
            'Mocks make tests fast, free and deterministic',
            '@patch("app.rag.llm", return_value="Paris") and assert_called_once()',
            'Keep a small separate evaluation set for real model behaviour',
          ] },
        ],
      },
    },
    {
      title: 'Why use logging instead of print?',
      level: 'EASY', asked: 49, companies: ['Cognizant', 'Morgan Stanley', 'Dropbox', 'JPMorgan', 'Intel', 'Razorpay', 'Zoom', 'Mphasis', 'Lenovo', 'MongoDB', 'Twilio', 'Wipro'],
      answer: {
        summary: 'Levels, timestamps, handlers and per-module control.',
        blocks: [
          { type: 'points', items: [
            'Levels from DEBUG to ERROR; handlers for file and console',
            'log.exception() includes the traceback',
            'In LLM apps log latency, token counts and request IDs',
          ] },
        ],
      },
    },
    {
      title: 'Implement retries with exponential backoff and jitter.',
      level: 'HARD', pro: true, asked: 67, companies: ['NetApp', 'Zoom', 'MongoDB', 'Meta', 'LinkedIn', 'Red Hat', 'Flipkart', 'Airtel', 'Twitter (X)', 'Cisco', 'Zomato', 'Dell'],
      answer: {
        summary: 'Retry rate limits (429) and transient 5xx errors with growing, randomized delays; do not retry invalid requests.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Decorator with params', text: 'backoff(max_tries=5, base=1.0, retry_on=(Exception,))' },
            { title: 'Retry loop', text: 'Call the function; on a retryable error continue' },
            { title: 'Delay', text: 'time.sleep(base * 2 ** attempt + random.random())' },
            { title: 'Give up', text: 'Re-raise on the last attempt' },
          ] },
        ],
      },
    },
    {
      title: 'How do you cache LLM or embedding results?',
      level: 'MEDIUM', asked: 57, companies: ['Nokia', 'LinkedIn', 'IBM', 'NetApp', 'Google', 'Jio', 'Deloitte', 'Meta', 'Samsung', 'Palo Alto Networks', 'Intel', 'Goldman Sachs', 'Wipro', 'Nagarro', 'Huawei'],
      answer: {
        summary: 'Hash the input (plus model and params) and store the result in memory, disk or Redis.',
        blocks: [
          { type: 'points', items: [
            'Key = sha256(f"{model}:{text}")',
            'Return the stored JSON if the file exists; otherwise compute and save',
            'Embeddings of unchanged text should never be recomputed',
          ] },
        ],
      },
    },
    {
      title: 'What does a clean AI project structure look like?',
      level: 'EASY', asked: 54, companies: ['Myntra', 'Databricks', 'Intel', 'Mphasis', 'Ericsson', 'Jio', 'MediaTek', 'Atlassian', 'ServiceNow', 'Ola', 'Freshworks', 'Datadog', 'AMD', 'Meta'],
      answer: {
        summary: 'Separate API, RAG logic, schemas, config, tests and evals.',
        blocks: [
          { type: 'points', title: 'Layout', items: [
            'src/app/: api.py (routes), rag/ (ingest, retrieve, generate), schemas.py (Pydantic), config.py (settings from env)',
            'tests/ and evals/ (datasets plus scripts)',
            '.env.example, pyproject.toml or requirements.txt, README.md',
          ] },
          { type: 'tip', text: 'Keep config out of code, separate I/O from logic so it is testable, and pin dependency versions.' },
        ],
      },
    },
    {
      title: 'Two Sum: return indices of two numbers adding to a target.',
      level: 'EASY', asked: 90, companies: ['Barclays', 'EY', 'Ericsson', 'Flipkart', 'Broadcom', 'Walmart', 'Goldman Sachs', 'KPMG', 'Swiggy', 'Intel', 'Capgemini', 'Huawei', 'PayPal', 'MongoDB'],
      answer: {
        summary: 'One pass with a hash map. Time O(n), space O(n).',
        blocks: [
          { type: 'steps', items: [
            { title: 'Track seen values', text: 'seen = {value: index}' },
            { title: 'For each number', text: 'Check whether target - n is already in seen' },
            { title: 'Return', text: '[seen[target - n], i] on a hit; else store seen[n] = i' },
          ] },
        ],
      },
    },
    {
      title: 'Are two strings anagrams?',
      level: 'EASY', asked: 65, companies: ['Dell', 'Nokia', 'Nvidia', 'Mphasis', 'Barclays', 'Meesho', 'Cisco', 'Honeywell', 'Databricks', 'PwC', 'Intel', 'SAP'],
      answer: {
        summary: 'Compare character counts. Time O(n).',
        blocks: [
          { type: 'tip', text: 'from collections import Counter; return Counter(a) == Counter(b).' },
        ],
      },
    },
    {
      title: 'Group anagrams together.',
      level: 'MEDIUM', asked: 63, companies: ['AMD', 'Amazon', 'PayPal', 'Arista', 'Cisco', 'Salesforce', 'VMware', 'Infosys', 'Twitter (X)', 'Accenture', 'Huawei', 'Samsung', 'Zoho', 'LinkedIn'],
      answer: {
        summary: 'Use the sorted word as the dictionary key. Time O(n k log k).',
        blocks: [
          { type: 'tip', text: 'groups = defaultdict(list); groups["".join(sorted(w))].append(w); return list(groups.values()).' },
        ],
      },
    },
    {
      title: 'Valid parentheses.',
      level: 'EASY', asked: 78, companies: ['HCL', 'Microsoft', 'Swiggy', 'LTIMindtree', 'Ericsson', 'Tech Mahindra', 'ServiceNow', 'Intel', 'Jio', 'Lenovo', 'Airtel', 'Barclays'],
      answer: {
        summary: 'Use a stack. Time O(n).',
        blocks: [
          { type: 'steps', items: [
            { title: 'Map closers to openers', text: '")": "(", "]": "[", "}": "{"' },
            { title: 'On an opener', text: 'Push onto the stack' },
            { title: 'On a closer', text: 'Stack must be non-empty and its pop must match; otherwise return False' },
            { title: 'End', text: 'Valid only if the stack is empty' },
          ] },
        ],
      },
    },
    {
      title: 'First non-repeating character.',
      level: 'EASY', asked: 55, companies: ['KPMG', 'Salesforce', 'Intel', 'SAP', 'LinkedIn', 'PwC', 'Broadcom', 'Myntra', 'Accenture', 'Airbnb', 'Zoom', 'Amazon', 'Freshworks'],
      answer: {
        summary: 'Count characters, then scan for the first with count 1; return -1 if none.',
        blocks: [
          { type: 'tip', text: 'Counter(s), then for i, c in enumerate(s): if counts[c] == 1: return i.' },
        ],
      },
    },
    {
      title: 'Longest substring without repeating characters.',
      level: 'MEDIUM', asked: 82, companies: ['Barclays', 'Goldman Sachs', 'Stripe', 'Lenovo', 'PayPal', 'Samsung', 'Palo Alto Networks', 'Fortinet', 'PhonePe', 'Accenture', 'Snap', 'GitLab', 'Intel', 'Flipkart'],
      answer: {
        summary: 'Sliding window with last-seen index. Time O(n).',
        blocks: [
          { type: 'steps', items: [
            { title: 'Track last index', text: 'last = {char: index}, start = 0, best = 0' },
            { title: 'On a repeat inside the window', text: 'Move start to last[c] + 1' },
            { title: 'Update', text: 'last[c] = i and best = max(best, i - start + 1)' },
          ] },
        ],
      },
    },
    {
      title: 'Merge overlapping intervals.',
      level: 'MEDIUM', asked: 74, companies: ['Tesla', 'Oracle', 'Akamai', 'Jio', 'F5', 'MongoDB', 'Accenture', 'Snap', 'Texas Instruments', 'Tech Mahindra', 'Snowflake', 'PayPal', 'Barclays', 'Razorpay'],
      answer: {
        summary: 'Sort by start, then extend or append. Time O(n log n).',
        blocks: [
          { type: 'steps', items: [
            { title: 'Sort', text: 'sorted(intervals)' },
            { title: 'If it overlaps the last output interval', text: 's <= out[-1][1]: extend the end with max' },
            { title: 'Otherwise', text: 'Append a new interval' },
          ] },
        ],
      },
    },
    {
      title: 'Implement an LRU cache.',
      level: 'HARD', pro: true, asked: 80, companies: ['Netflix', 'SAP', 'TCS', 'Cloudflare', 'Palo Alto Networks', 'Morgan Stanley', 'Airbnb', 'Paytm', 'F5', 'Infosys', 'Persistent', 'Twilio', 'Akamai', 'Adobe', 'Cisco'],
      answer: {
        summary: 'OrderedDict keeps order; get and put are O(1). Very common in AI-engineer rounds (caching LLM responses).',
        blocks: [
          { type: 'steps', items: [
            { title: 'get', text: 'Return -1 if missing; otherwise move_to_end(key) and return the value' },
            { title: 'put', text: 'Set the value and move_to_end(key)' },
            { title: 'Evict', text: 'If len exceeds capacity, popitem(last=False) removes the least recently used' },
          ] },
        ],
      },
    },
    {
      title: 'Flatten an arbitrarily nested list.',
      level: 'MEDIUM', asked: 58, companies: ['Shopify', 'Barclays', 'Capgemini', 'Mphasis', 'Juniper', 'Samsung', 'LTIMindtree', 'PwC', 'KPMG', 'SAP', 'Bosch', 'Lenovo'],
      answer: {
        summary: 'A recursive generator using yield from.',
        blocks: [
          { type: 'tip', text: 'For each x: if isinstance(x, list): yield from flatten(x) else yield x. list(flatten([1, [2, [3, 4]], 5])) gives [1, 2, 3, 4, 5].' },
        ],
      },
    },
    {
      title: 'Top-k most frequent words.',
      level: 'EASY', asked: 60, companies: ['ServiceNow', 'Huawei', 'Zoho', 'Qualcomm', 'AMD', 'Nvidia', 'Akamai', 'Deloitte', 'Amazon', 'Capgemini', 'Zoom', 'Bosch', 'LinkedIn', 'Arista'],
      answer: {
        summary: 'Tokenize with a regex and use Counter.most_common, which uses a heap internally (roughly O(n log k)).',
        blocks: [
          { type: 'tip', text: 're.findall(r"[a-z\']+", text.lower()) then Counter(words).most_common(k).' },
        ],
      },
    },
    {
      title: 'list vs array module vs NumPy array?',
      level: 'EASY', asked: 34, companies: ['Amazon', 'Adobe', 'JPMorgan', 'ServiceNow', 'Netflix', 'Databricks', 'EY', 'Siemens', 'GitLab', 'Cloudflare', 'GitHub', 'Myntra', 'Swiggy'],
      answer: {
        summary: 'Lists hold any objects; array.array holds one primitive type compactly; NumPy adds vectorized math and n-dimensional shapes.',
        blocks: [
          { type: 'tip', text: 'Rapid-fire theory question.' },
        ],
      },
    },
    {
      title: 'What is __slots__?',
      level: 'MEDIUM', asked: 36, companies: ['LinkedIn', 'Nokia', 'Oracle', 'Freshworks', 'Atlassian', 'Dropbox', 'Lenovo', 'Salesforce', 'Samsung', 'Tech Mahindra', 'Stripe', 'NetApp', 'Jio', 'Meta'],
      answer: {
        summary: 'It fixes an object\'s attributes up front, removing the per-instance __dict__ and cutting memory.',
        blocks: [
          { type: 'tip', text: 'Rapid-fire theory question.' },
        ],
      },
    },
    {
      title: 'How does Python manage memory?',
      level: 'MEDIUM', asked: 45, companies: ['Meesho', 'Ola', 'Qualcomm', 'Paytm', 'Tesla', 'Juniper', 'Red Hat', 'HPE', 'Barclays', 'Akamai', 'Lenovo', 'Persistent', 'IBM', 'Zomato', 'Oracle'],
      answer: {
        summary: 'Reference counting frees objects at zero references; a cyclic garbage collector handles reference cycles.',
        blocks: [
          { type: 'tip', text: 'Rapid-fire theory question.' },
        ],
      },
    },
    {
      title: 'What is monkey patching?',
      level: 'EASY', asked: 31, companies: ['Intel', 'TCS', 'Airtel', 'Dropbox', 'Juniper', 'Snap', 'Dell', 'Arista', 'Morgan Stanley', 'Tesla', 'Jio', 'Cisco', 'Akamai', 'Zomato', 'Apple'],
      answer: {
        summary: 'Replacing attributes or functions at runtime. Acceptable mainly in tests (unittest.mock.patch), risky elsewhere.',
        blocks: [
          { type: 'tip', text: 'Rapid-fire theory question.' },
        ],
      },
    },
    {
      title: 'deque vs list for queues?',
      level: 'EASY', asked: 38, companies: ['Lenovo', 'Dropbox', 'Juniper', 'Myntra', 'Walmart', 'Akamai', 'Zoho', 'Stripe', 'Ola', 'Snowflake', 'MediaTek', 'Adobe', 'Texas Instruments'],
      answer: {
        summary: 'collections.deque pops from both ends in O(1); list.pop(0) is O(n).',
        blocks: [
          { type: 'tip', text: 'Rapid-fire theory question.' },
        ],
      },
    },
    {
      title: 'What are yield from and send()?',
      level: 'HARD', pro: true, asked: 29, companies: ['Ericsson', 'LinkedIn', 'ServiceNow', 'Oracle', 'Nvidia', 'Meta', 'Accenture', 'MediaTek', 'GitLab', 'Paytm', 'Nagarro', 'Akamai'],
      answer: {
        summary: 'yield from delegates to a sub-generator; send() pushes a value into a paused generator (the basis of old-style coroutines).',
        blocks: [
          { type: 'tip', text: 'Rapid-fire theory question.' },
        ],
      },
    },
    {
      title: 'What do __call__, __getitem__, __iter__ and __enter__ do?',
      level: 'MEDIUM', asked: 35, companies: ['Texas Instruments', 'Apple', 'Nokia', 'Atlassian', 'Dell', 'Intel', 'Airtel', 'Broadcom', 'Red Hat', 'Flipkart', 'ServiceNow', 'Razorpay'],
      answer: {
        summary: 'They make objects callable like functions, indexable (obj[i]), iterable, and usable in with blocks.',
        blocks: [
          { type: 'tip', text: 'Rapid-fire theory question.' },
        ],
      },
    },
    {
      title: 'Why is x in list slower than x in set?',
      level: 'EASY', asked: 48, companies: ['Airtel', 'Cognizant', 'Juniper', 'Capgemini', 'Apple', 'IBM', 'Dell', 'Barclays', 'Databricks', 'Razorpay', 'Salesforce', 'Datadog'],
      answer: {
        summary: 'A list scans every element (O(n)); a set hashes the value and jumps to it (O(1) on average).',
        blocks: [
          { type: 'tip', text: 'Rapid-fire theory question.' },
        ],
      },
    },
    {
      title: 'What is a race condition?',
      level: 'MEDIUM', asked: 41, companies: ['GitHub', 'Palo Alto Networks', 'Databricks', 'F5', 'Barclays', 'Salesforce', 'Cognizant', 'Ola', 'Spotify', 'Zomato', 'Samsung', 'Apple', 'JPMorgan', 'AMD'],
      answer: {
        summary: 'Two threads read and modify shared state in an unpredictable order.',
        blocks: [
          { type: 'tip', text: 'Prevent with a threading.Lock, or avoid shared mutable state. Rapid-fire theory question.' },
        ],
      },
    },
  ],
};