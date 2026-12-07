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
    {
      title: 'What is the difference between *, np.dot() and @ in NumPy?',
      level: 'MEDIUM',
      asked: 71,
      companies: ['NVIDIA', 'Genpact', 'Cognizant', 'Goldman Sachs', 'PwC', 'Infosys'],
      answer: {
        summary: '* is element-wise multiplication; np.dot() and @ do matrix multiplication (dot product for 1D arrays).',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])

print(a * b)         # [[ 5 12]
                     #  [21 32]]   element-wise
print(a @ b)         # [[19 22]
                     #  [43 50]]   matrix multiplication
print(np.dot(a, b))  # same as a @ b for 2D arrays`,
          },
          { type: 'tip', text: 'For matrix multiplication the inner dimensions must match: (m, n) @ (n, p) gives (m, p). Prefer @ in modern code because it is clearer.' },
        ],
      },
    },
    {
      title: 'What does np.where() do?',
      level: 'MEDIUM',
      asked: 36,
      companies: ['Mphasis', 'Bosch', 'Goldman Sachs', 'Zensar'],
      answer: {
        summary: 'With three arguments it picks values by condition (like a vectorized if-else); with one argument it returns the indices where the condition is True.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([10, 25, 3, 40])

print(np.where(arr > 20, 1, 0))   # [0 1 0 1]
print(np.where(arr > 20))         # (array([1, 3]),)  -> indices`,
          },
          { type: 'tip', text: 'Use np.where(cond, x, y) instead of looping with if-else. It is the standard way to apply a condition across a whole array.' },
        ],
      },
    },
    {
      title: 'How do you find the index of the maximum or minimum value?',
      level: 'EASY',
      asked: 32,
      companies: ['SAP', 'KPMG', 'Genpact', 'Goldman Sachs', 'Cyient', 'Infosys', 'Cognizant'],
      answer: {
        summary: 'Use np.argmax() and np.argmin(); they return the index, not the value.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([10, 40, 20, 50, 30])

print(np.argmax(arr))  # 3
print(np.argmin(arr))  # 0`,
          },
          { type: 'tip', text: 'If the max appears more than once, argmax returns the first occurrence. For 2D arrays use the axis argument.' },
        ],
      },
    },
    {
      title: 'What is the axis parameter in NumPy?',
      level: 'MEDIUM',
      asked: 32,
      companies: ['Bosch', 'Genpact', 'Cyient', 'PwC', 'Hexaware', 'Intel'],
      answer: {
        summary: 'axis tells NumPy which dimension to operate along. axis=0 works down the rows (per column); axis=1 works across the columns (per row).',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([[1, 2, 3],
                [4, 5, 6]])

print(arr.sum(axis=0))   # [5 7 9]   column sums
print(arr.sum(axis=1))   # [ 6 15]   row sums
print(arr.mean(axis=0))  # [2.5 3.5 4.5]`,
          },
          { type: 'tip', text: 'Memory trick: the axis you specify is the one that disappears from the result shape. (2, 3) summed over axis=0 becomes (3,).' },
        ],
      },
    },
    {
      title: 'How do you handle NaN (missing) values in NumPy?',
      level: 'MEDIUM',
      pro: true,
      asked: 72,
      companies: ['Flipkart', 'LTIMindtree', 'Persistent Systems'],
      answer: {
        summary: 'Detect with np.isnan(), filter with a mask, or use NaN-safe functions like np.nanmean().',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([1, np.nan, 3])

print(np.mean(arr))            # nan
print(np.nanmean(arr))         # 2.0
print(np.isnan(arr))           # [False  True False]
print(arr[~np.isnan(arr)])     # [1. 3.]  remove NaNs`,
          },
          { type: 'tip', text: 'NaN is not equal to itself, so arr == np.nan never works. Always use np.isnan().' },
        ],
      },
    },
    {
      title: 'What is the difference between vstack, hstack and stack?',
      level: 'EASY',
      asked: 27,
      companies: ['Zensar', 'PwC', 'Oracle', 'Hexaware', 'Mphasis'],
      answer: {
        summary: 'vstack stacks vertically (adds rows), hstack stacks horizontally (adds columns), and stack joins arrays along a brand new axis.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

print(np.vstack((a, b)))        # [[1 2 3]
                                #  [4 5 6]]
print(np.hstack((a, b)))        # [1 2 3 4 5 6]
print(np.column_stack((a, b)))  # [[1 4]
                                #  [2 5]
                                #  [3 6]]`,
          },
          { type: 'tip', text: 'concatenate joins along an existing axis, while stack creates a new one, so np.stack((a, b)) has shape (2, 3).' },
        ],
      },
    },
    {
      title: 'What is the difference between np.sort() and np.argsort()?',
      level: 'EASY',
      asked: 38,
      companies: ['EY', 'LTIMindtree', 'Siemens', 'Genpact'],
      answer: {
        summary: 'np.sort() returns the sorted values; np.argsort() returns the indices that would sort the array.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([30, 10, 20])

print(np.sort(arr))     # [10 20 30]
print(np.argsort(arr))  # [1 2 0]
print(arr[np.argsort(arr)])  # [10 20 30]`,
          },
          { type: 'tip', text: 'argsort is how you sort one array by another, for example sorting names by their scores. For descending order use np.sort(arr)[::-1].' },
        ],
      },
    },
    {
      title: 'What are data types (dtype) in NumPy and how do you change them?',
      level: 'EASY',
      asked: 59,
      companies: ['Genpact', 'IBM', 'Cyient'],
      answer: {
        summary: 'Every array has one dtype (int32, int64, float64, bool, etc.). Check it with .dtype and convert with .astype().',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([1.7, 2.9, 3.1])

print(arr.dtype)          # float64
print(arr.astype(int))    # [1 2 3]   truncates, does not round

small = np.array([1, 2, 3], dtype=np.float32)
print(small.dtype)        # float32`,
          },
          { type: 'tip', text: 'astype always returns a new array. Smaller dtypes save memory but can overflow or lose precision.' },
        ],
      },
    },
    {
      title: 'What is boolean indexing and fancy indexing?',
      level: 'MEDIUM',
    pro: true,
      asked: 29,
      companies: ['Capgemini', 'Microsoft', 'Accenture', 'Google', 'Infosys', 'LTIMindtree'],
      answer: {
        summary: 'Boolean indexing selects elements using a True/False mask; fancy indexing selects elements using a list of positions.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([10, 20, 30, 40, 50])

print(arr[arr > 25])                   # [30 40 50]
print(arr[[0, 2, 4]])                  # [10 30 50]
print(arr[(arr > 15) & (arr < 45)])    # [20 30 40]`,
          },
          { type: 'tip', text: 'Combine conditions with & and | (not and / or) and wrap each condition in parentheses. Unlike basic slicing, boolean and fancy indexing return copies, not views.' },
        ],
      },
    },
    {
      title: 'How do you transpose an array?',
      level: 'EASY',
      asked: 62,
      companies: ['Wipro', 'TCS', 'Intel'],
      answer: {
        summary: 'Use arr.T or np.transpose(arr) to swap rows and columns.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([[1, 2, 3],
                [4, 5, 6]])

