// Topic: Pandas Interview Questions. Copy of the HR topic format; imported in ../question-data.js
// Uses the `code` block type ({ type: 'code', language, code }) for snippets.

export const pandasInterview = {
  name: 'Pandas',
  slug: 'pandas',
  questions: [
    {
      title: 'What is Pandas?',
      level: 'EASY',
      asked: 39,
      companies: ['HCLTech', 'Mphasis', 'Google', 'Oracle', 'TCS', 'Qualcomm'],
      answer: {
        summary: 'Pandas is a Python library used for data manipulation and analysis.',
        blocks: [
          {
            type: 'points',
            items: [
              'It helps us work with structured data, such as CSV files, Excel sheets and databases.',
              'We can use it to clean data, handle missing values, filter records and perform analysis.',
            ],
          },
        ],
      },
    },
    {
      title: 'Why do we use Pandas in machine learning?',
      level: 'EASY',
      asked: 79,
      companies: ['Accenture', 'KPMG', 'Zensar'],
      answer: {
        summary: 'Before training a machine learning model, data usually needs to be cleaned and prepared.',
        blocks: [
          {
            type: 'points',
            items: [
              'Pandas helps us handle missing values, remove duplicate records, filter and prepare datasets for model training.',
            ],
          },
        ],
      },
    },
    {
      title: 'What are Series and DataFrame in Pandas?',
      level: 'EASY',
      asked: 63,
      companies: ['Google', 'NVIDIA', 'PwC', 'Bosch', 'Zensar', 'Wipro'],
      answer: {
        blocks: [
          {
            type: 'points',
            items: [
              'Series: A one-dimensional labeled data structure.',
              'DataFrame: A two-dimensional tabular data structure containing rows and columns.',
            ],
          },
          {
            type: 'code',
            language: 'python',
            code: `import pandas as pd

# Series
s = pd.Series([10, 20, 30])

0        10
1        20
2        30
dtype:  int64


# DataFrame
data = {
    "Name": ["Aman", "Rahul"],
    "Age": [21, 22]
}

df = pd.DataFrame(data)
print(df)

     Name    Age
0    Aman    21
1   Rahul    22`,
          },
        ],
      },
    },
    {
      title: 'How do you read a CSV file in Pandas?',
      level: 'EASY',
      asked: 31,
      companies: ['Cognizant', 'Microsoft', 'Siemens', 'Persistent Systems', 'Deloitte', 'Adobe'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `import pandas as pd

df = pd.read_csv("data.csv")
print(df)

# It reads the CSV file and converts it into a DataFrame.`,
          },
        ],
      },
    },
    {
      title: 'How do you read an Excel file?',
      level: 'EASY',
      asked: 53,
      companies: ['Adobe', 'Infosys', 'LTIMindtree', 'Tech Mahindra', 'Capgemini', 'Oracle', 'Qualcomm'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `import pandas as pd

df = pd.read_excel("data.xlsx")
print(df)`,
          },
        ],
      },
    },
    {
      title: 'How do you save a DataFrame into a CSV file?',
      level: 'EASY',
      asked: 70,
      companies: ['Intel', 'Siemens', 'Persistent Systems'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df.to_csv("output.csv", index=False)`,
          },
          { type: 'tip', text: 'The index=False argument prevents Pandas from saving the DataFrame index as an additional column.' },
        ],
      },
    },
    {
      title: 'What is the difference between loc and iloc?',
      level: 'MEDIUM',
      pro: true,
      asked: 43,
      companies: ['LTIMindtree', 'Capgemini', 'Wipro', 'Tech Mahindra', 'Flipkart', 'Amazon', 'KPMG'],
      answer: {
        blocks: [
          {
            type: 'points',
            items: [
              'loc: Selects rows and columns using their labels or names.',
            ],
          },
          {
            type: 'code',
            language: 'python',
            code: `import pandas as pd

df = pd.DataFrame({
    "Name": ["Aman", "Rahul", "Priya"],
    "Age": [21, 22, 23]
})

print(df.loc[0, "Name"])  # Aman`,
          },
          {
            type: 'points',
            items: [
              'iloc: Selects rows and columns using their integer positions.',
            ],
          },
          {
            type: 'code',
            language: 'python',
            code: `print(df.iloc[0, 0])  # Aman`,
          },
        ],
      },
    },
    {
      title: 'How do you display the first and last five rows of a DataFrame?',
      level: 'EASY',
      asked: 49,
      companies: ['Oracle', 'Hexaware', 'IBM', 'Goldman Sachs', 'Siemens', 'Capgemini', 'PwC'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df.head()
df.tail()`,
          },
        ],
      },
    },
    {
      title: 'How do you check the number of rows and columns?',
      level: 'EASY',
      asked: 27,
      companies: ['IBM', 'NVIDIA', 'Cognizant'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `print(df.shape)
# It returns a tuple containing the number of rows and columns.`,
          },
        ],
      },
    },
    {
      title: 'How do you get information about a DataFrame?',
      level: 'EASY',
      asked: 25,
      companies: ['Genpact', 'Intel', 'Cognizant', 'Persistent Systems', 'JPMorgan Chase'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df.info()

# It displays column names, data types, non-null counts and memory usage.`,
          },
        ],
      },
    },
    {
      title: 'How do you get statistical information about numerical columns?',
      level: 'EASY',
      asked: 69,
      companies: ['EY', 'Intel', 'Amazon', 'Tech Mahindra', 'Qualcomm'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df.describe()

# It provides count,mean,std deviation,minimum,maximum and quartile values.`,
          },
        ],
      },
    },
    {
      title: 'How do you check column names and data types?',
      level: 'EASY',
      asked: 28,
      companies: ['Mphasis', 'Capgemini', 'Persistent Systems', 'SAP', 'PwC', 'Tech Mahindra', 'Qualcomm'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `print(df.columns)  # returns column names
print(df.dtypes)   # returns the data type of each column.`,
          },
        ],
      },
    },
    {
      title: 'What is data cleaning?',
      level: 'EASY',
      asked: 53,
      companies: ['JPMorgan Chase', 'Siemens', 'Wipro', 'HCLTech', 'Hexaware'],
      answer: {
        summary: 'Data cleaning is the process of identifying and fixing problems in a dataset.',
        blocks: [
          {
            type: 'points',
            items: [
              'For example, handling missing values, removing duplicate records, correcting incorrect data types and dealing with inconsistent values.',
              'It helps improve data quality before analysis or model training.',
            ],
          },
        ],
      },
    },
    {
      title: 'How do you check missing values in Pandas?',
      level: 'EASY',
      asked: 54,
      companies: ['Deloitte', 'IBM', 'Cognizant', 'Microsoft', 'Flipkart', 'Persistent Systems'],
      answer: {
        summary: 'We use isnull() or isna().',
        blocks: [
          {
            type: 'points',
            items: [
              'It returns the number of missing values in each column.',
            ],
          },
          {
            type: 'code',
            language: 'python',
            code: `print(df.isnull().sum())`,
          },
        ],
      },
    },
    {
      title: 'How do you handle missing values in Pandas?',
      level: 'MEDIUM',
      pro: true,
      asked: 51,
      companies: ['Flipkart', 'TCS', 'Wipro'],
      answer: {
        summary: 'There are different ways depending on the dataset.',
        blocks: [
          {
            type: 'points',
            items: [
              'Remove rows using dropna().',
              'Replace missing numerical  values using fillna()with mean or median.',
              'Replace missing categorical values with mode.',
            ],
          },
          {
            type: 'code',
            language: 'python',
            code: `df["Age"] = df["Age"].fillna(df["Age"].mean())`,
          },
        ],
      },
    },
    {
      title: 'What is the difference between dropna() and fillna()?',
      level: 'EASY',
      asked: 24,
      companies: ['Amazon', 'JPMorgan Chase', 'LTIMindtree', 'Deloitte', 'Bosch'],
      answer: {
        summary: 'dropna() removes rows or columns that has missing values, whereas fillna() replaces missing values with a specified value.',
        blocks: [
        ],
      },
    },
    {
      title: 'How do you remove duplicate records?',
      level: 'EASY',
      asked: 31,
      companies: ['Microsoft', 'Qualcomm', 'Adobe'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df = df.drop_duplicates()`,
          },
        ],
      },
    },
    {
      title: 'How do you filter rows based on a condition?',
      level: 'EASY',
      asked: 32,
      companies: ['Amazon', 'Infosys', 'Deloitte', 'PwC', 'Genpact'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `result = df[df["Age"] > 20]
print(result)`,
          },
        ],
      },
    },
    {
      title: 'How do you select a particular column?',
      level: 'EASY',
      asked: 50,
      companies: ['TCS', 'Infosys', 'Accenture', 'SAP', 'Oracle'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `print(df["Name"])

# Multiple columns
print(df[["Name", "Age"]])`,
          },
        ],
      },
    },
    {
      title: 'How do you add a new column to a DataFrame?',
      level: 'EASY',
      asked: 79,
      companies: ['Adobe', 'Deloitte', 'Persistent Systems'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df["Salary"] = [20000, 25000, 30000]`,
          },
        ],
      },
    },
    {
      title: 'How do you delete a column from a DataFrame?',
      level: 'EASY',
      asked: 49,
      companies: ['Accenture', 'Wipro', 'Hexaware', 'HCLTech', 'Flipkart', 'EY'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df = df.drop("Salary", axis=1)

# Here, axis=1 represents columns, while axis=0 represents rows.`,
          },
        ],
      },
    },
    {
      title: 'How do you change the name of a column?',
      level: 'EASY',
      asked: 56,
      companies: ['PwC', 'Infosys', 'Cyient', 'Qualcomm'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df = df.rename(columns={"Name": "Student_Name"})`,
          },
        ],
      },
    },
    {
      title: 'How do you change the data type of a column?',
      level: 'EASY',
      pro: true,
      asked: 53,
      companies: ['PwC', 'Bosch', 'Amazon', 'Deloitte'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df["Age"] = df["Age"].astype(int)`,
          },
        ],
      },
    },
    {
      title: 'How do you sort a DataFrame?',
      level: 'EASY',
      asked: 34,
      companies: ['Cyient', 'Tech Mahindra', 'PwC', 'KPMG'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df = df.sort_values(by="Age", ascending=True)

# This sorts the DataFrame by age in ascending order.`,
          },
        ],
      },
    },
    {
      title: 'What is GroupBy in Pandas?',
      level: 'MEDIUM',
      pro: true,
      asked: 36,
      companies: ['Siemens', 'Accenture', 'EY', 'Mphasis', 'Goldman Sachs', 'Google', 'JPMorgan Chase'],
      answer: {
        summary: 'groupby() is used to group data based on one or more columns and perform operations such as sum, average and count.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df.groupby("Department")["Salary"].mean()

# This calculates the average salary for each department.`,
          },
        ],
      },
    },
    {
      title: 'What is the difference between merge() and concat()?',
      level: 'MEDIUM',
      pro: true,
      asked: 50,
      companies: ['NVIDIA', 'JPMorgan Chase', 'Genpact'],
      answer: {
        blocks: [
          {
            type: 'points',
            items: [
              'merge() combines DataFrames based on common columns or keys, similar to SQL joins.',
              'concat() combines DataFrames along rows or columns.',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between apply() and map()?',
      level: 'MEDIUM',
      pro: true,
      asked: 34,
      companies: ['Adobe', 'NVIDIA', 'Amazon', 'Capgemini', 'Hexaware', 'TCS', 'HCLTech'],
      answer: {
        blocks: [
          {
            type: 'points',
            title: 'map()',
            items: [
              'map() is mainly used with a Series (single column).',
              'It applies a function to each element individually.',
              'It is useful for replacing or transforming values.',
            ],
          },
          {
            type: 'code',
            language: 'python',
            code: `import pandas as pd

s = pd.Series([1, 2, 3, 4])
result = s.map(lambda x: x * 2)

print(result)

0    2
1    4
2    6
3    8`,
          },
          {
            type: 'points',
            title: 'apply()',
            items: [
              'apply() can be used with both Series and DataFrame.',
              'With a Series, it applies a function to each element.',
              'With a DataFrame, it can apply a function row-wise (axis=1) or column-wise (axis=0).',
            ],
          },
          {
            type: 'code',
            language: 'python',
            code: `import pandas as pd

data = {
    "A": [10, 20, 30],
    "B": [5, 10, 15]
}
df = pd.DataFrame(data)

# Apply function column-wise
result = df.apply(lambda x: x.sum())

print(result)

A    60
B    30



# For row-wise operations
import pandas as pd

df = pd.DataFrame({
    "A": [10, 20, 30],
    "B": [5, 10, 15]
})

# Apply function row-wise
result = df.apply(lambda x: x.sum(), axis=1)

print(result)`,
          },
        ],
      },
    },
    {
      title: 'How do you find the number of unique values in a column?',
      level: 'EASY',
      asked: 71,
      companies: ['Bosch', 'Goldman Sachs', 'HCLTech', 'Wipro'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df["Name"].unique()        # Returns unique values
df["Name"].nunique()       # Returns count of unique values
df["Name"].value_counts()  # Returns frequency of each value`,
          },
        ],
      },
    },
    {
      title: 'What is value_counts() in Pandas?',
      level: 'EASY',
      asked: 57,
      companies: ['Infosys', 'PwC', 'LTIMindtree', 'NVIDIA', 'Oracle', 'Deloitte'],
      answer: {
        summary: 'It counts how frequently each unique value appears in a column.',
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `print(df["Department"].value_counts())`,
          },
        ],
      },
    },
    {
      title: 'How do you find the average salary from a DataFrame?',
      level: 'EASY',
      asked: 77,
      companies: ['Wipro', 'Cyient', 'NVIDIA', 'Zensar', 'Mphasis', 'Siemens', 'IBM'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `average = df["Salary"].mean()
print(average)`,
          },
        ],
      },
    },
    {
      title: 'How do you find the employee with the highest salary?',
      level: 'MEDIUM',
      asked: 23,
      companies: ['Adobe', 'KPMG', 'Genpact', 'Intel', 'Microsoft'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `result = df.loc[df["Salary"].idxmax()]
print(result)

# idxmax() returns the index of the row containing the maximum salary.`,
          },
        ],
      },
    },
    {
      title: 'How do you find rows where marks are greater than 80?',
      level: 'EASY',
      asked: 48,
      companies: ['Deloitte', 'Infosys', 'TCS', 'Accenture'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `result = df[df["Marks"] > 80]
print(result)`,
          },
        ],
      },
    },
    {
      title: 'How do you replace a particular value in a DataFrame?',
      level: 'EASY',
      asked: 71,
      companies: ['Persistent Systems', 'NVIDIA', 'Siemens'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df["Gender"] = df["Gender"].replace("M", "Male")`,
          },
        ],
      },
    },
    {
      title: 'How do you find the total number of missing values in a DataFrame?',
      level: 'EASY',
      pro: true,
      asked: 51,
      companies: ['Accenture', 'IBM', 'Hexaware', 'Infosys'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `total = df.isnull().sum().sum()
print(total)

# The first sum() counts missing values column-wise, 
# and the second sum() adds those counts to get the overall total`,
          },
        ],
      },
    },
    {
      title: 'How do you remove rows where a particular column has missing values?',
      level: 'EASY',
      asked: 54,
      companies: ['PwC', 'Zensar', 'Cognizant', 'KPMG', 'Siemens'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `df = df.dropna(subset=["Age"])

# This removes rows where the Age column has missing values.`,
          },
        ],
      },
    },
    {
      title: 'How do you calculate the correlation between numerical columns?',
      level: 'MEDIUM',
      pro: true,
      asked: 20,
      companies: ['Adobe', 'Wipro', 'Cyient', 'JPMorgan Chase'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `import pandas as pd

df = pd.DataFrame({
    "Age": [20, 25, 30, 35],
    "Salary": [20000, 30000, 40000, 50000],
    "Experience": [1, 2, 3, 4]
})

# Calculate correlation
result = df.corr()
print(result)

                 Age    Salary    Experience
Age              1.0     1.0         1.0
Salary           1.0     1.0         1.0
Experience       1.0     1.0         1.0

# Correlation helps us understand the relationship between numerical variables.`,
          },
        ],
      },
    },
    {
      title: 'How do you find the minimum and maximum values of a column?',
      level: 'EASY',
      asked: 36,
      companies: ['Infosys', 'LTIMindtree', 'Tech Mahindra', 'PwC', 'Genpact', 'NVIDIA', 'Amazon'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `print(df["Salary"].min())
print(df["Salary"].max())`,
          },
        ],
      },
    },
    {
      title: 'How do you iterate through rows of a DataFrame?',
      level: 'EASY',
      pro: true,
      asked: 51,
      companies: ['Wipro', 'Tech Mahindra', 'LTIMindtree', 'Intel'],
      answer: {
        blocks: [
          {
            type: 'code',
            language: 'python',
            code: `for index, row in df.iterrows():
    print(row["Name"], row["Age"])`,
          },
        ],
      },
    },
    {
      title: 'What is the typical data preprocessing workflow?',
      level: 'MEDIUM',
      pro: true,
      asked: 79,
      companies: ['Wipro', 'Accenture', 'Google', 'Deloitte', 'Tech Mahindra', 'Adobe'],
      answer: {
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Load the dataset.', text: 'Use Pandas read_csv() or read_excel().' },
              { title: 'Understand the data.', text: 'Use head(), info() and describe().' },
              { title: 'Clean the data.', text: 'Handle missing values, duplicates and incorrect data types.' },
              { title: 'Prepare the features.', text: 'Select relevant columns and encode categorical variables.' },
              { title: 'Split the dataset.', text: 'Separate training and testing data using Scikit-learn.' },
              { title: 'Train the model.', text: 'Fit the ML algorithm on training data.' },
              { title: 'Evaluate the model.', text: 'Check accuracy or other suitable evaluation metrics.' },
            ],
          },
        ],
      },
    },
  ],
};