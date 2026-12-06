// Topic: Statistics and Mathematics (AI category). Copy this file to add another topic, then import it in ../question-data.js
// Question format: see the template at the top of ../question-data.js

export const statisticsMath = {
  name: 'Statistics and Mathematics',
  slug: 'statistics-math',
  questions: [
    {
      title: 'What is conditional probability? How is independence different from mutual exclusivity?',
      level: 'EASY',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Conditional probability is P(A|B) = P(A and B) / P(B). Independent events do not affect each other; mutually exclusive events cannot co-occur.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Independent', items: ['Knowing B does not change A', 'P(A and B) = P(A) × P(B)', 'P(A|B) = P(A)'] },
            right: { title: 'Mutually exclusive', items: ['Cannot happen together: P(A and B) = 0', 'If both have non-zero probability, they are dependent', 'One occurring rules out the other'] },
          },
          { type: 'tip', text: 'Addition rule: P(A or B) = P(A) + P(B) − P(A and B).' },
        ],
      },
    },
    {
      title: 'State Bayes’ theorem and work through a medical test example.',
      level: 'MEDIUM',
      asked: 85,
      companies: [],
      answer: {
        summary: 'Bayes’ theorem flips a conditional probability: P(A|B) = P(B|A) × P(A) / P(B). Low base rates make most positives false.',
        blocks: [
          {
            type: 'steps',
            title: 'Example: disease affects 1%, test detects 99%, false-positive rate 5%',
            items: [
              { title: 'True positives', text: '0.99 × 0.01 = 0.0099' },
              { title: 'False positives', text: '0.05 × 0.99 = 0.0495' },
              { title: 'Posterior', text: 'P(disease | positive) = 0.0099 / 0.0594 ≈ 16.7%' },
            ],
          },
          { type: 'tip', text: 'The surprise comes from the low base rate. It is the same reason precision drops on imbalanced datasets. Naive Bayes and Bayesian updating build on this.' },
        ],
      },
    },
    {
      title: 'What are expectation and variance? What is linearity of expectation?',
      level: 'EASY',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Expectation is the probability-weighted average; variance measures spread. Expectation is linear even for dependent variables.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Expectation', text: 'E[X] is the probability-weighted average of the values X can take.' },
              { title: 'Variance', text: 'Var(X) = E[(X − mean)²] = E[X²] − (E[X])². Standard deviation is its square root.' },
              { title: 'Linearity', text: 'E[X + Y] = E[X] + E[Y] always, even if dependent. E[aX + b] = aE[X] + b.' },
              { title: 'Variance rules', text: 'Var(aX + b) = a²·Var(X). Var(X + Y) = Var(X) + Var(Y) only if uncorrelated.' },
            ],
          },
        ],
      },
    },
    {
      title: 'Which probability distributions should you know, and when do you use each?',
      level: 'MEDIUM',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Match the distribution to the data-generating process.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Bernoulli / Binomial', text: 'One yes/no trial; number of successes in n independent trials (mean np, variance np(1−p)).' },
              { title: 'Poisson / Exponential', text: 'Poisson: counts of rare events in an interval (mean = variance), e.g. requests per minute. Exponential: waiting time between events; memoryless.' },
              { title: 'Uniform', text: 'All values in a range equally likely.' },
              { title: 'Normal (Gaussian)', text: 'Bell curve from sums of many small effects. About 68%, 95%, 99.7% within 1, 2, 3 standard deviations.' },
              { title: 'Beta', text: 'Models probabilities (priors for rates).' },
              { title: 'Multinomial / Categorical', text: 'Generalize binomial and Bernoulli to many classes.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the law of large numbers, and how does it differ from the central limit theorem?',
      level: 'MEDIUM',
      asked: 60,
      companies: [],
      answer: {
        summary: 'LLN says where the sample mean ends up; CLT describes the shape of its fluctuations around that value.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Law of large numbers', items: ['As n grows, the sample mean converges to the true population mean'] },
            right: { title: 'Central limit theorem', items: ['As n grows, the sample mean’s distribution approaches normal', 'Mean = population mean, standard deviation = σ / √n'] },
          },
        ],
      },
    },
    {
      title: 'Explain the central limit theorem. When does it hold and when does it fail?',
      level: 'HARD',
      asked: 70,
      companies: [],
      answer: {
        summary: 'For means of i.i.d. observations with finite variance, the sampling distribution becomes normal, whatever the raw data looks like.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Holds', items: ['Independent, identically distributed observations with finite variance', 'n ≈ 30+ is a rule of thumb for moderately skewed data', 'Underpins confidence intervals and why t-tests work on non-normal data'] },
            right: { title: 'Fails or converges slowly', items: ['Heavy tails with infinite variance (e.g. Cauchy)', 'Strongly dependent data (time series, clustered)', 'Extremely skewed data or rare events with small samples'] },
          },
          { type: 'tip', text: 'It is about the sampling distribution of the mean, not the raw data becoming normal.' },
        ],
      },
    },
    {
      title: 'What is the difference between covariance and correlation?',
      level: 'EASY',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Covariance is unit-dependent; correlation is covariance scaled to −1 to 1.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Covariance: how two variables move together; size depends on units, no fixed range',
              'Pearson correlation = covariance / (product of standard deviations): between −1 and 1, unit-free',
              'Only captures linear relationships: y = x² on symmetric data has zero correlation',
              'Spearman’s rank correlation handles monotonic relationships and outliers better',
              'Correlation does not imply causation',
            ],
          },
        ],
      },
    },
    {
      title: 'Explain the Monty Hall problem.',
      level: 'MEDIUM',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Switching wins with probability 2/3; staying wins with 1/3.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Setup', text: 'Pick one of three doors; the host, who knows where the car is, opens another door with a goat and offers a switch' },
              { title: 'Your first pick', text: 'Is right 1/3 of the time' },
              { title: 'The reveal', text: 'Moves all the remaining 2/3 probability onto the other closed door' },
              { title: 'Check', text: 'List the three equally likely starting cases to confirm' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do you solve classic probability puzzle questions?',
      level: 'MEDIUM',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Define the sample space, count favorable outcomes or use the complement, state assumptions and sanity-check.',
        blocks: [
          {
            type: 'cards',
            title: 'Worked examples',
            items: [
              { title: 'At least one head in 3 flips', text: '1 − (1/2)³ = 7/8 (complement).' },
              { title: 'Two dice sum to 7', text: '6 favorable out of 36 = 1/6.' },
              { title: 'Expected waiting time', text: 'First head: 2 flips. First six on a die: 6 rolls (geometric, 1/p).' },
              { title: 'Birthday paradox', text: '23 people give above 50% chance of a shared birthday, because pairs grow quadratically.' },
            ],
          },
          { type: 'tip', text: 'State assumptions out loud and sanity-check with a quick simulation if allowed.' },
        ],
      },
    },
    {
      title: 'What is a p-value, and what does it not mean?',
      level: 'MEDIUM',
      asked: 85,
      companies: [],
      answer: {
        summary: 'The p-value is the probability of results at least as extreme as observed, assuming the null is true.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'It is', items: ['P(data at least this extreme | null true)', 'Small p (below alpha, often 0.05) means the data would be surprising under the null, so reject it'] },
            right: { title: 'It is not', items: ['The probability the null is true', 'The probability the result happened by chance', 'A measure of effect size or importance'] },
          },
          { type: 'tip', text: 'A tiny p with a huge sample can reflect a trivial effect. Always report effect size and a confidence interval.' },
        ],
      },
    },
    {
      title: 'Explain hypothesis testing step by step.',
      level: 'EASY',
      asked: 75,
      companies: [],
      answer: {
        summary: 'State hypotheses, pick alpha and a test, compute the statistic, decide, and check assumptions.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Hypotheses', text: 'Null: no effect or difference. Alternative: there is an effect' },
              { title: 'Choose alpha and test', text: 'e.g. alpha 0.05; t-test, z-test, chi-square or ANOVA as appropriate' },
              { title: 'Compute', text: 'Test statistic and p-value from the sample' },
              { title: 'Decide', text: 'If p < alpha reject the null; otherwise fail to reject (not proof the null is true)' },
              { title: 'Check and report', text: 'Assumptions (independence, normality or large sample, equal variances) and effect size' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is a confidence interval, and how do you interpret a 95% interval?',
      level: 'MEDIUM',
      asked: 75,
      companies: [],
      answer: {
        summary: 'A range of plausible parameter values. A 95% interval is about the procedure, not this one interval.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Built as estimate ± critical value × standard error',
              'If sampling were repeated many times, about 95% of such intervals would contain the true value',
              'It does not mean a 95% probability that this particular interval contains it',
              'Larger samples give narrower intervals; higher confidence gives wider ones',
            ],
          },
        ],
      },
    },
    {
      title: 'What are Type I and Type II errors, significance level and statistical power?',
      level: 'MEDIUM',
      asked: 75,
      companies: [],
      answer: {
        summary: 'Type I is a false positive (probability alpha), Type II a false negative (probability beta), power is 1 − beta.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Type I error', text: 'Rejecting a true null. Probability = alpha.' },
              { title: 'Type II error', text: 'Failing to reject a false null. Probability = beta.' },
              { title: 'Power = 1 − beta', text: 'Probability of detecting a real effect. Rises with larger n, larger effect, higher alpha, lower noise.' },
            ],
          },
          { type: 'tip', text: 'Tradeoff: lowering alpha reduces false positives but raises false negatives at the same sample size. Use a power analysis to pick sample size before the experiment.' },
        ],
      },
    },
    {
      title: 'When do you use a t-test, z-test, chi-square test and ANOVA?',
      level: 'MEDIUM',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Pick by data type and number of groups.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'z-test', text: 'Compare a mean when population variance is known or the sample is very large.' },
              { title: 't-test', text: 'Compare means when variance is estimated from the sample (one-sample, two-sample, paired).' },
              { title: 'Chi-square', text: 'Association between two categorical variables, or goodness of fit.' },
              { title: 'ANOVA', text: 'Compare means across three or more groups (F-test); follow with post-hoc tests.' },
            ],
          },
          { type: 'tip', text: 'Non-parametric alternatives (Mann-Whitney U, Wilcoxon) when normality or outlier assumptions fail.' },
        ],
      },
    },
    {
      title: 'How would you design and analyze an A/B test?',
      level: 'HARD',
      pro: true,
      asked: 85,
      companies: [],
      answer: {
        summary: 'Define metrics up front, size the test with a power analysis, run it properly without peeking, and report effect size with intervals.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Design', text: 'One primary metric (e.g. conversion), guardrail metrics, a clear hypothesis; randomize users into control and treatment' },
              { title: 'Size it', text: 'Pick minimum detectable effect, significance level and power; compute sample size and duration before starting' },
              { title: 'Run it', text: 'Full business cycles (whole weeks); do not stop early when p dips below 0.05 (peeking inflates false positives); check sample ratio mismatch' },
              { title: 'Analyze', text: 'Two-proportion z-test or t-test; report effect size with a confidence interval; consider practical significance' },
            ],
          },
          { type: 'tip', text: 'Watch for novelty effects, interference between users, and multiple variants.' },
        ],
      },
    },
    {
      title: 'What is the multiple comparisons problem, and how do you handle it?',
      level: 'MEDIUM',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Many tests at alpha 0.05 make false positives likely. Correct for it or limit the comparisons.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              '20 independent tests at 0.05: about a 64% chance of at least one false positive',
              'Bonferroni: divide alpha by the number of tests (simple but conservative)',
              'Holm: a less conservative step-down version',
              'Benjamini-Hochberg: controls the false discovery rate, better when testing many features or metrics',
              'Pre-register the primary hypothesis and limit comparisons',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between correlation and causation, and how can you establish causality?',
      level: 'MEDIUM',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Correlation can come from causation in either direction, a confounder, or chance. Randomization is the gold standard for causal claims.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'With an experiment', items: ['Randomized controlled experiments (A/B tests)', 'Randomization balances confounders'] },
            right: { title: 'Without one', items: ['Difference-in-differences', 'Instrumental variables', 'Regression discontinuity', 'Propensity-score matching', 'Controlling for confounders', 'Each has assumptions you must defend'] },
          },
        ],
      },
    },
    {
      title: 'What is the difference between maximum likelihood estimation (MLE) and maximum a posteriori (MAP)?',
      level: 'HARD',
      asked: 60,
      companies: [],
      answer: {
        summary: 'MLE maximizes the likelihood; MAP also includes a prior, which acts like regularization.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'MLE', items: ['Maximize P(data | θ)', 'No prior'] },
            right: { title: 'MAP', items: ['Maximize P(data | θ) × P(θ)', 'Gaussian prior = L2 regularization', 'Laplace prior = L1 regularization'] },
          },
          { type: 'tip', text: 'With lots of data the likelihood dominates and the two estimates converge.' },
        ],
      },
    },
    {
      title: 'What is the difference between frequentist and Bayesian statistics?',
      level: 'MEDIUM',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Frequentists treat parameters as fixed; Bayesians give them distributions and update priors with data.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Frequentist', items: ['Parameters are fixed unknowns', 'Probability = long-run frequency of data', 'p-values and confidence intervals'] },
            right: { title: 'Bayesian', items: ['Parameters have probability distributions', 'Prior × likelihood gives a posterior', 'Credible intervals and direct probability statements', 'Handles small data; cost is choosing priors and heavier computation (MCMC, variational inference)'] },
          },
        ],
      },
    },
    {
      title: 'How do outliers, skewness and the choice of mean versus median affect analysis?',
      level: 'MEDIUM',
      asked: 55,
      companies: [],
      answer: {
        summary: 'The mean is pulled by outliers; the median is robust. Investigate outliers before removing them.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Incomes 25, 28, 30, 32, 35 and 5,000 (thousands): the mean is dominated by the outlier, the median stays representative',
              'Right-skewed data has mean above median; consider log transforms, winsorizing or robust statistics',
              'Detect outliers with the 1.5 × IQR rule, z-scores or plots; decide if they are errors or real signal',
              'Kurtosis: heavy tails mean more extreme values than a normal distribution',
            ],
          },
        ],
      },
    },
    {
      title: 'What is sampling bias, and how do you avoid it?',
      level: 'EASY',
      asked: 55,
      companies: [],
      answer: {
        summary: 'It happens when the sample does not represent the population.',
        blocks: [
          {
            type: 'points',
            title: 'Types and fixes',
            items: [
              'Types: selection bias (who gets in), survivorship bias, non-response bias, measurement bias',
              'Avoid with random or stratified sampling, clear inclusion criteria, follow-up on non-responders, checking demographics against the population',
              'In ML the equivalent is training data that does not match production data, hurting generalization',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the dot product, and how does it relate to cosine similarity?',
      level: 'EASY',
      asked: 75,
      companies: [],
      answer: {
        summary: 'The dot product is the sum of component products; dividing by the vector norms gives cosine similarity.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Geometrically: product of lengths × cosine of the angle between them',
              'Zero means orthogonal; large positive means similar direction',
              'Cosine similarity = dot product / product of norms: ignores length, range −1 to 1, default for embeddings',
              'For unit-normalized vectors, dot product and cosine are identical, and Euclidean distance is a monotonic function of them',
            ],
          },
        ],
      },
    },
    {
      title: 'How does matrix multiplication work, and what are the shape rules?',
      level: 'EASY',
      asked: 70,
      companies: [],
      answer: {
        summary: '(m×n) times (n×p) gives (m×p). Inner dimensions must match and each output entry is a row–column dot product.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Associative and distributive but not commutative: AB is generally not BA',
              'Cost is about m × n × p operations, which is why networks batch inputs and run on GPUs',
              'Transpose rule: (AB)ᵀ = BᵀAᵀ',
              'Checking shapes is the quickest way to catch bugs',
            ],
          },
        ],
      },
    },
    {
      title: 'What are eigenvalues and eigenvectors, and what is their intuition?',
      level: 'MEDIUM',
      asked: 80,
      companies: [],
      answer: {
        summary: 'An eigenvector keeps its direction under A and is only scaled by the eigenvalue: Av = λv.',
        blocks: [
          {
            type: 'steps',
            title: 'How to find them',
            items: [
              { title: 'Eigenvalues', text: 'Solve det(A − λI) = 0' },
              { title: 'Eigenvectors', text: 'Solve (A − λI)v = 0 for each λ' },
              { title: 'Example', text: 'For triangular [[3, 1], [0, 2]], eigenvalues are the diagonal entries, 3 and 2' },
            ],
          },
          { type: 'tip', text: 'Intuition: principal directions of a transformation and the scaling along each. Hessian eigenvalues describe loss-surface curvature; covariance eigenvalues describe variance along principal directions.' },
        ],
      },
    },
    {
      title: 'What is singular value decomposition (SVD), and how does it differ from eigendecomposition?',
      level: 'HARD',
      pro: true,
      asked: 70,
      companies: [],
      answer: {
        summary: 'SVD factors any matrix as UΣVᵀ. Eigendecomposition needs a square, diagonalizable matrix.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'SVD', items: ['Works for any shape', 'A = UΣVᵀ, U and V orthogonal, Σ non-negative singular values in decreasing order', 'Always exists', 'Singular values = √ eigenvalues of AᵀA'] },
            right: { title: 'Eigendecomposition', items: ['Square matrices only', 'Must be diagonalizable'] },
          },
          {
            type: 'points',
            title: 'Uses',
            items: ['Low-rank approximation (top k singular values give the best rank-k approximation)', 'PCA', 'Recommender systems', 'Noise reduction', 'Pseudo-inverses'],
          },
        ],
      },
    },
    {
      title: 'How are PCA, eigenvectors and SVD connected?',
      level: 'HARD',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Principal components are eigenvectors of the covariance matrix, equivalently right singular vectors of the centered data. SVD is the preferred way to compute them.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Center the data', text: 'Subtract the mean of each feature' },
              { title: 'Covariance route', text: 'Eigenvectors of the covariance matrix are the principal components; eigenvalues are the variance along each' },
              { title: 'SVD route', text: 'Right singular vectors of the centered data are the components; squared singular values / (n−1) are the variances' },
              { title: 'Choose k', text: 'Explained variance ratio = eigenvalue / sum of all eigenvalues' },
            ],
          },
        ],
      },
    },
    {
      title: 'What are rank, linear independence and invertibility?',
      level: 'MEDIUM',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Rank counts independent columns; a square matrix is invertible only when it has full rank.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Vectors are linearly independent if none is a combination of the others',
              'Invertible: full rank, non-zero determinant, no zero eigenvalue; otherwise singular',
              'Multicollinear features make XᵀX nearly singular and regression coefficients unstable; fix by removing features or regularizing',
              'Low-rank structure is exploited in compression and in LoRA',
            ],
          },
        ],
      },
    },
    {
      title: 'When does a matrix inverse exist, and why do we avoid computing it explicitly?',
      level: 'MEDIUM',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Only square, full-rank matrices have inverses, and solving the system directly is faster and more stable.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Non-square or singular matrices use the pseudo-inverse (via SVD)',
              'Normal equation w = (XᵀX)⁻¹Xᵀy: in practice solve with QR or Cholesky, or use gradient descent',
              'Explicit inversion costs about n³ operations and amplifies rounding errors when the condition number is large',
            ],
          },
        ],
      },
    },
    {
      title: 'What are the L1, L2 and Frobenius norms, and how do they relate to regularization?',
      level: 'MEDIUM',
      asked: 65,
      companies: [],
      answer: {
        summary: 'L1 sums absolute values, L2 is the usual length, Frobenius is L2 on matrix entries. L1 promotes sparsity, L2 shrinks evenly.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'L1 (Lasso)', items: ['Sum of absolute values', 'Promotes sparsity', 'L1 ball has corners on the axes, so solutions land on sparse points'] },
            right: { title: 'L2 (Ridge, weight decay)', items: ['√ of sum of squares', 'Shrinks weights evenly', 'L2 ball is round'] },
          },
          { type: 'tip', text: 'Frobenius norm = L2 norm of a matrix’s entries. Gradient clipping and normalization layers also use norms.' },
        ],
      },
    },
    {
      title: 'What is a positive definite matrix, and why does it matter in ML?',
      level: 'HARD',
      asked: 50,
      companies: [],
      answer: {
        summary: 'A symmetric matrix with xᵀAx > 0 for all non-zero x, equivalently all eigenvalues positive.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Positive semi-definite allows zero eigenvalues',
              'Covariance matrices are PSD; kernel (Gram) matrices must be too',
              'Positive definite Hessian at a critical point means a local minimum; a convex quadratic has a PSD Hessian everywhere',
              'Cholesky decomposition solves positive definite systems quickly and stably',
            ],
          },
        ],
      },
    },
    {
      title: 'What are orthogonal matrices and orthonormal bases, and why are they useful?',
      level: 'MEDIUM',
      asked: 45,
      companies: [],
      answer: {
        summary: 'Orthogonal matrices satisfy QᵀQ = I, so the inverse is the transpose and norms are preserved.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Preserve lengths and angles (rotation or reflection): numerically very stable',
              'Orthonormal bases make coordinates easy: just dot products',
              'PCA and SVD produce them',
              'Orthogonal initialization helps keep gradients stable in deep networks',
            ],
          },
        ],
      },
    },
    {
      title: 'How do you choose between cosine similarity, dot product and Euclidean distance for embeddings?',
      level: 'MEDIUM',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Match the metric the embedding model was trained with, and normalize if an inner-product index must emulate cosine.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Cosine', text: 'Direction only. Best when magnitude is not meaningful (text embeddings).' },
              { title: 'Dot product', text: 'Considers magnitude. Used in attention and when magnitude encodes confidence.' },
              { title: 'Euclidean', text: 'Absolute closeness. Suits k-means clustering; sensitive to scale and degrades in high dimensions.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is a gradient, and how does gradient descent use it?',
      level: 'EASY',
      asked: 85,
      companies: [],
      answer: {
        summary: 'The gradient points toward steepest increase; gradient descent steps the opposite way.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Gradient = vector of partial derivatives; perpendicular to level curves',
              'Update: θ_new = θ_old − α × ∇loss, α = learning rate',
              'Too large α overshoots or diverges; too small converges slowly',
              'For a smooth function, convergence needs α below about 2 / L (L = Lipschitz constant of the gradient)',
              'Stochastic and mini-batch variants estimate the gradient from a subset',
            ],
          },
        ],
      },
    },
    {
      title: 'How does the chain rule power backpropagation, and what is a Jacobian?',
      level: 'MEDIUM',
      asked: 70,
      companies: [],
      answer: {
        summary: 'A network is a long composition of functions, so the loss gradient is a product of layer-wise derivatives computed output to input.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Chain rule: d f(g(x)) = f′(g(x)) · g′(x)',
              'Jacobian: matrix of all first-order partial derivatives of a vector function (rows = outputs, columns = inputs)',
              'Backprop multiplies Jacobians (in practice vector-Jacobian products) layer by layer',
              'Long products of Jacobians below or above 1 are the math behind vanishing and exploding gradients',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the Hessian, and what does it tell you about the loss surface?',
      level: 'HARD',
      pro: true,
      asked: 60,
      companies: [],
      answer: {
        summary: 'The Hessian holds second derivatives and describes curvature; its eigenvalues classify critical points.',
        blocks: [
          {
            type: 'cards',
            title: 'At a critical point (zero gradient)',
            items: [
              { title: 'All eigenvalues positive', text: 'Local minimum.' },
              { title: 'All negative', text: 'Local maximum.' },
              { title: 'Mixed signs', text: 'Saddle point.' },
            ],
          },
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Newton’s method uses the Hessian for better steps, but costs ~n² memory and n³ time: impractical for millions of parameters',
              'Adam and quasi-Newton methods approximate curvature cheaply',
              'In high-dimensional deep learning losses, saddle points are far more common than bad local minima',
            ],
          },
        ],
      },
    },
    {
      title: 'What is a convex function, and why does convexity matter for optimization?',
      level: 'MEDIUM',
      asked: 60,
      companies: [],
      answer: {
        summary: 'For convex functions every local minimum is global, so gradient descent reaches the optimum.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Convex: the line segment between any two points lies above the graph; equivalently the Hessian is PSD',
              'Linear regression, logistic regression (cross-entropy) and SVMs have convex losses',
              'Neural networks are non-convex: training finds good but not provably optimal solutions',
            ],
          },
        ],
      },
    },
    {
      title: 'Why use cross-entropy instead of mean squared error for classification?',
      level: 'MEDIUM',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Cross-entropy matches the probabilistic model and keeps gradients large when predictions are confidently wrong.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'MSE with sigmoid/softmax', items: ['Non-convex in the weights', 'Gradient shrinks when the output saturates', 'Confidently wrong predictions learn slowly'] },
            right: { title: 'Cross-entropy', items: ['From maximum likelihood for Bernoulli or categorical models', 'Gradient w.r.t. logits = predicted probability − label, large when wrong', 'Logistic regression with cross-entropy is convex'] },
          },
        ],
      },
    },
    {
      title: 'What are entropy and cross-entropy, and what is the entropy of a biased coin?',
      level: 'MEDIUM',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Entropy is average uncertainty; cross-entropy is the average code length when using the wrong distribution.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Entropy H(p) = −Σ p(x) log p(x): maximal for uniform, zero for a certain outcome',
              'Fair coin: 1 bit. Coin landing heads 90% of the time: about 0.47 bits',
              'Cross-entropy H(p, q) = −Σ p(x) log q(x): bits needed to encode events from p using a code built for q',
              'Used as the classification loss: p = true labels, q = predicted probabilities',
            ],
          },
        ],
      },
    },
    {
      title: 'What is KL divergence, and how does it relate to cross-entropy?',
      level: 'HARD',
      asked: 70,
      companies: [],
      answer: {
        summary: 'KL measures the extra information lost using q to approximate p. H(p, q) = H(p) + KL(p‖q).',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'KL(p‖q) = Σ p(x) log(p(x)/q(x)); always ≥ 0, zero only when p = q',
              'Entropy of true labels H(p) is constant, so minimizing cross-entropy equals minimizing KL from truth to model',
              'Used in VAEs, knowledge distillation, t-SNE, and the KL penalty keeping a model close to a reference in RLHF',
            ],
          },
        ],
      },
    },
    {
      title: 'Is KL divergence a distance metric?',
      level: 'HARD',
      asked: 55,
      companies: [],
      answer: {
        summary: 'No: it is asymmetric and violates the triangle inequality.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Forward KL (p to q)', items: ['Mode-covering', 'q is pushed to cover all regions where p has mass'] },
            right: { title: 'Reverse KL (q to p)', items: ['Mode-seeking', 'q concentrates on a single mode'] },
          },
          { type: 'tip', text: 'For a symmetric measure use Jensen-Shannon divergence (symmetrized, bounded) or the Wasserstein distance.' },
        ],
      },
    },
    {
      title: 'What is mutual information, and how is information gain used in decision trees?',
      level: 'HARD',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Mutual information is the reduction in uncertainty about one variable from knowing another; information gain applies it to tree splits.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'I(X; Y) = H(Y) − H(Y | X); zero if independent; captures nonlinear dependence, unlike correlation',
              'Information gain = parent entropy − weighted entropy of children; pick the split with highest gain (or lowest Gini impurity)',
              'Also used for feature selection',
            ],
          },
        ],
      },
    },
    {
      title: 'What are Lagrange multipliers, and where does constrained optimization appear in ML?',
      level: 'HARD',
      asked: 45,
      companies: [],
      answer: {
        summary: 'Add the constraint to the objective via λ and set the gradient to zero. At the solution the gradients of f and g are parallel.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Optimize f(x) subject to g(x) = 0: Lagrangian f(x) + λ·g(x)',
              'Inequality constraints use KKT conditions',
              'ML examples: the SVM margin problem and its dual (which leads to kernels)',
              'Regularization viewed as a constraint: minimize loss subject to a bound on the weight norm',
            ],
          },
        ],
      },
    },
    {
      title: 'How do you compute the derivative of the sigmoid and softmax, and why does it matter?',
      level: 'MEDIUM',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Sigmoid’s derivative saturates, explaining vanishing gradients; softmax with cross-entropy collapses to p − y.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Sigmoid', text: 's(x) = 1/(1 + e^(−x)); derivative s(x)(1 − s(x)), max 0.25 at x = 0, near zero for large |x| (vanishing gradients).' },
              { title: 'Softmax', text: 'p_i = e^(z_i) / Σ e^(z_j); derivative p_i(1 − p_i) w.r.t. its own logit and −p_i·p_j w.r.t. another.' },
              { title: 'With cross-entropy', text: 'Gradient w.r.t. logits collapses to p − y, which is why the fused loss is simple and stable.' },
            ],
          },
        ],
      },
    },
  ],
};