print(arr.shape)    # (2, 3)
print(arr.T.shape)  # (3, 2)
print(arr.T)
# [[1 4]
#  [2 5]
#  [3 6]]`,
          },
          { type: 'tip', text: 'The transpose is a view, not a copy. For arrays with more than two dimensions use np.transpose(arr, axes) or np.swapaxes.' },
        ],
      },
    },
    {
      title: 'How do you check how much memory an array uses?',
      level: 'EASY',
      pro: true,
      asked: 52,
      companies: ['NVIDIA', 'Accenture', 'Hexaware', 'Capgemini', 'Zensar', 'JPMorgan Chase'],
      answer: {
        summary: 'itemsize gives bytes per element, and nbytes gives the total bytes (size x itemsize).',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([1, 2, 3, 4], dtype=np.int32)

print(arr.itemsize)  # 4
print(arr.nbytes)    # 16`,
          },
          { type: 'tip', text: 'This is a good way to demonstrate why NumPy is memory-efficient: a fixed-size dtype per element instead of a full Python object for each number.' },
        ],
      },
    },
    {
      title: 'Which statistical functions does NumPy provide?',
      level: 'EASY',
      asked: 74,
      companies: ['Tech Mahindra', 'Genpact', 'Mphasis', 'Adobe', 'IBM'],
      answer: {
        summary: 'Common ones are mean, median, std, var, percentile, sum, cumsum and prod.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([10, 20, 30, 40, 50])

print(np.median(arr))          # 30.0
print(np.var(arr))             # 200.0
print(np.std(arr))             # 14.142135623730951
print(np.percentile(arr, 75))  # 40.0
print(np.cumsum(arr))          # [ 10  30  60 100 150]`,
          },
          { type: 'tip', text: 'np.std and np.var divide by n by default (population). For the sample version pass ddof=1.' },
        ],
      },
    },
    {
      title: 'How do you split an array into parts?',
      level: 'EASY',
      asked: 37,
      companies: ['Wipro', 'Zensar', 'SAP'],
      answer: {
        summary: 'Use np.split() for equal parts and np.array_split() when the size does not divide evenly.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.arange(6)

print(np.split(arr, 3))
# [array([0, 1]), array([2, 3]), array([4, 5])]

print(np.array_split(np.arange(7), 3))
# [array([0, 1, 2]), array([3, 4]), array([5, 6])]`,
          },
          { type: 'tip', text: 'np.split raises an error if the array cannot be divided equally. array_split does not.' },
        ],
      },
    },
    {
      title: 'What are np.newaxis, np.expand_dims and np.squeeze?',
      level: 'MEDIUM',
      pro: true,
      asked: 21,
      companies: ['HCLTech', 'Microsoft', 'Persistent Systems', 'Infosys', 'Capgemini'],
      answer: {
        summary: 'newaxis and expand_dims add a dimension of size 1; squeeze removes dimensions of size 1.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([1, 2, 3])
print(arr.shape)                         # (3,)

print(arr[:, np.newaxis].shape)          # (3, 1)
print(np.expand_dims(arr, axis=0).shape) # (1, 3)

col = arr[:, np.newaxis]
print(np.squeeze(col).shape)             # (3,)`,
          },
          { type: 'tip', text: 'Adding axes is the usual way to make shapes compatible for broadcasting, for example turning a 1D array into a column vector.' },
        ],
      },
    },
    {
      title: 'How do you do linear algebra in NumPy (determinant, inverse, eigenvalues)?',
      level: 'MEDIUM',
      asked: 73,
      companies: ['Capgemini', 'Genpact', 'Zensar', 'EY', 'Cyient'],
      answer: {
        summary: 'Use the np.linalg module: det, inv, eig, solve and norm.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `A = np.array([[1, 2], [3, 4]])

print(np.linalg.det(A))   # about -2.0
print(np.linalg.inv(A))   # about [[-2.   1. ]
                          #        [ 1.5 -0.5]]
vals, vecs = np.linalg.eig(A)

# Solve Ax = b
b = np.array([5, 6])
print(np.linalg.solve(A, b))  # about [-4.   4.5]`,
          },
          { type: 'tip', text: 'Prefer np.linalg.solve(A, b) over np.linalg.inv(A) @ b. It is faster and numerically more stable. Results are floating point, so tiny rounding differences are normal.' },
        ],
      },
    },
    {
      title: 'What are universal functions (ufuncs) in NumPy?',
      level: 'MEDIUM',
      asked: 51,
      companies: ['Accenture', 'HCLTech', 'Cyient', 'Flipkart', 'PwC'],
      answer: {
        summary: 'Ufuncs are fast, vectorized functions that operate element-by-element on arrays, such as np.add, np.sqrt and np.exp.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([1, 4, 9, 16])

print(np.sqrt(arr))                 # [1. 2. 3. 4.]
print(np.exp(np.array([0, 1])))     # [1.         2.71828183]
print(np.add(arr, 10))              # [11 14 19 26]
print(np.add.reduce(arr))           # 30`,
          },
          { type: 'tip', text: 'Operators like + and * are ufuncs under the hood, and ufuncs also support broadcasting and methods such as reduce and accumulate.' },
        ],
      },
    },
    {
      title: 'How do you count occurrences of each value in an array?',
      level: 'EASY',
      asked: 31,
      companies: ['Mphasis', 'Qualcomm', 'SAP', 'Zensar', 'Capgemini', 'NVIDIA'],
      answer: {
        summary: 'Use np.unique(arr, return_counts=True), or np.bincount() for non-negative integers.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([1, 2, 2, 3, 3, 3])

values, counts = np.unique(arr, return_counts=True)
print(values)   # [1 2 3]
print(counts)   # [1 2 3]

print(np.bincount(arr))  # [0 1 2 3]`,
          },
        ],
      },
    },
    {
      title: 'What is the difference between np.array() and np.asarray()?',
      level: 'EASY',
      asked: 72,
      companies: ['HCLTech', 'Cyient', 'Hexaware', 'Siemens', 'Oracle', 'TCS', 'Bosch'],
      answer: {
        summary: 'np.array() copies the data by default; np.asarray() reuses the input if it is already an ndarray of the right dtype.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `a = np.array([1, 2, 3])

b = np.array(a)     # new copy
c = np.asarray(a)   # same object, no copy

c[0] = 100
print(a)            # [100   2   3]
print(c is a)       # True`,
          },
          { type: 'tip', text: 'asarray is handy in functions that accept lists or arrays: it converts lists but avoids pointless copies of arrays.' },
        ],
      },
    },
    {
      title: 'How do you normalize an array (min-max scaling and z-score)?',
      level: 'MEDIUM',
      asked: 32,
      companies: ['Persistent Systems', 'Wipro', 'Cyient', 'Oracle', 'JPMorgan Chase'],
      answer: {
        summary: 'Min-max scales values to 0-1; z-score centers them at mean 0 with standard deviation 1. Both are one-liners thanks to vectorization.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([10, 20, 30, 40, 50])

min_max = (arr - arr.min()) / (arr.max() - arr.min())
print(min_max)   # [0.   0.25 0.5  0.75 1.  ]

z_score = (arr - arr.mean()) / arr.std()
print(z_score)`,
          },
          { type: 'tip', text: 'A very common coding question. Mention that min-max is sensitive to outliers, and watch for division by zero when all values are equal.' },
        ],
      },
    },
    {
      title: 'How do you compute cosine similarity between two vectors with NumPy?',
      level: 'MEDIUM',
      asked: 52,
      companies: ['Cognizant', 'Bosch', 'Oracle', 'LTIMindtree', 'IBM'],
      answer: {
        summary: 'Divide the dot product of the vectors by the product of their norms.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

cos_sim = np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))
print(cos_sim)  # about 0.9746`,
          },
          { type: 'tip', text: 'Relevant to AI roles: embedding search and RAG retrieval rank documents by exactly this score.' },
        ],
      },
    },
    {
      title: 'How do you compare two arrays for equality?',
      level: 'EASY',
      asked: 73,
      companies: ['Accenture', 'Infosys', 'Microsoft', 'Capgemini', 'Genpact'],
      answer: {
        summary: 'a == b compares element-wise. Use np.array_equal() for exact equality and np.allclose() for floats within a tolerance.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `a = np.array([1, 2, 3])
b = np.array([1, 2, 3])

print(a == b)                 # [ True  True  True]
print(np.array_equal(a, b))   # True
print(np.allclose(0.1 + 0.2, 0.3))  # True`,
          },
          { type: 'tip', text: 'Never compare floats with ==. 0.1 + 0.2 == 0.3 is False because of floating-point rounding, so use allclose.' },
        ],
      },
    },
    {
      title: 'How do you reverse an array?',
      level: 'EASY',
      asked: 44,
      companies: ['Tech Mahindra', 'Goldman Sachs', 'Hexaware', 'Genpact', 'Amazon', 'SAP', 'Cyient'],
      answer: {
        summary: 'Use slicing with a negative step, arr[::-1], or np.flip().',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `arr = np.array([1, 2, 3, 4, 5])

print(arr[::-1])        # [5 4 3 2 1]
print(np.flip(arr))     # [5 4 3 2 1]`,
          },
          { type: 'tip', text: 'arr[::-1] is a view, so no data is copied.' },
        ],
      },
    },
    {
      title: 'How would you show that NumPy is faster than a Python list?',
      level: 'MEDIUM',
      asked: 31,
      companies: ['Zensar', 'LTIMindtree', 'Goldman Sachs'],
      answer: {
        summary: 'Time the same operation on a list (with a loop or comprehension) and on an array (vectorized) using timeit.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `import numpy as np
import timeit

n = 1_000_000
lst = list(range(n))
arr = np.arange(n)

list_time = timeit.timeit(lambda: [x * 2 for x in lst], number=10)
np_time = timeit.timeit(lambda: arr * 2, number=10)

print(f"list : {list_time:.3f}s")
print(f"numpy: {np_time:.3f}s")`,
          },
          { type: 'tip', text: 'Exact timings depend on your machine, so run it yourself instead of quoting numbers. NumPy is typically many times faster for this kind of work.' },
        ],
      },
    },
  ],
};