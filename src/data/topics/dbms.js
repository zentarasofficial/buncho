// Topic: DBMS (Core category). Import it in ../question-data.js
// Question format: see the template at the top of ../question-data.js
// `level`, `asked` (% of interviews) and `pro` come straight from the PDF. `asked` is omitted where the PDF gives no figure.
// `companies` is empty because the PDF does not list any. Fill it in if you have the data.

export const dbms = {
  name: 'DBMS',
  slug: 'dbms',
  questions: [
    {
      title: 'What is DBMS?',
      level: 'EASY',
      asked: 58,
      companies: [],
      answer: {
        summary: 'A Database Management System is software used to store, manage, retrieve, update and organise data efficiently.',
        blocks: [{ type: 'points', title: 'Examples', items: ['MySQL', 'PostgreSQL', 'Oracle', 'SQLite'] }],
      },
    },
    {
      title: 'What is a database?',
      level: 'EASY',
      asked: 58,
      companies: [],
      answer: {
        summary: 'A database is an organised collection of related data that can be accessed, managed and updated efficiently.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Database', items: ['The organised collection of data itself'] },
            right: { title: 'DBMS', items: ['The software used to store, manage and interact with that data'] },
          },
          { type: 'tip', text: 'Example: a college database holding student details, marks, attendance and fees.' },
        ],
      },
    },
    {
      title: 'What is RDBMS?',
      level: 'EASY',
      asked: 33,
      companies: [],
      answer: {
        summary: 'A Relational DBMS stores data in tables of rows and columns and establishes relationships between tables.',
        blocks: [{ type: 'points', title: 'Examples', items: ['MySQL', 'PostgreSQL', 'Oracle'] }],
      },
    },
    {
      title: 'What is the difference between DBMS and RDBMS?',
      level: 'EASY',
      asked: 67,
      companies: [],
      answer: {
        summary: 'An RDBMS is a DBMS built on the relational model: tables, keys and full ACID guarantees.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'DBMS', items: ['General database management system', 'May use different data models', 'Relationships not necessarily enforced through keys', 'Basic security; does not enforce strict ACID'] },
            right: { title: 'RDBMS', items: ['Relational database management system', 'Uses relational tables', 'Supports relationships through keys', 'High security with granular permissions and full ACID compliance'] },
          },
        ],
      },
    },
    {
      title: 'What is SQL?',
      level: 'EASY',
      asked: 51,
      companies: [],
      answer: {
        summary: 'Structured Query Language is used to communicate with relational databases.',
        blocks: [{ type: 'points', title: 'It lets us', items: ['Create tables', 'Insert data', 'Retrieve data', 'Update records', 'Delete records'] }],
      },
    },
    {
      title: 'What is a table?',
      level: 'EASY',
      asked: 23,
      companies: [],
      answer: {
        summary: 'A table is a collection of related data organised into rows and columns.',
        blocks: [],
      },
    },
    {
      title: 'What are rows and columns?',
      level: 'EASY',
      asked: 21,
      companies: [],
      answer: {
        summary: 'A row is a single record; a column is an attribute or field of the table.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Row', items: ['A single record', 'Example: 1, Rahul, 21'] },
            right: { title: 'Column', items: ['An attribute or field', 'Example: ID, Name, Age'] },
          },
        ],
      },
    },
    {
      title: 'What is a schema?',
      level: 'EASY',
      asked: 44,
      companies: [],
      answer: {
        summary: 'A schema is the logical structure, or blueprint, of a database.',
        blocks: [{ type: 'points', title: 'It defines', items: ['Tables and columns', 'Data types', 'Relationships', 'Constraints'] }],
      },
    },
    {
      title: 'What is an instance?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'An instance is the actual data stored in a database at a particular moment.',
        blocks: [{ type: 'tip', text: 'Schema is the blueprint and stays mostly fixed. Instance is the content and changes with every insert, update or delete.' }],
      },
    },
    {
      title: 'What is metadata?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'Metadata means data about data.',
        blocks: [{ type: 'points', title: 'Examples', items: ['Column names', 'Data types', 'Table definitions', 'Constraints'] }],
      },
    },
    {
      title: 'What are DDL, DML, DCL and TCL?',
      level: 'EASY',
      asked: 31,
      companies: [],
      answer: {
        summary: 'Four categories of SQL commands: define structure, modify data, manage permissions and control transactions.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'DDL (Data Definition)', text: 'CREATE builds objects. ALTER modifies them. DROP deletes objects and their data. TRUNCATE removes all rows but keeps the structure. RENAME renames an object.' },
              { title: 'DML (Data Manipulation)', text: 'INSERT adds rows. UPDATE modifies values. DELETE removes specific rows. SELECT retrieves data (often classified as DQL).' },
              { title: 'DCL (Data Control)', text: 'GRANT gives permissions to users or roles. REVOKE removes them.' },
              { title: 'TCL (Transaction Control)', text: 'COMMIT saves changes permanently. ROLLBACK reverts uncommitted changes. SAVEPOINT sets a marker for partial rollback.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the logical order of execution of a SELECT query?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'SQL is not executed in the order it is written.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'FROM / JOIN', text: 'Pick the tables and combine them' },
              { title: 'WHERE', text: 'Filter rows' },
              { title: 'GROUP BY', text: 'Group rows' },
              { title: 'HAVING', text: 'Filter groups' },
              { title: 'SELECT', text: 'Compute the output columns' },
              { title: 'DISTINCT', text: 'Remove duplicate rows' },
              { title: 'ORDER BY', text: 'Sort the result' },
              { title: 'LIMIT / OFFSET', text: 'Trim the result' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is a Primary Key?',
      level: 'EASY',
      asked: 83,
      companies: [],
      answer: {
        summary: 'A primary key uniquely identifies each record in a table.',
        blocks: [
          { type: 'points', title: 'Properties', items: ['Must be unique', 'Cannot contain NULL', 'Only one primary key constraint per table (it may span multiple columns)', 'Example: Student_ID'] },
        ],
      },
    },
    {
      title: 'What is a Foreign Key?',
      level: 'EASY',
      asked: 71,
      companies: [],
      answer: {
        summary: 'A foreign key is a column or group of columns that references a candidate key, usually the primary key of another table.',
        blocks: [],
      },
    },
    {
      title: 'What is a Candidate Key?',
      level: 'EASY',
      asked: 44,
      companies: [],
      answer: {
        summary: 'A candidate key is a minimal set of attributes that can uniquely identify a record.',
        blocks: [{ type: 'tip', text: 'If both Student_ID and Email are unique, either one could be a candidate key.' }],
      },
    },
    {
      title: 'What is a Super Key?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'A super key is any set of one or more attributes that uniquely identifies a record. It does not have to be minimal.',
        blocks: [{ type: 'points', title: 'Examples', items: ['Student_ID', 'Student_ID + Name', 'Student_ID + Email'] }],
      },
    },
    {
      title: 'What is an Alternate Key?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'A candidate key that is not selected as the primary key is called an alternate key.',
        blocks: [],
      },
    },
    {
      title: 'What is a Composite Key?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'A key formed using two or more columns to uniquely identify a record.',
        blocks: [],
      },
    },
    {
      title: 'What is the difference between Primary Key and Unique Key?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'Both enforce uniqueness, but a table has one primary key and can have many unique keys.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Primary Key', items: ['Uniquely identifies each record', 'Cannot contain NULL', 'One primary key constraint per table', 'Can be composite'] },
            right: { title: 'Unique Key', items: ['Prevents duplicate values in a column', 'Allows NULL (handling depends on the DBMS)', 'Multiple unique constraints possible', 'Can be composite'] },
          },
        ],
      },
    },
    {
      title: 'What is a Natural Key?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'A natural key is an attribute with real-world meaning that can uniquely identify a record, such as a properly validated national ID number.',
        blocks: [],
      },
    },
    {
      title: 'What is a Surrogate Key?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'A surrogate key is an artificially generated identifier with no business meaning, such as an auto-incrementing student ID.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Natural key', items: ['Has real-world meaning', 'Example: validated national ID'] },
            right: { title: 'Surrogate key', items: ['Generated, no business meaning', 'Example: auto-increment ID'] },
          },
        ],
      },
    },
    {
      title: 'What is Referential Integrity?',
      level: 'EASY',
      pro: true,
      companies: [],
      answer: {
        summary: 'A rule that keeps relationships between tables valid and consistent.',
        blocks: [
          { type: 'tip', text: 'Every foreign key value in a child table must either match an existing primary key value in the parent table or be NULL.' },
        ],
      },
    },
    {
      title: 'What is the difference between DELETE, DROP and TRUNCATE?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'They remove different amounts: some rows, all rows, or the whole table.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'DELETE', text: 'Deletes selected rows, or all rows.' },
              { title: 'TRUNCATE', text: 'Removes all rows but keeps the table structure.' },
              { title: 'DROP', text: 'Removes the entire table (structure and data).' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between WHERE and HAVING?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY.',
        blocks: [
          {
            type: 'points',
            title: 'Example',
            items: [
              'SELECT department, COUNT(*) FROM employees',
              'WHERE salary > 30000',
              'GROUP BY department',
              'HAVING COUNT(*) > 5;',
            ],
          },
        ],
      },
    },
    {
      title: 'What is GROUP BY?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'GROUP BY groups rows that have the same values in the specified columns, often used with aggregate functions.',
        blocks: [{ type: 'points', title: 'Example', items: ['SELECT department, COUNT(*) FROM employees GROUP BY department;'] }],
      },
    },
    {
      title: 'What are aggregate functions?',
      level: 'EASY',
      asked: 59,
      companies: [],
      answer: {
        summary: 'Aggregate functions perform a calculation on multiple rows and return a single result per group or for the whole result.',
        blocks: [{ type: 'points', title: 'Examples', items: ['COUNT()', 'SUM()', 'AVG()', 'MIN()', 'MAX()'] }],
      },
    },
    {
      title: 'What is DISTINCT?',
      level: 'EASY',
      asked: 33,
      companies: [],
      answer: {
        summary: 'DISTINCT removes duplicate rows from the selected result.',
        blocks: [{ type: 'points', title: 'Example', items: ['SELECT DISTINCT department FROM employees;'] }],
      },
    },
    {
      title: 'What is ORDER BY?',
      level: 'EASY',
      asked: 21,
      companies: [],
      answer: {
        summary: 'ORDER BY sorts the query result in ascending or descending order.',
        blocks: [{ type: 'points', title: 'Example', items: ['SELECT * FROM employees ORDER BY salary DESC;'] }],
      },
    },
    {
      title: 'What is the difference between COUNT(*) and COUNT(column)?',
      level: 'EASY',
      pro: true,
      asked: 48,
      companies: [],
      answer: {
        summary: 'COUNT(*) counts all rows. COUNT(column) counts only the non-NULL values in that column.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'COUNT(*)', items: ['Counts every row', 'NULLs do not matter'] },
            right: { title: 'COUNT(column)', items: ['Counts non-NULL values only', 'Skips rows where the column is NULL'] },
          },
        ],
      },
    },
    {
      title: 'What is NULL in SQL?',
      level: 'EASY',
      asked: 18,
      companies: [],
      answer: {
        summary: 'NULL represents missing, unknown or unavailable information. It is not zero and not an empty string.',
        blocks: [
          { type: 'points', title: 'Checking for NULL', items: ['Right: SELECT * FROM employees WHERE salary IS NULL;', 'Wrong: WHERE salary = NULL'] },
        ],
      },
    },
    {
      title: 'What is the LIKE operator?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'LIKE is used for pattern matching.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: '%', text: 'Zero or more characters.' },
              { title: '_', text: 'Exactly one character.' },
            ],
          },
          { type: 'tip', text: "Example: SELECT * FROM employees WHERE name LIKE 'A%'; finds names starting with A." },
        ],
      },
    },
    {
      title: 'What are the different types of SQL joins?',
      level: 'MEDIUM',
      asked: 77,
      companies: [],
      answer: {
        summary: 'A JOIN combines rows from two or more tables based on a related column.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'INNER JOIN', text: 'Returns only matching rows from both tables.' },
              { title: 'LEFT JOIN', text: 'All rows from the left table plus matches from the right; right-side columns are NULL when there is no match.' },
              { title: 'RIGHT JOIN', text: 'All rows from the right table plus matches from the left.' },
              { title: 'FULL OUTER JOIN', text: 'All matching and non-matching rows from both tables, filling missing sides with NULL.' },
              { title: 'CROSS JOIN', text: 'Cartesian product. 3 rows × 4 rows = 12 rows.' },
              { title: 'SELF JOIN', text: 'A table joined with itself, e.g. employees and their managers.' },
            ],
          },
          {
            type: 'points',
            title: 'Example: Employees (Aman 10, Rahul 20, Ritesh 30, Karan 10) and Departments (10 IT, 20 HR, 40 Sales)',
            items: [
              'INNER JOIN on Dept_ID: Aman IT, Rahul HR, Karan IT',
              'LEFT JOIN: the above, plus Ritesh with NULL department',
              'RIGHT JOIN: the inner rows, plus Sales with NULL employee',
              'SELECT e.Name, d.Department FROM Employees e INNER JOIN Departments d ON e.Dept_ID = d.Dept_ID;',
              'Self join: SELECT e.Name AS Employee, m.Name AS Manager FROM Employees e LEFT JOIN Employees m ON e.Manager_ID = m.ID;',
            ],
          },
        ],
      },
    },
    {
      title: 'What is normalization?',
      level: 'MEDIUM',
      asked: 58,
      companies: [],
      answer: {
        summary: 'Normalization is organising data to reduce redundancy and avoid insertion, deletion and update anomalies.',
        blocks: [
          { type: 'points', title: 'Why we need it', items: ['Reduces duplicate data', 'Prevents data inconsistency', 'Improves data organisation', 'Avoids insertion, deletion and update anomalies'] },
        ],
      },
    },
    {
      title: 'What are database anomalies?',
      level: 'MEDIUM',
      asked: 59,
      companies: [],
      answer: {
        summary: 'Anomalies are inconsistencies or unexpected behaviour during insert, update or delete, usually caused by poor design, redundancy or missing normalization.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Insertion anomaly', text: 'You cannot add data because it needs other unrelated information. E.g. adding a new course (Power BI) to a Student_Course table forces you to supply a student that does not exist yet.' },
              { title: 'Update anomaly', text: 'Duplicated data is changed in some rows but not others. E.g. an instructor’s name stored in 50 rows is updated in only 49, so two instructors show for one course.' },
              { title: 'Deletion anomaly', text: 'Deleting one record removes other useful information. E.g. deleting the last student of a class also erases the course itself.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is 1NF (First Normal Form)?',
      level: 'MEDIUM',
      asked: 81,
      companies: [],
      answer: {
        summary: 'Every cell holds a single atomic value, with no repeating groups or multi-valued attributes.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Violates 1NF', items: ['1 | Java, Python', '2 | SQL, C++'] },
            right: { title: 'In 1NF', items: ['1 | Java', '1 | Python', '2 | SQL', '2 | C++'] },
          },
        ],
      },
    },
    {
      title: 'What is 2NF (Second Normal Form)?',
      level: 'MEDIUM',
      asked: 74,
      companies: [],
      answer: {
        summary: 'The table is in 1NF and has no partial dependency: every non-key attribute depends on the whole candidate key, not just part of it.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Before (violates 2NF)', items: ['Table: Student_ID + Course_ID (PK), Student_Name, Course_Title, Grade', 'Student_Name depends only on Student_ID', 'Course_Title depends only on Course_ID', 'Only Grade depends on both', 'Anomalies: renaming a student touches many rows; cannot add a course until someone enrols'] },
            right: { title: 'After (3 tables)', items: ['Students(Student_ID PK, Student_Name)', 'Courses(Course_ID PK, Course_Title)', 'Enrollments(Student_ID, Course_ID composite PK, Grade)'] },
          },
          { type: 'tip', text: 'Fix: move columns that depend on part of the key into their own tables.' },
        ],
      },
    },
    {
      title: 'What is 3NF (Third Normal Form)?',
      level: 'MEDIUM',
      asked: 55,
      companies: [],
      answer: {
        summary: 'The table is in 2NF and has no transitive dependency: every non-key attribute depends directly on the primary key, not on another non-key attribute.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Before (violates 3NF)', items: ['Courses(Course_ID PK, Course_Title, Instructor_Name, Instructor_Office)', 'Course_ID → Instructor_Name → Instructor_Office (transitive)', 'Update anomaly: Dr. Sharma moves, many rows change', 'Delete anomaly: deleting Prof. Verma’s courses loses his office'] },
            right: { title: 'After (2 tables)', items: ['Courses(Course_ID PK, Course_Title, Instructor_Name FK)', 'Instructors(Instructor_Name PK, Instructor_Office)'] },
          },
          { type: 'tip', text: 'Fix: move the transitively dependent columns into a separate table keyed by the determining column.' },
        ],
      },
    },
    {
      title: 'What is BCNF (Boyce-Codd Normal Form)?',
      level: 'MEDIUM',
      asked: 44,
      companies: [],
      answer: {
        summary: 'A stronger version of 3NF: for every non-trivial functional dependency X → Y, X must be a superkey.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'In 3NF but violates BCNF', items: ['Table: Student_ID + Subject (PK), Professor', 'Passes 3NF: Subject is part of the candidate key, so no partial or transitive dependency on non-prime attributes', 'Fails BCNF: Professor → Subject, but Professor is not a superkey', 'Deleting student 103’s SQL row erases the fact that Dr. Rao teaches SQL'] },
            right: { title: 'After BCNF (2 tables)', items: ['Professor_Subject(Professor PK, Subject)', 'Student_Professor(Student_ID, Professor composite PK)'] },
          },
        ],
      },
    },
    {
      title: 'What is the difference between 2NF and 3NF?',
      level: 'MEDIUM',
      companies: [],
      answer: {
        summary: '2NF removes partial dependencies; 3NF removes transitive dependencies.',
        blocks: [
          {
            type: 'compare',
            left: { title: '2NF', items: ['Removes partial dependency', 'Must satisfy 1NF', 'Focuses on composite keys'] },
            right: { title: '3NF', items: ['Removes transitive dependency', 'Must satisfy 2NF', 'Focuses on non-key dependencies'] },
          },
        ],
      },
    },
    {
      title: 'What is denormalization?',
      level: 'EASY',
      asked: 21,
      companies: [],
      answer: {
        summary: 'Intentionally adding redundancy to a database to improve read performance in certain workloads.',
        blocks: [{ type: 'tip', text: 'Example: storing the department name alongside employee records to avoid repeatedly joining tables.' }],
      },
    },
    {
      title: 'What is a transaction?',
      level: 'MEDIUM',
      asked: 80,
      companies: [],
      answer: {
        summary: 'A logical unit of database operations that must be executed as a single unit.',
        blocks: [
          {
            type: 'steps',
            title: 'Example: transfer ₹1,000 from Account A to Account B',
            items: [
              { title: 'Deduct', text: '₹1,000 from Account A' },
              { title: 'Add', text: '₹1,000 to Account B' },
            ],
          },
          { type: 'tip', text: 'Both operations should succeed together, or neither should.' },
        ],
      },
    },
    {
      title: 'What are ACID properties?',
      level: 'EASY',
      asked: 74,
      companies: [],
      answer: {
        summary: 'Atomicity, Consistency, Isolation and Durability: four rules that keep transactions accurate through errors, power failures and heavy concurrent traffic.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Atomicity: all or nothing', text: 'Every operation succeeds together or the whole transaction rolls back. If a ₹500 transfer deducts from A but crashes before crediting B, the deduction is cancelled.' },
              { title: 'Consistency: valid state to valid state', text: 'A transaction must follow all rules and constraints. If negative balances are forbidden, an over-withdrawal is rejected.' },
              { title: 'Isolation: no interference', text: 'Concurrent transactions cannot see each other’s unfinished changes.' },
              { title: 'Durability: permanent', text: 'Once committed, changes are saved to non-volatile storage such as a hard drive or SSD.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is COMMIT?',
      level: 'EASY',
      asked: 28,
      companies: [],
      answer: {
        summary: 'COMMIT permanently saves the changes made by a transaction.',
        blocks: [{ type: 'points', title: 'Example', items: ['BEGIN;', 'UPDATE Accounts SET balance = balance - 1000 WHERE account_id = 1;', 'COMMIT;'] }],
      },
    },
    {
      title: 'What is ROLLBACK?',
      level: 'EASY',
      asked: 17,
      companies: [],
      answer: {
        summary: 'ROLLBACK reverses the uncommitted changes in the current transaction.',
        blocks: [{ type: 'points', title: 'Example', items: ['BEGIN;', 'UPDATE Accounts SET balance = balance - 1000 WHERE account_id = 1;', 'ROLLBACK;'] }],
      },
    },
    {
      title: 'What is SAVEPOINT?',
      level: 'EASY',
      asked: 25,
      companies: [],
      answer: {
        summary: 'A point inside a transaction you can roll back to without cancelling the whole transaction.',
        blocks: [
          {
            type: 'points',
            title: 'Example',
            items: [
              'BEGIN;',
              'UPDATE Accounts SET balance = balance - 1000 WHERE account_id = 1;',
              'SAVEPOINT sp1;',
              'UPDATE Accounts SET balance = balance + 1000 WHERE account_id = 2;',
              'ROLLBACK TO SAVEPOINT sp1;  -- undoes only the second update',
              'COMMIT;',
            ],
          },
        ],
      },
    },
    {
      title: 'What are transaction states?',
      level: 'EASY',
      asked: 39,
      companies: [],
      answer: {
        summary: 'The stages a transaction passes through, from start until it is saved permanently or cancelled.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Active', text: 'Initial state while executing reads and writes. On error it drops to Failed' },
              { title: 'Partially Committed', text: 'After the final operation; results exist only in temporary memory' },
              { title: 'Committed', text: 'Changes safely written to permanent storage; cannot be undone by rollback' },
              { title: 'Failed', text: 'A crash, outage or rule violation occurred; no further operations proceed' },
              { title: 'Aborted', text: 'The DBMS uses undo logs to roll back changes; the transaction is then killed or restarted' },
              { title: 'Terminated', text: 'Final stage; the transaction has finished and left the system' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is concurrency control?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'The techniques a DBMS uses to manage many simultaneous transactions so they do not interfere with each other or corrupt data.',
        blocks: [{ type: 'tip', text: 'Its main goal is to enforce the Isolation property of ACID while keeping the database fast for thousands of users.' }],
      },
    },
    {
      title: 'What is a dirty read?',
      level: 'MEDIUM',
      companies: [],
      answer: {
        summary: 'Reading data another running transaction has modified but not yet committed.',
        blocks: [{ type: 'tip', text: 'If the other transaction rolls back, you are left holding “dirty” data that never actually existed in the database.' }],
      },
    },
    {
      title: 'What is a phantom read?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'Repeating a query returns a different set of rows because another transaction inserted or deleted matching rows.',
        blocks: [],
      },
    },
    {
      title: 'What are isolation levels?',
      level: 'EASY',
      pro: true,
      companies: [],
      answer: {
        summary: 'Settings that control how and when changes made by one transaction become visible to other concurrent transactions.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Read Uncommitted', text: 'Lowest isolation; dirty reads possible.' },
              { title: 'Read Committed', text: 'Prevents dirty reads.' },
              { title: 'Repeatable Read', text: 'Prevents dirty and non-repeatable reads.' },
              { title: 'Serializable', text: 'Strongest standard isolation level.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is an index?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'A data structure that speeds up retrieval by letting the database jump directly to matching rows instead of scanning every row, like the index of a book.',
        blocks: [{ type: 'points', title: 'Example', items: ['CREATE INDEX idx_employee_name ON Employees(Name);'] }],
      },
    },
    {
      title: 'Why do we use indexes?',
      level: 'EASY',
      pro: true,
      asked: 48,
      companies: [],
      answer: {
        summary: 'Indexes make reads faster at the cost of storage and slower writes.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Benefits', items: ['Faster searching', 'Faster filtering', 'Improved join performance in suitable queries', 'Faster sorting in suitable cases'] },
            right: { title: 'Disadvantages', items: ['Extra storage', 'Can slow INSERT, UPDATE and DELETE because indexes may need updating too'] },
          },
        ],
      },
    },
    {
      title: 'What is the difference between an index and a primary key?',
      level: 'EASY',
      asked: 48,
      companies: [],
      answer: {
        summary: 'An index speeds up lookups; a primary key uniquely identifies records. They are related, but not the same thing.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Index', items: ['Data structure that speeds up retrieval', 'Lets the database jump to matching rows instead of scanning'] },
            right: { title: 'Primary key', items: ['Uniquely identifies each record', 'Many DBMSs automatically create an index to enforce it'] },
          },
        ],
      },
    },
    {
      title: 'What is a View?',
      level: 'MEDIUM',
      pro: true,
      companies: [],
      answer: {
        summary: 'A view is a virtual table based on the result of a SQL query.',
        blocks: [
          { type: 'points', title: 'Advantages', items: ['Simplifies complex queries', 'Can restrict access to selected columns or rows', 'Provides an abstraction over underlying tables'] },
          { type: 'points', title: 'Example', items: ['CREATE VIEW IT_Employees AS SELECT * FROM Employees WHERE Dept_ID = 10;'] },
        ],
      },
    },
    {
      title: 'What is deadlock in DBMS?',
      level: 'MEDIUM',
      asked: 67,
      companies: [],
      answer: {
        summary: 'Two or more transactions wait indefinitely for resources locked by one another.',
        blocks: [
          {
            type: 'steps',
            title: 'Example',
            items: [
              { title: 'T1', text: 'Locks resource A, then waits for B' },
              { title: 'T2', text: 'Locks resource B, then waits for A' },
              { title: 'Result', text: 'Neither can proceed' },
            ],
          },
        ],
      },
    },
    {
      title: 'What are the four necessary conditions for deadlock?',
      level: 'MEDIUM',
      asked: 61,
      companies: [],
      answer: {
        summary: 'All four must hold at the same time for a deadlock to occur.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Mutual Exclusion', text: 'A resource can be held by only one transaction at a time.' },
              { title: 'Hold and Wait', text: 'A transaction holds one resource while waiting for another.' },
              { title: 'No Preemption', text: 'Resources cannot be forcibly taken away.' },
              { title: 'Circular Wait', text: 'Transactions form a circular chain of waiting.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What are deadlock prevention techniques?',
      level: 'MEDIUM',
      asked: 67,
      companies: [],
      answer: {
        summary: 'Prevent deadlock by breaking at least one of its four necessary conditions.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Eliminate Mutual Exclusion', text: 'Make resources shareable whenever possible so tasks can access them simultaneously.' },
              { title: 'Eliminate Hold and Wait', text: 'Request all resources up front, or release everything held before asking for more.' },
              { title: 'Allow Preemption', text: 'If a process holding resources requests a busy one, forcibly take its current resources and add them to a waiting list.' },
              { title: 'Eliminate Circular Wait', text: 'Give resources a strict order and require requests in increasing order, which prevents waiting loops.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is a database lock?',
      level: 'MEDIUM',
      asked: 49,
      companies: [],
      answer: {
        summary: 'A concurrency control mechanism that restricts access to resources (rows, pages, tables) when multiple transactions run at once.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Shared lock (S)', text: 'For reads (SELECT). Many transactions can hold it together, but nobody can modify the data until all shared locks are released.' },
              { title: 'Exclusive lock (X)', text: 'For writes (INSERT, UPDATE, DELETE). Only one holder at a time; blocks all other reads and writes until it finishes.' },
              { title: 'Update lock (U)', text: 'For reading with intent to update later. Prevents deadlocks when two transactions hold shared locks and both try to upgrade to exclusive.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is NoSQL?',
      level: 'EASY',
      asked: 43,
      companies: [],
      answer: {
        summary: 'Non-relational databases that store and retrieve data in flexible formats rather than rigid tables of rows and columns.',
        blocks: [
          { type: 'points', title: 'Main types', items: ['Document databases', 'Key-value stores', 'Graph databases', 'Wide-column stores'] },
          { type: 'points', title: 'Examples', items: ['MongoDB (document)', 'Redis (key-value)', 'Cassandra (wide-column)'] },
        ],
      },
    },
    {
      title: 'What is the difference between SQL and NoSQL?',
      level: 'EASY',
      asked: 33,
      companies: [],
      answer: {
        summary: 'SQL databases are relational with fixed schemas; NoSQL databases are non-relational with flexible data models.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'SQL', items: ['Relational', 'Structured schemas', 'Tables and relations', 'SQL query language'] },
            right: { title: 'NoSQL', items: ['Non-relational', 'Flexible data models', 'Documents, key-value, graphs', 'Query mechanism varies by database'] },
          },
        ],
      },
    },
    {
      title: 'What is the CAP theorem?',
      level: 'MEDIUM',
      pro: true,
      asked: 45,
      companies: [],
      answer: {
        summary: 'A distributed database can guarantee at most two of Consistency, Availability and Partition tolerance at the same time, especially when a network failure splits the system.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Consistency', text: 'Every read sees the latest write.' },
              { title: 'Availability', text: 'Every request gets a response.' },
              { title: 'Partition tolerance', text: 'The system keeps working despite network splits.' },
            ],
          },
          { type: 'tip', text: 'In practice partitions happen, so the real choice during a partition is consistency vs availability.' },
        ],
      },
    },
    {
      title: 'What is data redundancy?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'The same piece of data is stored in two or more places, which can cause inconsistency and waste storage.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Problems', items: ['Data inconsistency: a phone number updated in three rows but missed in a fourth', 'Update anomalies: every duplicate must be found and rewritten, with risk of partial updates'] },
            right: { title: 'How databases manage it', items: ['Normalization: remove unintentional redundancy', 'Denormalization: add controlled redundancy', 'Replication: sync identical copies across servers for backup and disaster recovery'] },
          },
        ],
      },
    },
    {
      title: 'What is data integrity?',
      level: 'MEDIUM',
      asked: 47,
      companies: [],
      answer: {
        summary: 'Maintaining the accuracy, consistency and reliability of data throughout its lifecycle.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Entity integrity', text: 'Every row represents a unique entity and cannot be duplicated or left empty.' },
              { title: 'Referential integrity', text: 'Relationships between tables stay valid, so child records never point to missing parent records.' },
              { title: 'Domain integrity', text: 'All values in a column fall within an allowed format, data type or range.' },
            ],
          },
          { type: 'tip', text: 'An entity is a distinct real-world object, person, place, event or concept you store information about.' },
        ],
      },
    },
    {
      title: 'What is a functional dependency?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'X → Y means a value of X uniquely determines the corresponding value of Y in a relation.',
        blocks: [{ type: 'tip', text: 'Example: Student_ID → Student_Name. If Student_ID is unique, it determines the student’s name.' }],
      },
    },
    {
      title: 'What is the difference between UNION and UNION ALL?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'Both combine the results of SELECT queries into one list. UNION removes duplicates; UNION ALL keeps them.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'UNION', items: ['Removes duplicate rows', 'Must sort or hash to find duplicates', 'Slower, more memory'] },
            right: { title: 'UNION ALL', items: ['Keeps all rows, including duplicates', 'No duplicate check', 'Significantly faster, less memory'] },
          },
          { type: 'points', title: 'Example', items: ['SELECT Name FROM Employees UNION SELECT Name FROM Managers;'] },
        ],
      },
    },
    {
      title: 'What is the difference between CHAR and VARCHAR?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'CHAR is fixed-length; VARCHAR is variable-length up to a defined limit.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'CHAR', items: ['Fixed-length character data'] },
            right: { title: 'VARCHAR', items: ['Variable-length character data up to a defined limit'] },
          },
        ],
      },
    },
    {
      title: 'What is a subquery?',
      level: 'EASY',
      companies: [],
      answer: {
        summary: 'A query nested inside another SQL query.',
        blocks: [
          {
            type: 'points',
            title: 'Example: employees earning above the average',
            items: ['SELECT * FROM Employees WHERE Salary > (SELECT AVG(Salary) FROM Employees);'],
          },
        ],
      },
    },
    {
      title: 'What is a CTE?',
      level: 'MEDIUM',
      asked: 29,
      companies: [],
      answer: {
        summary: 'A Common Table Expression is defined with the WITH clause and acts like a temporary virtual table you can query inside a SELECT, INSERT, UPDATE or DELETE.',
        blocks: [
          { type: 'points', title: 'Benefits', items: ['Improves readability: break a big query into named, top-to-bottom steps', 'Allows reuse: reference the same CTE several times in the main query'] },
          {
            type: 'points',
            title: 'Example',
            items: [
              'WITH HighValueOrders AS (SELECT customer_id, SUM(amount) AS total_spent FROM orders GROUP BY customer_id HAVING SUM(amount) > 1000)',
              'SELECT c.name, h.total_spent FROM customers c JOIN HighValueOrders h ON c.customer_id = h.customer_id;',
            ],
          },
        ],
      },
    },
  ],
};