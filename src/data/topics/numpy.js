// Topic: NumPy Interview Questions. Copy of the HR topic format; import it in ../question-data.js
// NOTE: I used a `code` block type ({ type: 'code', language, code }) for snippets.
// If your template in ../question-data.js uses a different block type or field names, rename them here.

export const numpyInterview = {
  name: 'NumPy',
  slug: 'numpy',
  questions: [
    {
      title: 'What is NumPy?',
      level: 'EASY',
      asked: 27,
      companies: ['Siemens', 'HCLTech', 'Capgemini', 'Cognizant', 'Flipkart', 'NVIDIA'],
      answer: {
        summary: 'NumPy (Numerical Python) is a library for fast numerical and mathematical operations on large arrays.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Stands for Numerical Python',
              'Provides the ndarray, which lets us operate on large amounts of data efficiently',
              'Foundation of the Python data stack (Pandas, SciPy, scikit-learn, etc.)',
            ],
          },
        ],
      },
    },
    {
      title: 'Why do we use NumPy instead of Python lists?',
      level: 'EASY',
      asked: 52,
      companies: ['KPMG', 'Tech Mahindra', 'Mphasis', 'Qualcomm', 'Google'],
      answer: {
        summary: 'Arrays are faster, use less memory and support vectorized operations.',
        blocks: [
          {
            type: 'points',
            title: 'Reasons',
            items: [
              'Faster and more memory-efficient on large numerical datasets (contiguous memory, one data type)',
              'Vectorized operations: calculate on whole arrays with no explicit loops',
              'Rich built-in functions for math, statistics and linear algebra',
            ],
          },
          { type: 'tip', text: 'Back the claim with the reason: the speed comes from homogeneous data stored contiguously and loops running in compiled C code.' },
        ],
      },
    },
    {
      title: 'What is a NumPy array?',
      level: 'EASY',
      asked: 61,
      companies: ['Goldman Sachs', 'Accenture', 'Infosys', 'Capgemini', 'Siemens'],
      answer: {
        summary: 'A data structure that stores elements of the same data type, created with np.array().',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `import numpy as np

arr = np.array([1, 2, 3, 4, 5])
print(arr)   # [1 2 3 4 5]`,
          },
        ],
      },
    },
    {
      title: 'What is the difference between a list and a NumPy array?',
      level: 'EASY',
      asked: 26,
      companies: ['Siemens', 'Capgemini', 'JPMorgan Chase', 'Genpact', 'Tech Mahindra', 'PwC'],
      answer: {
        summary: 'Lists can mix types; NumPy arrays are homogeneous and far more efficient for numerical work.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Python list', text: 'Can store different data types. Slower for numerical calculations. Needs loops for element-wise math.' },
              { title: 'NumPy array', text: 'Generally one data type. Faster and uses less memory. Supports vectorized operations.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What are the different ways to create NumPy arrays?',
      level: 'EASY',
      pro: true,
      asked: 76,
      companies: ['EY', 'Bosch', 'Infosys', 'Accenture', 'PwC', 'Zensar', 'Persistent Systems'],
      answer: {
        summary: 'np.array, zeros, ones, arange, linspace, eye, full and random.randint cover most cases.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'np.array()', text: 'Creates an array from a Python list or tuple.' },
              { title: 'np.zeros()', text: 'Array filled with zeros.' },
              { title: 'np.ones()', text: 'Array filled with ones.' },
              { title: 'np.arange()', text: 'Values in a range using a step size.' },
              { title: 'np.linspace()', text: 'A fixed number of equally spaced values between two endpoints.' },
              { title: 'np.eye()', text: 'Identity matrix (diagonal 1, rest 0).' },
              { title: 'np.full()', text: 'Array filled with a specified value.' },
              { title: 'np.random.randint()', text: 'Array of random integers.' },
            ],
          },
          {
            type: 'code',
            language: 'python',
            code: `import numpy as np

np.array([1, 2, 3, 4])            # [1 2 3 4]
np.zeros(5)                       # [0. 0. 0. 0. 0.]
np.ones(4)                        # [1. 1. 1. 1.]
np.arange(1, 10, 2)               # [1 3 5 7 9]
np.linspace(1, 10, 5)             # [ 1.    3.25  5.5   7.75 10.  ]
np.eye(3)                         # 3x3 identity matrix
np.full(4, 7)                     # [7 7 7 7]
np.random.randint(1, 100, size=5) # 5 random ints from 1 to 99`,
          },
          { type: 'tip', text: 'arange excludes the stop value, while linspace includes both endpoints. randint excludes the upper bound too.' },
        ],
      },
    },
    {
      title: 'What are the dimensions of a NumPy array?',
      level: 'EASY',
      asked: 34,
      companies: ['Zensar', 'Tech Mahindra', 'Mphasis', 'Genpact', 'Qualcomm', 'Deloitte'],
      answer: {
        summary: 'Dimensions are the number of axes of the array.',
        blocks: [
          {
            type: 'points',
            title: 'Common cases',
            items: ['1D: a simple array', '2D: a matrix', '3D: a collection of matrices'],
          },
          {
            type: 'code',
            language: 'python',
            code: `a = np.array([1, 2, 3])              # 1D
b = np.array([[1, 2], [3, 4]])       # 2D`,
          },
        ],
      },
    },
    {
      title: 'What is the difference between shape, size and ndim?',
      level: 'EASY',
      asked: 77,
      companies: ['Genpact', 'Oracle', 'IBM', 'Tech Mahindra'],
      answer: {
        summary: 'shape = dimensions, size = total elements, ndim = number of dimensions.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([[1, 2, 3], [4, 5, 6]])
print(arr.shape)  # (2, 3)
print(arr.size)   # 6
print(arr.ndim)   # 2`,
          },
        ],
      },
    },
    {
      title: 'What is vectorization in NumPy?',
      level: 'MEDIUM',
      asked: 58,
      companies: ['HCLTech', 'Cognizant', 'Tech Mahindra', 'KPMG', 'Zensar', 'PwC'],
      answer: {
        summary: 'Performing operations on whole arrays without writing explicit Python loops.',
        blocks: [
          {
            type: 'points',
            title: 'Why it matters',
            items: ['Faster, because the loop runs in optimized C code', 'Cleaner, shorter code'],
          },
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([1, 2, 3, 4])
result = arr * 2
print(result)  # [2 4 6 8]`,
          },
        ],
      },
    },
    {
      title: 'What is broadcasting in NumPy?',
      level: 'MEDIUM',
      asked: 59,
      companies: ['JPMorgan Chase', 'Cyient', 'LTIMindtree', 'KPMG', 'Infosys'],
      answer: {
        summary: 'Broadcasting lets NumPy operate on arrays of different shapes when their dimensions are compatible.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([1, 2, 3])
print(arr + 10)        # [11 12 13]

# Adding arrays of different shapes
a = np.array([[1, 2, 3],
              [4, 5, 6]])
b = np.array([10, 20, 30])

print(a + b)
# [[11 22 33]
#  [14 25 36]]`,
          },
          { type: 'tip', text: 'Rule to remember: compare shapes from the right; dimensions are compatible if they are equal or one of them is 1. (2,3) + (3,) works; (2,3) + (2,) does not.' },
        ],
      },
    },
    {
      title: 'How do you perform mathematical operations on NumPy arrays?',
      level: 'EASY',
      asked: 46,
      companies: ['Tech Mahindra', 'Infosys', 'Flipkart', 'Microsoft', 'LTIMindtree', 'Persistent Systems'],
      answer: {
        summary: 'Use arithmetic operators or NumPy functions; operations are element-wise.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `a = np.array([10, 20, 30])
b = np.array([1, 2, 3])

print(a + b)   # [11 22 33]
print(a - b)   # [ 9 18 27]
print(a * b)   # [10 40 90]
print(a / b)   # [10. 10. 10.]`,
          },
          { type: 'tip', text: '* is element-wise multiplication, not matrix multiplication. For matrix multiplication use @ or np.dot().' },
        ],
      },
    },
    {
      title: 'How do you find the maximum, minimum and average of an array?',
      level: 'EASY',
      asked: 56,
      companies: ['Hexaware', 'Goldman Sachs', 'LTIMindtree'],
      answer: {
        summary: 'Use np.max, np.min and np.mean.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([10, 20, 30, 40])
print(np.max(arr))   # 40
print(np.min(arr))   # 10
print(np.mean(arr))  # 25.0`,
          },
        ],
      },
    },
    {
      title: 'What is indexing and slicing in NumPy?',
      level: 'EASY',
      pro: true,
      asked: 73,
      companies: ['Hexaware', 'Goldman Sachs', 'TCS'],
      answer: {
        summary: 'Indexing accesses one element; slicing accesses a range of elements.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([10, 20, 30, 40, 50])

print(arr[0])     # 10
print(arr[1:4])   # [20 30 40]`,
          },
          { type: 'tip', text: 'Basic slices return views, not copies. A good lead-in to the copy() vs view() question.' },
        ],
      },
    },
    {
      title: 'How do you reshape a NumPy array?',
      level: 'EASY',
      asked: 66,
      companies: ['Cognizant', 'Persistent Systems', 'Siemens'],
      answer: {
        summary: 'Use reshape() to change dimensions without changing the data.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([1, 2, 3, 4, 5, 6])

result = arr.reshape(2, 3)
print(result)
# [[1 2 3]
#  [4 5 6]]`,
          },
          { type: 'tip', text: 'The total number of elements must stay the same. You can use -1 for one dimension and NumPy infers it, e.g. arr.reshape(2, -1).' },
        ],
      },
    },
    {
      title: 'What is the difference between flatten() and ravel()?',
      level: 'MEDIUM',
      pro: true,
      asked: 69,
      companies: ['JPMorgan Chase', 'Siemens', 'Google', 'Mphasis', 'LTIMindtree', 'Wipro', 'HCLTech'],
      answer: {
        summary: 'Both make a 1D array. flatten() always returns a copy; ravel() returns a view whenever possible.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'flatten()', text: 'Always returns a copy. Changes to the result do not affect the original array.' },
              { title: 'ravel()', text: 'Returns a view when possible, otherwise a copy. Changes to the result may affect the original array.' },
            ],
          },
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([[1, 2], [3, 4]])

