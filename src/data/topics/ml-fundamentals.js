// Topic: Machine Learning Fundamentals (AI category). Copy this file to add another topic, then import it in ../question-data.js
export const mlFundamentals = {
  name: 'Machine Learning Fundamentals',
  slug: 'ml-fundamentals',
  questions: [
    {
      title: 'What is the bias-variance tradeoff?',
      level: 'EASY', asked: 80, companies: ['Goldman Sachs', 'IBM', 'Accenture', 'Walmart', 'Lenovo', 'Red Hat', 'Snap', 'EY', 'Samsung', 'Google', 'Snowflake', 'GitLab', 'Tesla', 'Ericsson', 'Airbnb'],
      answer: {
        summary: 'Bias is error from overly simple assumptions; variance is error from sensitivity to training data. More complexity lowers bias but raises variance.',
        blocks: [
          { type: 'compare',
            left: { title: 'High bias (underfitting)', items: ['Misses real patterns', 'Train and validation error both high', 'Fix: richer features, flexible model, less regularization'] },
            right: { title: 'High variance (overfitting)', items: ['Fits noise', 'Low train error, high validation error', 'Fix: more data, regularization, simpler model, bagging, early stopping'] } },
          { type: 'tip', text: 'Expected error = bias squared + variance + irreducible noise. Diagnose with learning curves.' },
        ],
      },
    },
    {
      title: 'What is overfitting, and how do you detect and prevent it?',
      level: 'EASY', asked: 76, companies: ['Visa', 'Intel', 'Adobe', 'LTIMindtree', 'Cisco', 'Samsung', 'Ericsson', 'Google', 'MongoDB', 'ServiceNow', 'EY', 'Dell'],
      answer: {
        summary: 'The model memorizes noise and performs poorly on unseen data, e.g. 95% train accuracy but about 70% validation.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Detect', text: 'Compare training and validation metrics, plot learning curves, use cross-validation.' },
            { title: 'Prevent', text: 'More or augmented data, regularization (L1/L2, dropout), simpler models, tree pruning, feature selection, early stopping, ensembling.' },
            { title: 'Underfitting', text: 'The opposite: both train and validation are poor, so add capacity or better features.' },
          ] },
        ],
      },
    },
    {
      title: 'What is the difference between L1 and L2 regularization?',
      level: 'EASY', asked: 72, companies: ['Databricks', 'Akamai', 'Juniper', 'Cisco', 'ServiceNow', 'NetApp', 'Arista', 'EY', 'Walmart', 'Razorpay', 'HCL', 'KPMG', 'Dropbox'],
      answer: {
        summary: 'Both penalize coefficient size; L1 zeroes weights out, L2 shrinks them smoothly.',
        blocks: [
          { type: 'compare',
            left: { title: 'L1 (Lasso)', items: ['Penalizes sum of absolute weights', 'Drives some weights to exactly zero', 'Feature selection, sparse models'] },
            right: { title: 'L2 (Ridge)', items: ['Penalizes sum of squared weights', 'Shrinks all weights toward zero', 'Handles correlated features well'] } },
          { type: 'tip', text: 'Elastic Net mixes both. Tune the penalty strength (lambda or alpha) with cross-validation.' },
        ],
      },
    },
    {
      title: 'What is cross-validation and why is it used?',
      level: 'EASY', asked: 65, companies: ['Ola', 'IBM', 'Intel', 'Texas Instruments', 'Siemens', 'VMware', 'Amazon', 'Shopify', 'Twilio', 'Freshworks', 'Snap', 'Morgan Stanley'],
      answer: {
        summary: 'Train on k-1 folds, validate on the remaining one, and average the k scores.',
        blocks: [
          { type: 'points', items: [
            'More reliable generalization estimate than a single split; uses limited data well; also used for hyperparameter tuning',
            'Stratified k-fold for imbalanced classification',
            'Time series: forward-chaining splits (e.g. TimeSeriesSplit); random shuffling leaks the future',
          ] },
        ],
      },
    },
    {
      title: 'What is data leakage and how would you detect it?',
      level: 'MEDIUM', asked: 70, companies: ['Adobe', 'Meesho', 'HCL', 'Spotify', 'Nvidia', 'Slack', 'Flipkart', 'Morgan Stanley', 'Stripe', 'Cisco', 'Mphasis', 'IBM', 'Broadcom'],
      answer: {
        summary: 'Information unavailable at prediction time sneaks into training, giving unrealistically good validation scores.',
        blocks: [
          { type: 'compare',
            left: { title: 'Causes and signs', items: ['Scaling or imputing on the full dataset before splitting', 'Features derived from the target', 'Duplicates across train and test; random splits of time-ordered data', 'Suspiciously high scores; one outsized feature importance; train-to-production gap'] },
            right: { title: 'Prevention', items: ['Split first', 'Fit all preprocessing on training only (use a pipeline)', 'Split by group or time when rows are not independent', 'Review every feature for availability at prediction time'] } },
        ],
      },
    },
    {
      title: 'What is the difference between supervised, unsupervised, semi-supervised and reinforcement learning?',
      level: 'EASY', asked: 58, companies: ['Twilio', 'Juniper', 'Salesforce', 'Uber', 'Accenture', 'VMware', 'Qualcomm', 'Amazon', 'Meta', 'Intel', 'Arista', 'Wipro', 'Akamai'],
      answer: {
        summary: 'They differ in what signal the model learns from.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Supervised', text: 'Labeled examples; classification and regression.' },
            { title: 'Unsupervised', text: 'Structure without labels: clustering, dimensionality reduction, anomaly detection.' },
            { title: 'Semi-supervised', text: 'Small labeled set plus a large unlabeled set; useful when labeling is expensive.' },
            { title: 'Reinforcement', text: 'An agent learns a policy by interacting with an environment to maximize cumulative reward.' },
          ] },
        ],
      },
    },
    {
      title: 'Do we need to scale features? Which models care?',
      level: 'EASY', asked: 61, companies: ['Barclays', 'Wipro', 'Tech Mahindra', 'Spotify', 'Visa', 'Oracle', 'Meta', 'Tesla', 'KPMG', 'Nokia', 'IBM', 'Samsung', 'Adobe'],
      answer: {
        summary: 'Scale for distance-based or gradient-based models; trees do not care.',
        blocks: [
          { type: 'compare',
            left: { title: 'Need scaling', items: ['KNN, SVM, k-means, PCA', 'Regularized linear models', 'Neural networks'] },
            right: { title: 'Do not', items: ['Decision tree, random forest, gradient boosting', 'Splits depend on ordering, not magnitude'] } },
          { type: 'tip', text: 'Standardization or min-max; robust scaling with outliers. Fit the scaler on training data only and reuse it on validation and test.' },
        ],
      },
    },
    {
      title: 'How do you handle missing data?',
      level: 'EASY', asked: 63, companies: ['Capgemini', 'ServiceNow', 'Nagarro', 'Persistent', 'LinkedIn', 'PhonePe', 'Atlassian', 'Netflix', 'Akamai', 'Honeywell', 'Nvidia', 'SAP', 'Ericsson', 'F5'],
      answer: {
        summary: 'Understand why it is missing first, then choose between dropping, imputing or native handling.',
        blocks: [
          { type: 'points', items: [
            'Is it random, dependent on other features, or dependent on the value itself? How much is missing?',
            'Drop rows or columns if little is lost; impute with mean, median or mode; model-based imputation (KNN, iterative)',
            'XGBoost and LightGBM handle missing values natively',
            'Add a missing-indicator feature when missingness carries signal',
            'Fit imputers on training data only',
          ] },
        ],
      },
    },
    {
      title: 'How would you handle a dataset where only 1% of examples are positive?',
      level: 'MEDIUM', asked: 74, companies: ['Juniper', 'Persistent', 'Arista', 'LinkedIn', 'HCL', 'Tesla', 'Siemens', 'ServiceNow', 'Cognizant', 'Zomato', 'Samsung', 'Google'],
      answer: {
        summary: 'Avoid accuracy, treat the imbalance at data and algorithm level, and tune the threshold.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Metrics', text: 'Precision, recall, F1 and PR-AUC. Predicting all negatives gives 99% accuracy.' },
            { title: 'Data level', text: 'Oversample, undersample or SMOTE on the training set only; never resample validation or test.' },
            { title: 'Algorithm level', text: 'Class weights, cost-sensitive loss, scale-positive-weight in gradient boosting.' },
            { title: 'Process', text: 'Stratified splits, tune the decision threshold for business cost; consider anomaly detection if positives are extremely rare.' },
          ] },
        ],
      },
    },
    {
      title: 'How does linear regression work, and what are its assumptions?',
      level: 'MEDIUM', asked: 59, companies: ['Freshworks', 'Snap', 'Razorpay', 'Morgan Stanley', 'Shopify', 'Amazon', 'Capgemini', 'MediaTek', 'Arista', 'Microsoft', 'Wipro', 'Google', 'Texas Instruments'],
      answer: {
        summary: 'Fits a line or hyperplane minimizing the sum of squared errors, via normal equation or gradient descent.',
        blocks: [
          { type: 'points', title: 'Assumptions', items: [
            'Linear relationship; independent errors',
            'Constant error variance (homoscedasticity); roughly normal residuals',
            'Little multicollinearity',
          ] },
          { type: 'tip', text: 'Check residual plots and VIF; outliers distort the fit. Fix with transformations, polynomial features, Ridge or Lasso, or dropping correlated features.' },
        ],
      },
    },
    {
      title: 'How does logistic regression differ from linear regression?',
      level: 'EASY', asked: 66, companies: ['Tech Mahindra', 'Meesho', 'Broadcom', 'TCS', 'Nagarro', 'Visa', 'Arista', 'Twilio', 'Apple', 'Cisco', 'HPE', 'Google'],
      answer: {
        summary: 'Linear predicts a continuous value; logistic predicts a class probability via the sigmoid.',
        blocks: [
          { type: 'points', items: [
            'Linear combination of features through sigmoid gives 0 to 1; threshold (0.5 default) picks the class',
            'Trained by minimizing log loss (cross-entropy), not squared error',
            'Coefficients are changes in log-odds; multi-class uses softmax',
          ] },
        ],
      },
    },
    {
      title: 'How does a decision tree work, and how do you stop it from overfitting?',
      level: 'EASY', asked: 62, companies: ['Twilio', 'Qualcomm', 'Wipro', 'Juniper', 'Jio', 'Cisco', 'IBM', 'Nokia', 'Apple', 'Ericsson', 'Palo Alto Networks', 'Nvidia', 'JPMorgan'],
      answer: {
        summary: 'It splits on the feature and threshold that best separate the target; deep trees memorize.',
        blocks: [
          { type: 'points', items: [
            'Gini impurity or entropy (information gain) for classification; variance reduction for regression',
            'Easy to interpret, needs no scaling, but deep trees have high variance',
            'Control with max depth, minimum samples per leaf or split, pruning, or an ensemble',
          ] },
        ],
      },
    },
    {
      title: 'How does a random forest improve on a single decision tree?',
      level: 'MEDIUM', asked: 64, companies: ['Slack', 'Bosch', 'TCS', 'Texas Instruments', 'Dell', 'Databricks', 'Nokia', 'LTIMindtree', 'MongoDB', 'Red Hat', 'Razorpay', 'Morgan Stanley'],
      answer: {
        summary: 'Many decorrelated trees averaged together sharply reduce variance while keeping bias low.',
        blocks: [
          { type: 'points', items: [
            'Each tree uses a bootstrap sample of rows and a random subset of features at every split',
            'Predictions averaged (or majority vote)',
            'Out-of-bag samples give a free validation estimate; feature importance as a by-product',
            'Trade-offs: less interpretable, slower prediction with many trees',
          ] },
        ],
      },
    },
    {
      title: 'What is the difference between bagging and boosting?',
      level: 'MEDIUM', asked: 68, companies: ['Mphasis', 'HCL', 'Datadog', 'PwC', 'Samsung', 'Accenture', 'Broadcom', 'TCS', 'Morgan Stanley', 'Snap', 'Apple', 'Paytm', 'Airtel'],
      answer: {
        summary: 'Bagging trains in parallel to cut variance; boosting trains sequentially to cut bias.',
        blocks: [
          { type: 'compare',
            left: { title: 'Bagging', items: ['Parallel models on random resamples', 'Mainly reduces variance', 'Random forest'] },
            right: { title: 'Boosting', items: ['Sequential, each focusing on previous errors', 'Mainly reduces bias', 'AdaBoost, gradient boosting, XGBoost'] } },
          { type: 'tip', text: 'Boosting often reaches higher accuracy but is more sensitive to noisy labels and overfitting.' },
        ],
      },
    },
    {
      title: 'How does gradient boosting work, and which XGBoost hyperparameters matter most?',
      level: 'HARD', pro: true, asked: 71, companies: ['Cognizant', 'Swiggy', 'Arista', 'Tech Mahindra', 'Intel', 'Mphasis', 'Oracle', 'Slack', 'Meesho', 'HCL', 'TCS', 'Honeywell', 'Ericsson', 'NetApp'],
      answer: {
        summary: 'Shallow trees are added one at a time, each fit to the negative gradient (residual errors) of the current ensemble.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Mechanism', text: 'Each tree output is added with a small learning rate.' },
            { title: 'Key hyperparameters', text: 'Learning rate (eta), number of trees, max depth, min child weight, subsample and colsample ratios, L1/L2 terms.' },
            { title: 'Generalization', text: 'Lower learning rate plus more trees; use early stopping on a validation set.' },
            { title: 'Libraries', text: 'XGBoost, LightGBM, CatBoost: regularization, native missing values, fast on tabular data.' },
          ] },
        ],
      },
    },
    {
      title: 'When would you choose logistic regression over a random forest?',
      level: 'MEDIUM', asked: 52, companies: ['Twilio', 'Ericsson', 'Cisco', 'PhonePe', 'Wipro', 'Tesla', 'TCS', 'Adobe', 'Lenovo', 'HPE', 'Arista', 'Meesho'],
      answer: {
        summary: 'When you need interpretability, calibration, a fast baseline, or have limited or sparse data.',
        blocks: [
          { type: 'compare',
            left: { title: 'Logistic regression', items: ['Interpretability, calibrated probabilities, quick baseline', 'Limited data or roughly linear relationships', 'High-dimensional sparse features (text with TF-IDF)'] },
            right: { title: 'Forest or boosting', items: ['Nonlinear interactions', 'Enough data'] } },
          { type: 'tip', text: 'Always compare both on cross-validated metrics.' },
        ],
      },
    },
    {
      title: 'How does the k-nearest neighbors (KNN) algorithm work?',
      level: 'EASY', asked: 55, companies: ['HCL', 'HPE', 'JPMorgan', 'Freshworks', 'Juniper', 'Twilio', 'Stripe', 'Microsoft', 'GitHub', 'SAP', 'Accenture', 'Razorpay', 'Barclays'],
      answer: {
        summary: 'Find the k closest training points and take a majority vote (or average for regression).',
        blocks: [
          { type: 'points', items: [
            'Lazy learner: no training step, so prediction is slow on large datasets',
            'Needs feature scaling; suffers from the curse of dimensionality',
            'Small k: high variance; large k: high bias. Choose k with cross-validation',
          ] },
        ],
      },
    },
    {
      title: 'How does k-means clustering work, and how do you choose k?',
      level: 'MEDIUM', asked: 60, companies: ['Capgemini', 'Atlassian', 'Paytm', 'Swiggy', 'Nokia', 'Tech Mahindra', 'KPMG', 'Snap', 'Akamai', 'HCL', 'Wipro', 'Mphasis'],
      answer: {
        summary: 'Assign points to the nearest centroid, recompute centroids as means, repeat until stable.',
        blocks: [
          { type: 'points', items: [
            'Minimizes within-cluster variance; assumes roughly spherical clusters of similar size',
            'Sensitive to scaling, outliers and initialization (use k-means++ and several restarts)',
            'Choose k with the elbow method (inertia vs k), silhouette score or domain knowledge',
          ] },
        ],
      },
    },
    {
      title: 'What is PCA and when would you use it?',
      level: 'MEDIUM', asked: 57, companies: ['Meta', 'Atlassian', 'Cloudflare', 'Infosys', 'IBM', 'LinkedIn', 'Ola', 'F5', 'Paytm', 'Flipkart', 'Morgan Stanley', 'Intel'],
      answer: {
        summary: 'Finds orthogonal directions of maximum variance and projects data onto the top few.',
        blocks: [
          { type: 'points', items: [
            'Uses: dimensionality reduction, noise removal, visualization, removing correlated features',
            'Standardize first; components are linear and less interpretable',
            'Pick components by cumulative explained variance (e.g. 95%)',
          ] },
        ],
      },
    },
    {
      title: 'How does an SVM work, and what is the kernel trick?',
      level: 'HARD', pro: true, asked: 54, companies: ['Ericsson', 'Amazon', 'Huawei', 'Barclays', 'Adobe', 'Zoho', 'PayPal', 'Google', 'Microsoft', 'Capgemini', 'HCL', 'LTIMindtree'],
      answer: {
        summary: 'Finds the maximum-margin hyperplane; the kernel trick gives nonlinear boundaries without explicit mapping.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Support vectors', text: 'Only the points closest to the boundary define it.' },
            { title: 'Soft margin (C)', text: 'Trades a wide margin against misclassified training points.' },
            { title: 'Kernel trick', text: 'E.g. RBF computes similarities in a higher-dimensional space without mapping the data.' },
          ] },
          { type: 'tip', text: 'Needs scaling and becomes slow on very large datasets.' },
        ],
      },
    },
    {
      title: 'How does Naive Bayes work, and why is it called naive?',
      level: 'EASY', asked: 49, companies: ['Walmart', 'SAP', 'Snap', 'Honeywell', 'Myntra', 'Zoom', 'Capgemini', 'Twitter (X)', 'Jio', 'Zoho', 'Cisco', 'Paytm', 'Tech Mahindra', 'Microsoft', 'Meta'],
      answer: {
        summary: 'Class probability is proportional to prior times the product of per-feature likelihoods; features are assumed conditionally independent.',
        blocks: [
          { type: 'points', items: [
            'The independence assumption is rarely true, hence "naive"',
            'Fast, works with small data and text classification (spam filtering), needs little tuning',
            'Use Laplace smoothing for unseen words',
          ] },
        ],
      },
    },
    {
      title: 'What are precision, recall and F1-score, and when do you prefer one over the other?',
      level: 'EASY', asked: 83, companies: ['Cognizant', 'Wipro', 'LTIMindtree', 'Lenovo', 'Swiggy', 'Dropbox', 'Tech Mahindra', 'Adobe', 'HPE', 'Snap', 'Walmart', 'EY', 'Google'],
      answer: {
        summary: 'Precision asks "of predicted positives, how many are right"; recall asks "of true positives, how many did we find".',
        blocks: [
          { type: 'cards', items: [
            { title: 'Precision', text: 'TP / (TP + FP).' },
            { title: 'Recall', text: 'TP / (TP + FN).' },
            { title: 'F1', text: 'Harmonic mean; punishes a big gap a plain average would hide.' },
          ] },
          { type: 'compare',
            left: { title: 'Prefer recall', items: ['A miss is costly', 'Cancer screening, fraud detection'] },
            right: { title: 'Prefer precision', items: ['A false alarm is costly', 'Spam filter hiding real email, content takedowns'] } },
          { type: 'tip', text: 'Choose the decision threshold to match the business cost of each error.' },
        ],
      },
    },
    {
      title: 'What is a confusion matrix, and why is accuracy misleading on imbalanced data?',
      level: 'EASY', asked: 56, companies: ['Persistent', 'GitLab', 'ServiceNow', 'Stripe', 'Texas Instruments', 'Visa', 'Siemens', 'Morgan Stanley', 'Cognizant', 'Tech Mahindra', 'Amazon', 'Arista', 'NetApp'],
      answer: {
        summary: 'A confusion matrix counts TP, FP, TN and FN; all other classification metrics derive from it.',
        blocks: [
          { type: 'tip', text: 'With 1% positives, a model that always predicts negative scores 99% accuracy but finds nothing. Use precision, recall, F1 and PR-AUC.' },
        ],
      },
    },
    {
      title: 'What is ROC-AUC, and how does it differ from PR-AUC?',
      level: 'MEDIUM', asked: 67, companies: ['Barclays', 'IBM', 'Shopify', 'Adobe', 'Snowflake', 'Accenture', 'Fortinet', 'Huawei', 'Amazon', 'Morgan Stanley', 'Palo Alto Networks', 'JPMorgan', 'Ola'],
      answer: {
        summary: 'ROC-AUC is threshold-independent but can look optimistic on imbalanced data; PR-AUC focuses on the positive class.',
        blocks: [
          { type: 'compare',
            left: { title: 'ROC-AUC', items: ['TPR vs FPR across thresholds', 'Probability a random positive outranks a random negative (0.5 random, 1.0 perfect)', 'FPR is diluted by many negatives'] },
            right: { title: 'PR-AUC', items: ['Precision vs recall', 'More informative when positives are rare'] } },
        ],
      },
    },
    {
      title: 'Your model has high AUC-ROC but low precision. What is going on, and what do you do?',
      level: 'HARD', pro: true, asked: 59, companies: ['Amazon', 'Nagarro', 'MongoDB', 'Nvidia', 'Goldman Sachs', 'Snap', 'Mphasis', 'LinkedIn', 'AMD', 'GitLab', 'LTIMindtree', 'SAP', 'Microsoft', 'PhonePe', 'Persistent'],
      answer: {
        summary: 'Likely class imbalance: a small false positive rate still means many false positives relative to true positives.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Check PR-AUC', text: 'Look at the precision-recall curve rather than ROC' },
            { title: 'Raise the threshold', text: 'Trade recall for precision; check probability calibration' },
            { title: 'Improve the model', text: 'Better features, class weights or resampling' },
            { title: 'Verify balance', text: 'Confirm production class balance matches validation' },
          ] },
        ],
      },
    },
    {
      title: 'Why might validation performance be misleading?',
      level: 'HARD', pro: true, asked: 53, companies: ['Fortinet', 'Netflix', 'Nokia', 'Intel', 'Capgemini', 'Akamai', 'Cisco', 'Microsoft', 'HCL', 'Jio', 'Zoho', 'Salesforce', 'Tech Mahindra', 'Paytm'],
      answer: {
        summary: 'Leakage, unrepresentative data, over-tuning, mismatched metrics or small validation sets.',
        blocks: [
          { type: 'compare',
            left: { title: 'Causes', items: ['Leakage or duplicates across splits', 'Not representative of production (distribution shift, different period or users)', 'Repeated tuning on the same validation set', 'Metric does not match the real objective; validation too small'] },
            right: { title: 'Fixes', items: ['Time- or group-based splits', 'Untouched final test set', 'Confidence intervals', 'Online monitoring after launch'] } },
        ],
      },
    },
    {
      title: 'What is a loss function, and how do you pick one?',
      level: 'MEDIUM', asked: 50, companies: ['JPMorgan', 'PayPal', 'Airtel', 'Tech Mahindra', 'Palo Alto Networks', 'Atlassian', 'Accenture', 'Tesla', 'Salesforce', 'KPMG', 'Goldman Sachs', 'Deloitte', 'GitHub', 'Zoom'],
      answer: {
        summary: 'A loss measures how wrong a prediction is on one example; training minimizes its average.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Regression', text: 'MSE (penalizes large errors, outlier-sensitive), MAE (robust), Huber (a mix).' },
            { title: 'Classification', text: 'Log loss or cross-entropy for probabilities, hinge loss for SVMs.' },
            { title: 'Rule', text: 'Must be differentiable for gradient descent; the evaluation metric (e.g. F1) may differ, so check both.' },
          ] },
        ],
      },
    },
    {
      title: 'How does gradient descent work, and what is the difference between batch, mini-batch and stochastic variants?',
      level: 'MEDIUM', asked: 69, companies: ['HCL', 'Nokia', 'Google', 'VMware', 'Adobe', 'Zoom', 'Tech Mahindra', 'Juniper', 'AMD', 'Wipro', 'GitLab', 'Meta', 'Persistent', 'F5', 'MongoDB'],
      answer: {
        summary: 'Move parameters opposite the gradient of the loss, scaled by the learning rate.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Batch', text: 'Whole dataset per update: accurate but slow and memory-heavy.' },
            { title: 'Stochastic (SGD)', text: 'One example per update: fast and noisy, can escape poor minima.' },
            { title: 'Mini-batch', text: 'Small subset per update: the standard compromise.' },
          ] },
        ],
      },
    },
    {
      title: 'How does the learning rate affect training, and how do you tune it?',
      level: 'MEDIUM', asked: 64, companies: ['HPE', 'Uber', 'Nvidia', 'Zoho', 'PayPal', 'Deloitte', 'Airtel', 'Wipro', 'Amazon', 'GitHub', 'Snowflake', 'Lenovo', 'Razorpay', 'GitLab', 'Datadog'],
      answer: {
        summary: 'Too high: loss oscillates or diverges. Too low: slow and may stall.',
        blocks: [
          { type: 'points', items: [
            'Tune with a learning-rate range test or grid search, then a schedule (step decay, cosine, warmup)',
            'Momentum, RMSprop and Adam adapt the effective step size; AdamW decouples weight decay and is common for transformers',
            'Larger batch sizes typically allow a larger learning rate',
          ] },
        ],
      },
    },
    {
      title: 'How do you tune hyperparameters?',
      level: 'MEDIUM', asked: 58, companies: ['Ericsson', 'Huawei', 'KPMG', 'Amazon', 'Slack', 'AMD', 'Zoom', 'JPMorgan', 'PayPal', 'MongoDB', 'Capgemini', 'Microsoft'],
      answer: {
        summary: 'Use a search strategy, evaluate on validation (never the test set) and log every experiment.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Grid search', text: 'Tries every combination; expensive.' },
            { title: 'Random search', text: 'Often finds good settings faster.' },
            { title: 'Bayesian optimization', text: 'E.g. Optuna; uses past trials to pick the next.' },
          ] },
          { type: 'tip', text: 'Tune the most influential parameters first (learning rate, depth, regularization), use early stopping to cut bad runs, log parameters, data version and metrics.' },
        ],
      },
    },
    {
      title: 'How do neural networks learn? Explain backpropagation.',
      level: 'MEDIUM', asked: 77, companies: ['VMware', 'Oracle', 'Amazon', 'AMD', 'Juniper', 'Netflix', 'Akamai', 'PwC', 'Nvidia', 'Zoom', 'Flipkart', 'Honeywell'],
      answer: {
        summary: 'Forward pass to a loss, backward pass for gradients, optimizer step; repeat.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Forward pass', text: 'Inputs flow through weighted sums and activations to a prediction; loss compares it with the target' },
            { title: 'Backward pass', text: 'Chain rule computes the gradient of the loss for every weight, from output back to input' },
            { title: 'Update', text: 'Optimizer (SGD, Adam) updates weights; repeat over mini-batches and epochs' },
          ] },
        ],
      },
    },
    {
      title: 'Explain the vanishing and exploding gradient problems. How can they be mitigated?',
      level: 'HARD', pro: true, asked: 66, companies: ['Google', 'Cisco', 'Wipro', 'Netflix', 'Apple', 'Deloitte', 'Oracle', 'Meta', 'Nvidia', 'Tech Mahindra', 'Infosys', 'Microsoft'],
      answer: {
        summary: 'Repeated multiplication of small or large derivatives makes gradients vanish or blow up in deep networks.',
        blocks: [
          { type: 'compare',
            left: { title: 'Vanishing', items: ['Small derivatives (sigmoid or tanh saturating)', 'Early layers barely learn'] },
            right: { title: 'Exploding', items: ['Large values multiply', 'Unstable training, NaN losses'] } },
          { type: 'tip', text: 'Mitigate: ReLU-family activations, Xavier or He initialization, batch or layer norm, residual connections, LSTM or GRU gates, gradient clipping (for exploding).' },
        ],
      },
    },
    {
      title: 'What are common activation functions, and what is the dying ReLU problem?',
      level: 'EASY', asked: 55, companies: ['Nvidia', 'LTIMindtree', 'MongoDB', 'Honeywell', 'Slack', 'Spotify', 'Stripe', 'Visa', 'Snowflake', 'Oracle', 'Arista', 'Dell', 'Wipro'],
      answer: {
        summary: 'Sigmoid and tanh saturate; ReLU is cheap but can die.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Sigmoid and tanh', text: 'Sigmoid squashes to (0, 1); tanh is zero-centered; both saturate and cause vanishing gradients.' },
            { title: 'ReLU', text: 'max(0, x): cheap, speeds training. A neuron that always outputs zero stops learning (dying ReLU).' },
            { title: 'Alternatives', text: 'Leaky ReLU, GELU, Swish reduce the problem; softmax gives class probabilities.' },
          ] },
        ],
      },
    },
    {
      title: 'What is batch normalization, and how does it differ from layer normalization?',
      level: 'HARD', pro: true, asked: 56, companies: ['Snap', 'Snowflake', 'Mphasis', 'Red Hat', 'Adobe', 'EY', 'Dell', 'Walmart', 'Persistent', 'Nvidia', 'TCS', 'Samsung', 'Fortinet', 'Accenture'],
      answer: {
        summary: 'Batch norm normalizes across the mini-batch; layer norm normalizes across the features of each example.',
        blocks: [
          { type: 'compare',
            left: { title: 'Batch norm', items: ['Zero mean, unit variance per feature across the batch, then learnable scale and shift', 'Speeds and stabilizes training', 'Poor with tiny batches and sequence models; differs at train and inference (running averages)'] },
            right: { title: 'Layer norm', items: ['Independent of batch size', 'Standard in transformers'] } },
        ],
      },
    },
    {
      title: 'How does dropout work, and why does it help?',
      level: 'EASY', asked: 61, companies: ['Slack', 'Akamai', 'Capgemini', 'Juniper', 'Barclays', 'Oracle', 'Fortinet', 'AMD', 'Walmart', 'LTIMindtree', 'KPMG', 'PayPal', 'Zoho'],
      answer: {
        summary: 'Neurons are randomly zeroed with probability p during training, like training an ensemble of thinned networks.',
        blocks: [
          { type: 'points', items: [
            'The network cannot rely on specific neurons, which reduces overfitting',
            'Turned off at inference; inverted dropout handles scaling during training',
            'Other regularizers: weight decay, early stopping, data augmentation',
          ] },
        ],
      },
    },
    {
      title: 'How do CNNs work, and why are they good for images?',
      level: 'MEDIUM', asked: 57, companies: ['EY', 'Broadcom', 'MongoDB', 'TCS', 'Apple', 'Wipro', 'Lenovo', 'Twitter (X)', 'Razorpay', 'GitLab', 'Microsoft', 'Databricks', 'Walmart', 'Myntra', 'Freshworks'],
      answer: {
        summary: 'Convolution filters detect local patterns, with far fewer parameters than fully connected layers.',
        blocks: [
          { type: 'points', items: [
            'Filters detect edges and textures, then parts and objects in deeper layers',
            'Weight sharing and local connectivity give translation-tolerant features',
            'Pooling reduces spatial size; final layers classify',
            'Transfer learning with pretrained backbones (ResNet, EfficientNet) is the usual start',
          ] },
        ],
      },
    },
    {
      title: 'What is the difference between RNNs, LSTMs and Transformers?',
      level: 'MEDIUM', asked: 73, companies: ['MongoDB', 'GitLab', 'Zoom', 'Microsoft', 'GitHub', 'Huawei', 'Mphasis', 'Walmart', 'Meta', 'Stripe', 'MediaTek', 'Texas Instruments', 'Amazon'],
      answer: {
        summary: 'RNNs go token by token, LSTMs add gates, Transformers use parallel self-attention.',
        blocks: [
          { type: 'cards', items: [
            { title: 'RNN', text: 'Sequential hidden state; slow to train and struggles with long dependencies (vanishing gradients).' },
            { title: 'LSTM and GRU', text: 'Gates control what to remember and forget; handle longer dependencies.' },
            { title: 'Transformer', text: 'Self-attention relates every token to every other in parallel; scales well and captures long-range context, but attention cost grows quadratically with length.' },
          ] },
        ],
      },
    },
    {
      title: 'How does the attention mechanism work in a Transformer?',
      level: 'HARD', pro: true, asked: 81, companies: ['Samsung', 'AMD', 'Nokia', 'Goldman Sachs', 'Tech Mahindra', 'Intel', 'Cisco', 'PhonePe', 'Stripe', 'Walmart', 'LinkedIn', 'Freshworks'],
      answer: {
        summary: 'Each token becomes a query, key and value; attention weights come from scaled query-key dot products through softmax.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Project', text: 'Each token into query, key and value vectors' },
            { title: 'Score', text: 'Dot product of query and key, scaled by the square root of the key dimension, softmax into weights' },
            { title: 'Combine', text: 'Output is the weighted sum of value vectors' },
          ] },
          { type: 'tip', text: 'Multi-head attention runs several in parallel; positional encodings supply order; a causal mask stops decoder models seeing future tokens.' },
        ],
      },
    },
    {
      title: 'What are embeddings, and where are they used?',
      level: 'EASY', asked: 60, companies: ['PhonePe', 'VMware', 'Capgemini', 'Jio', 'TCS', 'Samsung', 'Dell', 'Freshworks', 'Red Hat', 'Nokia', 'Razorpay', 'Airbnb', 'LinkedIn'],
      answer: {
        summary: 'Dense vectors where similar items sit close together in vector space.',
        blocks: [
          { type: 'points', items: [
            'Represent words, sentences, images, users, products; learned by word2vec or transformer encoders',
            'Used for search, recommendations, clustering, classification and RAG retrieval',
            'Compare with cosine similarity or dot product; pick the model to match domain and language',
          ] },
        ],
      },
    },
    {
      title: 'What is transfer learning, and what is the difference between fine-tuning and feature extraction?',
      level: 'MEDIUM', asked: 62, companies: ['Zoho', 'Microsoft', 'Samsung', 'Persistent', 'Freshworks', 'PhonePe', 'Walmart', 'Flipkart', 'Razorpay', 'Airbnb', 'JPMorgan', 'Texas Instruments', 'Nokia', 'PwC', 'Mphasis'],
      answer: {
        summary: 'Reuse a pretrained model for a new task with far less data and compute.',
        blocks: [
          { type: 'compare',
            left: { title: 'Feature extraction', items: ['Freeze pretrained layers', 'Train only a new head'] },
            right: { title: 'Fine-tuning', items: ['Update some or all pretrained weights, usually with a small learning rate', 'Adapts better but risks overfitting on small data and costs more'] } },
          { type: 'tip', text: 'For LLMs, parameter-efficient methods such as LoRA update small added matrices instead of all weights.' },
        ],
      },
    },
    {
      title: 'What is the difference between a generative and a discriminative model?',
      level: 'EASY', asked: 51, companies: ['Zoho', 'Barclays', 'Visa', 'Google', 'Swiggy', 'Honeywell', 'Cloudflare', 'ServiceNow', 'Stripe', 'Fortinet', 'AMD', 'Snowflake'],
      answer: {
        summary: 'Discriminative models learn the label given the input; generative models learn how the data is produced.',
        blocks: [
          { type: 'compare',
            left: { title: 'Discriminative', items: ['Boundary or conditional probability of label given input', 'Logistic regression, SVM, most classifiers', 'Usually win on pure classification accuracy'] },
            right: { title: 'Generative', items: ['Can create new samples', 'Naive Bayes, GANs, diffusion models, LLMs', 'Enable synthesis, simulation, handling of missing data'] } },
        ],
      },
    },
  ],
};