result = arr.flatten()
result[0] = 100
print(arr)     # [[1 2] [3 4]]      -> original unchanged

result = arr.ravel()
result[0] = 100
print(arr)     # [[100 2] [3 4]]    -> original changed`,
          },
        ],
      },
    },
    {
      title: 'How do you combine two NumPy arrays?',
      level: 'EASY',
      asked: 51,
      companies: ['Cyient', 'Wipro', 'Adobe', 'Mphasis', 'Deloitte', 'Capgemini'],
      answer: {
        summary: 'Use np.concatenate().',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

print(np.concatenate((a, b)))  # [1 2 3 4 5 6]`,
          },
          { type: 'tip', text: 'Also know np.vstack (stack rows), np.hstack (stack columns) and the axis argument for 2D arrays.' },
        ],
      },
    },
    {
      title: 'How do you find unique elements in an array?',
      level: 'EASY',
      asked: 68,
      companies: ['JPMorgan Chase', 'Cognizant', 'Cyient', 'IBM', 'PwC', 'TCS'],
      answer: {
        summary: 'Use np.unique(), which also returns the values sorted.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([1, 2, 2, 3, 3, 4])
print(np.unique(arr))  # [1 2 3 4]`,
          },
        ],
      },
    },
    {
      title: 'How do you find the second-largest element in a NumPy array?',
      level: 'MEDIUM',
      asked: 57,
      companies: ['Hexaware', 'Cyient', 'Amazon', 'Accenture', 'Google'],
      answer: {
        summary: 'Get unique values (sorted), then take the second from the end.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([10, 40, 20, 50, 30])
unique_arr = np.unique(arr)          # already sorted
result = np.sort(unique_arr)[-2]
print(result)  # 40`,
          },
          { type: 'tip', text: 'Taking unique values first matters: otherwise [50, 50, 40] would wrongly give 50 as the second largest.' },
        ],
      },
    },
    {
      title: 'How do you find common elements between two arrays?',
      level: 'EASY',
      asked: 48,
      companies: ['SAP', 'Zensar', 'Deloitte', 'Goldman Sachs', 'Persistent Systems', 'HCLTech'],
      answer: {
        summary: 'Use np.intersect1d().',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `a = np.array([1, 2, 3, 4])
b = np.array([3, 4, 5, 6])

print(np.intersect1d(a, b))  # [3 4]`,
          },
        ],
      },
    },
    {
      title: 'How do you replace negative values with zero?',
      level: 'EASY',
      pro: true,
      asked: 38,
      companies: ['IBM', 'Zensar', 'HCLTech', 'JPMorgan Chase', 'Google', 'LTIMindtree'],
      answer: {
        summary: 'Use boolean masking.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([10, -5, 20, -2, 30])
arr[arr < 0] = 0
print(arr)  # [10  0 20  0 30]`,
          },
          { type: 'tip', text: 'arr < 0 creates a boolean array (the mask), and assigning through it updates only the True positions.' },
        ],
      },
    },
    {
      title: 'How do you generate random numbers using NumPy?',
      level: 'EASY',
      asked: 72,
      companies: ['Deloitte', 'Capgemini', 'SAP', 'Mphasis', 'Accenture'],
      answer: {
        summary: 'Use the random module, e.g. np.random.randint for random integers.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.random.randint(1, 100, size=5)
print(arr)  # five random integers between 1 and 99`,
          },
          { type: 'tip', text: 'Mention reproducibility: set a seed (np.random.seed(42), or np.random.default_rng(42)) to get the same numbers each run.' },
        ],
      },
    },
    {
      title: 'What is the difference between copy() and view() in NumPy?',
      level: 'MEDIUM',
      pro: true,
      asked: 63,
      companies: ['LTIMindtree', 'KPMG', 'Qualcomm', 'Capgemini', 'Cyient'],
      answer: {
        summary: 'copy() makes independent data in new memory; view() shares the same data with the original.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'copy()', text: 'Completely independent copy. Allocates separate memory. Changes do not affect the original.' },
              { title: 'view()', text: 'No separate copy of the data. Changes made through the view can affect the original array.' },
            ],
          },
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([1, 2, 3, 4])

new_arr = arr.copy()
new_arr[0] = 100
print(arr)      # [1 2 3 4]
print(new_arr)  # [100 2 3 4]

arr = np.array([1, 2, 3, 4])
new_arr = arr.view()
new_arr[0] = 100
print(arr)      # [100 2 3 4]
print(new_arr)  # [100 2 3 4]`,
          },
        ],
      },
    },
  ],
};