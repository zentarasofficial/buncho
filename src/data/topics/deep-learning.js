// Topic: Deep Learning (AI category). Copy this file to add another topic, then import it in ../question-data.js
// Question format: see the template at the top of ../question-data.js

export const deepLearning = {
  name: 'Deep Learning',
  slug: 'deep-learning',
  questions: [
    {
      title: 'What is a neural network, and why do we need non-linear activation functions?',
      level: 'EASY', pro: true, asked: 80, companies: ['Barclays', 'SAP', 'Mphasis', 'Ericsson', 'Red Hat', 'Zoho', 'GitLab', 'Stripe', 'MediaTek', 'Google', 'Nokia', 'Netflix', 'Spotify', 'Oracle'],
      answer: {
        summary: 'A neural network stacks layers of neurons. Without non-linear activations, all those layers collapse into one linear transformation.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Each neuron: weighted sum of inputs plus a bias, then an activation function',
              'Without non-linearity, any number of layers equals a single linear map, so only linear relationships can be learned',
              'Non-linearities (ReLU, GELU, tanh) let the network approximate complex functions',
              'Depth builds features hierarchically: edges, then shapes, then objects',
            ],
          },
        ],
      },
    },
    {
      title: 'Explain backpropagation step by step.',
      level: 'MEDIUM', pro: false, asked: 78, companies: ['Persistent', 'NetApp', 'Deloitte', 'IBM', 'Oracle', 'Huawei', 'Airtel', 'Jio', 'Qualcomm', 'Myntra', 'MediaTek', 'Datadog', 'LTIMindtree', 'Snap'],
      answer: {
        summary: 'A forward pass computes the loss, a backward pass uses the chain rule to get every gradient, and the optimizer updates the parameters.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Forward pass', text: 'Compute activations layer by layer and the final loss, caching intermediate values' },
              { title: 'Backward pass', text: 'Apply the chain rule from the loss back through each layer to get dLoss/dWeight and dLoss/dBias' },
              { title: 'Update', text: 'The optimizer updates parameters using those gradients' },
            ],
          },
          { type: 'tip', text: 'For a linear layer Y = XW + b: dW = Xᵀ·dY, db = sum of dY over the batch, dX = dY·Wᵀ. Matching tensor shapes is a good sanity check. Autograd (PyTorch, JAX) does this automatically.' },
        ],
      },
    },
    {
      title: 'What is cross-entropy loss, and why is it used with softmax?',
      level: 'MEDIUM', pro: true, asked: 70, companies: ['Lenovo', 'Fortinet', 'Juniper', 'Accenture', 'F5', 'Amazon', 'Infosys', 'Nvidia', 'LTIMindtree', 'LinkedIn', 'Texas Instruments', 'Myntra'],
      answer: {
        summary: 'Softmax turns logits into probabilities; cross-entropy is the negative log of the probability given to the true class.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Penalizes confident wrong predictions heavily and gives strong gradients when wrong',
              'Combined gradient w.r.t. logits simplifies to predicted probability minus the one-hot label: simple and numerically stable',
              'Binary cross-entropy with sigmoid for two classes or multi-label tasks',
              'In practice use the fused “with logits” loss functions instead of applying softmax yourself',
            ],
          },
        ],
      },
    },
    {
      title: 'Why is softmax implemented in a numerically stable way?',
      level: 'MEDIUM', pro: false, asked: 50, companies: ['Paytm', 'Snowflake', 'LinkedIn', 'LTIMindtree', 'Zoom', 'MongoDB', 'Shopify', 'Cisco', 'Wipro', 'Amazon', 'ServiceNow', 'Nagarro', 'SAP', 'KPMG', 'HCL'],
      answer: {
        summary: 'Large logits overflow and tiny ones underflow, giving NaN losses. Subtract the max logit first.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'exp of a large logit gives inf; exp of a very negative one underflows to zero',
              'Subtracting the maximum logit leaves the result mathematically unchanged but keeps values in a safe range',
              'Compute log-softmax directly (log-sum-exp trick) instead of log of softmax',
            ],
          },
        ],
      },
    },
    {
      title: 'Why can’t we initialize all weights to zero, and what are Xavier and He initialization?',
      level: 'MEDIUM', pro: true, asked: 60, companies: ['Amazon', 'Deloitte', 'Flipkart', 'Ericsson', 'Google', 'Zoho', 'Adobe', 'Huawei', 'Nokia', 'Netflix', 'Cognizant', 'Broadcom'],
      answer: {
        summary: 'Identical weights give identical neurons and gradients, so symmetry is never broken. Xavier and He pick scales that keep signals stable.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Xavier (Glorot)', items: ['Scales by number of inputs and outputs', 'Keeps activation variance stable', 'Suits tanh and sigmoid'] },
            right: { title: 'He', items: ['Larger variance, scaled by inputs', 'Accounts for ReLU zeroing half the activations', 'Suits ReLU-family activations'] },
          },
          { type: 'tip', text: 'Good initialization stops signals and gradients from shrinking or exploding at the start of training.' },
        ],
      },
    },
    {
      title: 'What are an epoch, a batch, a batch size and an iteration?',
      level: 'EASY', pro: false, asked: 55, companies: ['Goldman Sachs', 'Nagarro', 'PwC', 'Meesho', 'TCS', 'LinkedIn', 'LTIMindtree', 'Nokia', 'Shopify', 'Palo Alto Networks', 'Google', 'Swiggy'],
      answer: {
        summary: 'Epoch = one pass over the data; batch size = examples per update; iteration = one update.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Epoch', text: 'One full pass over the training dataset.' },
              { title: 'Batch size', text: 'Number of examples used for one gradient update.' },
              { title: 'Iteration', text: 'One parameter update. Iterations per epoch = dataset size / batch size.' },
            ],
          },
          { type: 'tip', text: 'Example: 10,000 samples with batch size 100 is 100 iterations per epoch.' },
        ],
      },
    },
    {
      title: 'Explain the vanishing and exploding gradient problems, and how do you identify them?',
      level: 'MEDIUM', pro: false, asked: 75, companies: ['LinkedIn', 'Amazon', 'Microsoft', 'Airtel', 'PayPal', 'LTIMindtree', 'Apple', 'Jio', 'IBM', 'NetApp', 'Google', 'Dell', 'Intel'],
      answer: {
        summary: 'Gradients shrink or grow exponentially as they are multiplied backward through many layers.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Vanishing', items: ['Gradients shrink (common with sigmoid/tanh)', 'Early layers barely learn', 'Loss plateaus; early-layer weights barely change'] },
            right: { title: 'Exploding', items: ['Gradients grow exponentially', 'Huge updates', 'Loss spikes or becomes NaN; gradient norms jump'] },
          },
          {
            type: 'points',
            title: 'Identify and fix',
            items: [
              'Log gradient norms per layer and monitor the loss',
              'ReLU-family activations, He or Xavier init, normalization layers',
              'Residual connections and gated units (LSTM, GRU)',
              'Gradient clipping for exploding gradients',
            ],
          },
        ],
      },
    },
    {
      title: 'What does the universal approximation theorem say, and what does it not say?',
      level: 'MEDIUM', pro: false, asked: 40, companies: ['Nokia', 'Tech Mahindra', 'Meta', 'Datadog', 'Zoho', 'Flipkart', 'PwC', 'GitHub', 'Slack', 'Google', 'Nvidia', 'Fortinet', 'AMD'],
      answer: {
        summary: 'One hidden layer with enough neurons can approximate any continuous function on a bounded domain, but it guarantees nothing about training or generalization.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'It says', items: ['A single hidden layer can approximate any continuous function on a bounded domain to any accuracy'] },
            right: { title: 'It does not say', items: ['That training will find those weights', 'How many neurons are needed (can be enormous)', 'That the network will generalize'] },
          },
          { type: 'tip', text: 'That is why depth, architecture, data and optimization matter. Deep networks often represent complex functions far more efficiently than one wide layer.' },
        ],
      },
    },
    {
      title: 'How does the Adam optimizer work, and what are its caveats?',
      level: 'MEDIUM', pro: true, asked: 75, companies: ['Apple', 'Zoho', 'IBM', 'NetApp', 'Accenture', 'Huawei', 'Adobe', 'Ericsson', 'Oracle', 'Databricks', 'Myntra', 'Freshworks', 'Lenovo', 'Flipkart'],
      answer: {
        summary: 'Adam keeps running averages of gradients and squared gradients, giving each parameter its own adaptive step size.',
        blocks: [
          {
            type: 'points',
            title: 'How it works',
            items: [
              'First moment: mean of gradients (like momentum)',
              'Second moment: mean of squared gradients',
              'Both are bias-corrected at the start',
              'Update divides the momentum term by the square root of the second moment',
              'Defaults: lr 1e-3, beta1 0.9, beta2 0.999, epsilon 1e-8',
            ],
          },
          {
            type: 'points',
            title: 'Caveats',
            items: [
              'Can generalize slightly worse than well-tuned SGD with momentum on some vision tasks',
              'Extra memory: two states per parameter',
              'L2 penalty interacts badly with the adaptive scaling',
              'AdamW decouples weight decay and is the standard for transformers',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between SGD with momentum, RMSprop and Adam?',
      level: 'MEDIUM', pro: false, asked: 60, companies: ['Arista', 'Myntra', 'Ericsson', 'Amazon', 'Flipkart', 'Nvidia', 'Microsoft', 'Tech Mahindra', 'Apple', 'Intel', 'PayPal', 'NetApp', 'Dell', 'Juniper'],
      answer: {
        summary: 'Momentum smooths updates, RMSprop adapts step size per parameter, and Adam combines both.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'SGD with momentum', text: 'Accumulates a velocity of past gradients: smooths noise, speeds up along consistent directions.' },
              { title: 'RMSprop', text: 'Divides the step by a running average of squared gradients: per-parameter step size.' },
              { title: 'Adam', text: 'Combines both ideas.' },
            ],
          },
          { type: 'tip', text: 'Adaptive methods converge fast with little tuning. SGD with momentum needs more learning-rate tuning but is still common for CNNs.' },
        ],
      },
    },
    {
      title: 'How does the learning rate affect training, and what are schedules and warmup?',
      level: 'MEDIUM', pro: true, asked: 65, companies: ['Microsoft', 'Myntra', 'Airbnb', 'Texas Instruments', 'Fortinet', 'Cognizant', 'Barclays', 'Red Hat', 'LinkedIn', 'Twitter (X)', 'Dropbox', 'Samsung'],
      answer: {
        summary: 'Too high diverges, too low crawls. Schedules decay it over time and warmup ramps it up gently at the start.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Too high', items: ['Loss oscillates or diverges'] },
            right: { title: 'Too low', items: ['Slow progress or getting stuck'] },
          },
          {
            type: 'points',
            title: 'Schedules and warmup',
            items: [
              'Schedules: step decay, cosine decay, one-cycle',
              'Warmup: start very small, ramp up over the first steps',
              'Warmup stabilizes training when Adam’s moment estimates are still noisy, and for large models like transformers',
              'Find a good value with a learning-rate range test, then tune alongside batch size',
            ],
          },
        ],
      },
    },
    {
      title: 'How does batch size affect training?',
      level: 'MEDIUM', pro: false, asked: 55, companies: ['VMware', 'Mphasis', 'Akamai', 'Airtel', 'Accenture', 'Tech Mahindra', 'Netflix', 'Arista', 'Salesforce', 'LTIMindtree', 'Microsoft', 'Cognizant', 'Intel'],
      answer: {
        summary: 'Small batches are noisy but light; large batches are smooth and efficient but may generalize worse and need a larger learning rate.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Small batches', items: ['Noisy gradients (mild regularizing effect)', 'Less memory', 'Less efficient hardware use'] },
            right: { title: 'Large batches', items: ['Smoother gradients', 'Better GPU utilization', 'May generalize worse', 'Usually need a proportionally larger learning rate (often with warmup)'] },
          },
          { type: 'tip', text: 'If memory limits the batch size, use gradient accumulation: sum gradients over several small batches before one optimizer step.' },
        ],
      },
    },
    {
      title: 'What is the difference between batch normalization and layer normalization?',
      level: 'MEDIUM', pro: false, asked: 70, companies: ['Dell', 'JPMorgan', 'F5', 'HPE', 'Juniper', 'Akamai', 'LTIMindtree', 'Nvidia', 'NetApp', 'Nokia', 'Twitter (X)', 'Red Hat', 'Qualcomm'],
      answer: {
        summary: 'Batch norm normalizes each feature across the batch; layer norm normalizes across the features of each example.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Batch norm', items: ['Normalizes each feature across the batch, then learnable scale and shift', 'Faster convergence, higher learning rates, mild regularizer', 'Struggles with small batches and sequences', 'Uses running averages at inference (remember model.eval())'] },
            right: { title: 'Layer norm', items: ['Normalizes across features of each example', 'Independent of batch size', 'Used in transformers and RNNs', 'Often pre-norm position, or RMSNorm'] },
          },
        ],
      },
    },
    {
      title: 'How do dropout, weight decay, early stopping and data augmentation prevent overfitting?',
      level: 'EASY', pro: false, asked: 75, companies: ['EY', 'Swiggy', 'Mphasis', 'Slack', 'Shopify', 'Tesla', 'SAP', 'Morgan Stanley', 'Visa', 'Lenovo', 'MediaTek', 'Datadog', 'Walmart', 'GitLab', 'Goldman Sachs'],
      answer: {
        summary: 'Each limits the model’s ability to memorize the training set in a different way.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Dropout', text: 'Randomly zeroes activations during training so no single neuron is relied on. Disabled at inference.' },
              { title: 'Weight decay (L2)', text: 'Keeps weights small, limiting model complexity.' },
              { title: 'Early stopping', text: 'Stop when validation loss stops improving; restore the best checkpoint.' },
              { title: 'Data augmentation', text: 'Flips, crops, noise, text perturbations: effectively a bigger dataset.' },
            ],
          },
          { type: 'tip', text: 'Also helpful: more data, smaller models, label smoothing, transfer learning.' },
        ],
      },
    },
    {
      title: 'What is gradient clipping, and when do you use it?',
      level: 'EASY', pro: true, asked: 45, companies: ['Databricks', 'Razorpay', 'Wipro', 'Flipkart', 'Cognizant', 'Walmart', 'Paytm', 'LinkedIn', 'PayPal', 'ServiceNow', 'Google', 'Dropbox'],
      answer: {
        summary: 'It caps gradient magnitude to prevent exploding gradients and loss spikes.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'By value, or more commonly by rescaling the global gradient norm to a maximum such as 1.0',
              'Especially useful in RNNs, transformers and training with large learning rates',
              'Log the gradient norm to see how often clipping triggers',
            ],
          },
        ],
      },
    },
    {
      title: 'What is mixed precision training, and what are its risks?',
      level: 'MEDIUM', pro: false, asked: 50, companies: ['EY', 'Airtel', 'Apple', 'Meta', 'Fortinet', 'Samsung', 'Adobe', 'Twitter (X)', 'JPMorgan', 'Stripe', 'Netflix', 'PhonePe', 'Atlassian', 'Zoho'],
      answer: {
        summary: 'Run most ops in 16-bit floats while keeping FP32 master weights, cutting memory and speeding up training.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'FP16', items: ['Narrow range', 'Needs loss scaling to avoid gradient underflow'] },
            right: { title: 'BF16', items: ['Range of FP32', 'Usually needs no loss scaling'] },
          },
          { type: 'tip', text: 'Risk: numerical instability in some operations (softmax, normalization, loss). Keep those in higher precision.' },
        ],
      },
    },
    {
      title: 'Your model’s loss is not decreasing. How do you debug it?',
      level: 'HARD', pro: false, asked: 70, companies: ['Adobe', 'Qualcomm', 'Ericsson', 'Nvidia', 'Fortinet', 'Arista', 'LinkedIn', 'Palo Alto Networks', 'Tech Mahindra', 'Dell', 'Paytm', 'Accenture', 'Datadog'],
      answer: {
        summary: 'Start by overfitting a tiny subset. If it cannot memorize that, there is a bug in the model, loss or data pipeline.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Overfit a tiny subset', text: 'A few batches. Failure means a bug in the model, loss or data pipeline' },
              { title: 'Check data and labels', text: 'Shuffling, label alignment, normalization, augmentation only on training data' },
              { title: 'Check the code', text: 'Loss and activation choice, output shapes, gradients reaching all layers, train vs eval mode, accidentally frozen layers' },
              { title: 'Tune the learning rate', text: 'The most common culprit; then watch gradient norm histograms and weight update ratios' },
              { title: 'Be disciplined', text: 'Change one thing at a time, fix seeds, compare with a known-good baseline' },
            ],
          },
        ],
      },
    },
    {
      title: 'Training loss goes down but validation loss goes up. What do you do?',
      level: 'MEDIUM', pro: false, asked: 70, companies: ['JPMorgan', 'Nokia', 'TCS', 'Salesforce', 'LTIMindtree', 'Adobe', 'Airtel', 'Flipkart', 'Google', 'PayPal', 'VMware', 'Meta', 'Cloudflare', 'Snowflake', 'Mphasis'],
      answer: {
        summary: 'This is overfitting. Add regularization, more data or early stopping, and rule out a train–validation mismatch.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Fixes: dropout, weight decay, augmentation, more data, early stopping, smaller model',
              'Check for a train–validation mismatch: different preprocessing, distribution shift, leakage',
              'Check the validation set is not too small',
              'Confirm with learning curves, apply one fix at a time and re-measure',
            ],
          },
        ],
      },
    },
    {
      title: 'How does a convolutional neural network work? Explain padding, stride and pooling.',
      level: 'MEDIUM', pro: false, asked: 75, companies: ['KPMG', 'LinkedIn', 'Siemens', 'Barclays', 'Shopify', 'ServiceNow', 'Ola', 'Zoom', 'Red Hat', 'Walmart', 'SAP', 'Bosch', 'Dropbox'],
      answer: {
        summary: 'Learned filters slide over the input to detect local patterns; weight sharing keeps parameters low.',
        blocks: [
          {
            type: 'points',
            title: 'Core ideas',
            items: [
              'Filters compute dot products over local patches; early layers find edges and textures, deeper layers find parts and objects',
              'Weight sharing and local connectivity: far fewer parameters than fully connected layers, translation-tolerant features',
              'Dilated convolutions widen the receptive field without extra parameters',
            ],
          },
          {
            type: 'cards',
            items: [
              { title: 'Stride', text: 'The filter’s step size. Larger stride shrinks the output.' },
              { title: 'Padding', text: 'Adds border values to preserve size and keep edge information.' },
              { title: 'Pooling', text: 'Max or average downsampling: less computation, small-shift invariance.' },
            ],
          },
          { type: 'tip', text: 'Output size = (input − kernel + 2 × padding) / stride + 1.' },
        ],
      },
    },
    {
      title: 'What are residual networks (ResNets), and why do skip connections help?',
      level: 'MEDIUM', pro: false, asked: 65, companies: ['Deloitte', 'Jio', 'Samsung', 'Palo Alto Networks', 'Qualcomm', 'AMD', 'Fortinet', 'LTIMindtree', 'Juniper', 'Cloudflare', 'F5', 'Meta', 'Cognizant', 'SAP', 'Amazon'],
      answer: {
        summary: 'A residual block outputs F(x) + x, so gradients flow through an identity path and very deep networks become trainable.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'The layers learn the residual change; the input is added back via a skip connection',
              'Gradients flow directly through the identity path, easing vanishing gradients',
              'Very deep plain networks trained worse than shallower ones (degradation problem); a residual block can easily learn identity',
              'The same idea appears in every transformer block',
            ],
          },
        ],
      },
    },
    {
      title: 'Why do we prefer LSTMs or GRUs over vanilla RNNs, and what are the LSTM gates?',
      level: 'MEDIUM', pro: true, asked: 65, companies: ['Arista', 'Samsung', 'Nagarro', 'Palo Alto Networks', 'Paytm', 'Databricks', 'Datadog', 'GitLab', 'Zomato', 'Cisco', 'Flipkart', 'Shopify', 'Nokia', 'PhonePe', 'Accenture'],
      answer: {
        summary: 'Vanilla RNNs lose gradients over long sequences. LSTMs and GRUs use gates and an additive cell-state path to keep them alive.',
        blocks: [
          {
            type: 'cards',
            title: 'LSTM gates',
            items: [
              { title: 'Forget gate', text: 'What to discard from the cell state.' },
              { title: 'Input gate', text: 'What new information to store.' },
              { title: 'Output gate', text: 'What to expose as the hidden state.' },
            ],
          },
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Vanilla RNN reuses the same weights each step, so gradients vanish or explode and distant context is forgotten',
              'GRU merges gates into two (update and reset): fewer parameters, similar performance on many tasks',
              'Both are sequential and cannot parallelize across time steps, a main reason transformers replaced them in NLP',
            ],
          },
        ],
      },
    },
    {
      title: 'What is a sequence-to-sequence model, and what problem did attention solve?',
      level: 'MEDIUM', pro: true, asked: 55, companies: ['Atlassian', 'Qualcomm', 'Huawei', 'VMware', 'Accenture', 'Flipkart', 'AMD', 'HCL', 'Akamai', 'Cisco', 'Zoho', 'F5'],
      answer: {
        summary: 'An encoder reads the input, a decoder generates the output. Attention removed the fixed-size vector bottleneck.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Encoder', text: 'Reads the input sequence into a representation' },
              { title: 'Decoder', text: 'Generates the output step by step (translation, summarization)' },
              { title: 'Problem', text: 'Early versions squeezed everything into one fixed-size vector, a bottleneck for long sentences' },
              { title: 'Attention', text: 'Decoder looks back at all encoder states each step, weighted by relevance. Transformers made it the core of the model' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is an autoencoder, and what are its uses?',
      level: 'MEDIUM', pro: false, asked: 50, companies: ['HPE', 'Flipkart', 'Honeywell', 'EY', 'Google', 'GitLab', 'Nokia', 'Visa', 'Tech Mahindra', 'Razorpay', 'Nvidia', 'Tesla'],
      answer: {
        summary: 'An encoder compresses input into a latent code and a decoder reconstructs it; training minimizes reconstruction error.',
        blocks: [
          {
            type: 'points',
            title: 'Uses',
            items: [
              'Dimensionality reduction',
              'Denoising (denoising autoencoders)',
              'Anomaly detection: high reconstruction error flags unusual inputs',
              'Pretraining',
            ],
          },
          { type: 'tip', text: 'Variational autoencoders (VAEs) learn a probabilistic latent space, so you can generate new samples by sampling from it.' },
        ],
      },
    },
    {
      title: 'How does a GAN work, and what is mode collapse?',
      level: 'MEDIUM', pro: true, asked: 55, companies: ['Texas Instruments', 'PayPal', 'Nokia', 'Broadcom', 'Meta', 'Apple', 'Intel', 'Dell', 'Netflix', 'Airbnb', 'HCL', 'Honeywell', 'IBM', 'Palo Alto Networks', 'Qualcomm'],
      answer: {
        summary: 'A generator and a discriminator train against each other in a minimax game until the fakes look real.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Generator makes fake samples from noise; discriminator tells real from fake',
              'Training is unstable: networks can fall out of balance, gradients may vanish',
              'Mode collapse: the generator produces only a few kinds of outputs that fool the discriminator, ignoring data diversity',
              'Mitigations: Wasserstein loss with gradient penalty, minibatch discrimination, spectral normalization, careful learning-rate balance',
            ],
          },
        ],
      },
    },
    {
      title: 'How do diffusion models work, and how do they compare with GANs?',
      level: 'MEDIUM', pro: false, asked: 55, companies: ['Uber', 'Shopify', 'Goldman Sachs', 'JPMorgan', 'Salesforce', 'Huawei', 'Nokia', 'Capgemini', 'Atlassian', 'Adobe', 'Infosys', 'Freshworks', 'Jio', 'Twitter (X)'],
      answer: {
        summary: 'Diffusion models learn to reverse a gradual noising process, generating by denoising step by step.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Forward process', text: 'Gradually add Gaussian noise to a training image over many steps until it is pure noise' },
              { title: 'Learn to reverse', text: 'The model predicts the noise at each step' },
              { title: 'Generate', text: 'Start from random noise and denoise step by step, often guided by a text prompt' },
            ],
          },
          {
            type: 'compare',
            left: { title: 'Diffusion', items: ['Stable training', 'Covers the data distribution well (more diverse)', 'Slower sampling (many steps; reduced by faster samplers and distillation)'] },
            right: { title: 'GANs', items: ['Fast at inference', 'Harder to train', 'Prone to mode collapse'] },
          },
        ],
      },
    },
    {
      title: 'What is transfer learning, and what is the difference between feature extraction and fine-tuning?',
      level: 'EASY', pro: false, asked: 65, companies: ['KPMG', 'Cognizant', 'Zoho', 'Nagarro', 'Uber', 'Intel', 'VMware', 'F5', 'PayPal', 'Samsung', 'LinkedIn', 'Red Hat'],
      answer: {
        summary: 'Reuse a pretrained model for a new task. Feature extraction freezes the base; fine-tuning also updates it.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Feature extraction', items: ['Freeze pretrained layers', 'Train only a new output head', 'Safe with very small datasets'] },
            right: { title: 'Fine-tuning', items: ['Updates some or all pretrained layers with a small learning rate', 'Often unfreeze gradually', 'Adapts better, but can overfit small data or forget earlier knowledge'] },
          },
          { type: 'tip', text: 'Choose based on dataset size and how similar the new domain is to the pretraining data.' },
        ],
      },
    },
    {
      title: 'What is data augmentation, and how do you choose augmentations?',
      level: 'EASY', pro: false, asked: 50, companies: ['Twitter (X)', 'Netflix', 'VMware', 'Airtel', 'Paytm', 'Intel', 'Jio', 'Flipkart', 'Apple', 'Samsung', 'Accenture', 'Amazon'],
      answer: {
        summary: 'Label-preserving random transformations that add variety and reduce overfitting.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Images', text: 'Flips, crops, rotations, color jitter, cutout, mixup.' },
              { title: 'Text', text: 'Synonym replacement, back-translation.' },
              { title: 'Audio', text: 'Noise, time and pitch shifts.' },
            ],
          },
          {
            type: 'points',
            title: 'Choosing',
            items: [
              'Match real-world variation; do not flip digits or medical images where orientation matters',
              'Apply to training data only',
              'Check that validation performance improves',
            ],
          },
        ],
      },
    },
    {
      title: 'Explain self-attention step by step. What is its computational complexity?',
      level: 'HARD',
      pro: true,
      asked: 85,
      companies: ['LinkedIn', 'Bosch', 'Morgan Stanley', 'Stripe', 'Snowflake', 'Spotify', 'MongoDB', 'Siemens', 'PwC', 'Dropbox', 'Razorpay', 'Honeywell', 'Zomato', 'Databricks'],
      answer: {
        summary: 'Each token queries every other token; the output is a relevance-weighted sum of value vectors. Cost is quadratic in sequence length.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Project', text: 'Each token embedding is projected by learned matrices into a query (Q), key (K) and value (V)' },
              { title: 'Score', text: 'Scores = Q·Kᵀ divided by √d_k' },
              { title: 'Normalize', text: 'Softmax turns each row into attention weights' },
              { title: 'Combine', text: 'Output is the weighted sum of the value vectors' },
            ],
          },
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Every token attends directly to every other: long-range dependencies are one step away, all positions compute in parallel',
              'Compute and memory are quadratic in sequence length (an n × n score matrix), which makes long contexts expensive',
            ],
          },
        ],
      },
    },
    {
      title: 'Why do we divide the attention scores by the square root of the key dimension?',
      level: 'MEDIUM', pro: false, asked: 70, companies: ['Atlassian', 'Zoom', 'Slack', 'LinkedIn', 'GitHub', 'Dropbox', 'Texas Instruments', 'Intel', 'Twitter (X)', 'Wipro', 'Zoho', 'Accenture', 'JPMorgan', 'Barclays'],
      answer: {
        summary: 'It keeps the score variance roughly constant so softmax does not saturate and gradients do not vanish.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Dot products of high-dimensional vectors grow in magnitude with the dimension',
              'Large scores push softmax into saturated regions: one weight near 1, gradients near zero',
              'Dividing by √d_k keeps softmax well-behaved and training stable',
            ],
          },
        ],
      },
    },
    {
      title: 'Why does a transformer use multi-head attention instead of a single head?',
      level: 'MEDIUM', pro: false, asked: 70, companies: ['Microsoft', 'Samsung', 'Amazon', 'IBM', 'Infosys', 'Akamai', 'Huawei', 'Cisco', 'Zoho', 'NetApp', 'Cloudflare', 'Paytm', 'Ericsson', 'Nvidia', 'Qualcomm'],
      answer: {
        summary: 'Several heads attend in parallel over different learned projections, so each can specialize, at about the same total cost.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Heads can specialize, e.g. syntax, coreference, nearby vs distant tokens',
              'Outputs are concatenated and projected back to the model dimension',
              'Cost stays about the same: each head works in a smaller subspace (model dimension / number of heads)',
            ],
          },
        ],
      },
    },
    {
      title: 'Why do transformers need positional encoding, and what is RoPE?',
      level: 'MEDIUM', pro: false, asked: 65, companies: ['Walmart', 'Dell', 'Datadog', 'JPMorgan', 'IBM', 'Cisco', 'Razorpay', 'Flipkart', 'F5', 'Amazon', 'Ola', 'Morgan Stanley'],
      answer: {
        summary: 'Attention treats input as a set, so position must be injected. RoPE rotates queries and keys so scores depend on relative distance.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Why needed', text: 'Without positions, “dog bites man” and “man bites dog” look identical to attention.' },
              { title: 'Original and learned', text: 'Fixed sinusoidal vectors added to embeddings; many models learn positional embeddings instead.' },
              { title: 'RoPE', text: 'Rotates query and key vectors by a position-dependent angle, so scores depend on relative distance; extends better to longer contexts.' },
              { title: 'ALiBi', text: 'Adds a distance-based bias directly to the attention scores.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is masked (causal) self-attention, and where is it used?',
      level: 'MEDIUM', pro: true, asked: 65, companies: ['Nokia', 'Deloitte', 'HCL', 'PwC', 'Honeywell', 'LinkedIn', 'Dropbox', 'Nvidia', 'Siemens', 'Red Hat', 'Snap', 'Meesho', 'Datadog', 'Qualcomm', 'Oracle'],
      answer: {
        summary: 'A mask blocks attention to future positions so each token sees only itself and earlier tokens.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Scores for future positions are set to negative infinity before softmax',
              'Required in decoders and language-model training, where the model predicts the next token and must not see it',
              'Lets you train on all positions of a sequence in parallel in one forward pass',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between encoder-only, decoder-only and encoder-decoder transformers?',
      level: 'MEDIUM', pro: false, asked: 70, companies: ['Flipkart', 'Nokia', 'Nvidia', 'Akamai', 'Oracle', 'Intel', 'Uber', 'Jio', 'Qualcomm', 'Wipro', 'Arista', 'Cloudflare'],
      answer: {
        summary: 'They differ in attention direction and what they are best at: understanding, generating, or transforming one sequence into another.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Encoder-only (BERT)', text: 'Bidirectional attention, contextual representations. Classification, embeddings, search.' },
              { title: 'Decoder-only (GPT, Llama, Claude)', text: 'Causal attention, next-token prediction. Dominant for text generation and chat.' },
              { title: 'Encoder-decoder (T5, original transformer)', text: 'Encoder reads input; decoder generates output attending to it via cross-attention. Translation, summarization.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What advantages do transformers have over RNNs, LSTMs and CNNs?',
      level: 'MEDIUM', pro: false, asked: 65, companies: ['KPMG', 'Snowflake', 'Datadog', 'Zoom', 'Slack', 'GitLab', 'EY', 'Cisco', 'Amazon', 'Juniper', 'Tesla', 'Shopify'],
      answer: {
        summary: 'Parallel training, direct long-range connections and great scaling, at the cost of quadratic attention and heavy data needs.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Advantages', items: ['Parallel training over the whole sequence', 'Direct connections between any two tokens', 'Scale well with data and parameters', 'Transfer well via pretraining'] },
            right: { title: 'Costs', items: ['Quadratic attention memory', 'Large data and compute needs', 'Weaker built-in locality bias than CNNs (vision transformers need more data or augmentation)'] },
          },
        ],
      },
    },
    {
      title: 'What is the KV cache, and how do you estimate its memory?',
      level: 'HARD',
      pro: true,
      asked: 70,
      companies: ['Stripe', 'TCS', 'Ericsson', 'Nagarro', 'Snap', 'Databricks', 'Walmart', 'Flipkart', 'Visa', 'JPMorgan', 'Cognizant', 'Netflix', 'Siemens'],
      answer: {
        summary: 'The cache stores keys and values of past tokens per layer so each generation step only computes the new token. It grows linearly with context and batch size.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Without it, every step would recompute K and V for all previous tokens',
              'Memory = 2 (K and V) × layers × sequence length × model dimension × batch size × bytes per element',
              'Example: 32 layers, dim 4096, 4,096 tokens, batch 1, FP16 is about 2 GB',
              'For long contexts it, not the weights, often exhausts GPU memory',
            ],
          },
          {
            type: 'points',
            title: 'Ways to reduce it',
            items: ['Multi-query or grouped-query attention (share K and V across heads)', 'KV-cache quantization', 'Paged attention (vLLM)', 'Cache eviction'],
          },
        ],
      },
    },
    {
      title: 'What is FlashAttention, and why is it faster?',
      level: 'HARD',
      pro: true,
      asked: 60,
      companies: ['MongoDB', 'Morgan Stanley', 'Honeywell', 'Deloitte', 'Tech Mahindra', 'Zoom', 'Dropbox', 'PwC', 'HPE', 'Paytm', 'Qualcomm', 'Texas Instruments'],
      answer: {
        summary: 'It computes exact attention in tiles held in fast on-chip memory, avoiding the huge n × n matrix round trip to GPU memory.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Standard attention', items: ['Writes the full n × n score matrix to GPU high-bandwidth memory and reads it back', 'Bottleneck is memory traffic, not arithmetic'] },
            right: { title: 'FlashAttention', items: ['Tiles Q, K, V blocks to stay in fast on-chip SRAM', 'Uses an online softmax; never materializes the full matrix', 'Same exact output, lower memory, faster, longer sequences'] },
          },
        ],
      },
    },
    {
      title: 'How does quantization affect inference speed, memory and quality?',
      level: 'MEDIUM', pro: true, asked: 65, companies: ['Mphasis', 'Tech Mahindra', 'Spotify', 'LTIMindtree', 'Bosch', 'Barclays', 'Nokia', 'Oracle', 'Walmart', 'LinkedIn', 'TCS', 'Fortinet'],
      answer: {
        summary: 'Lower-precision weights shrink memory and speed up memory-bound decoding, at some risk to quality.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Store weights (sometimes activations or KV cache) in INT8 or INT4 instead of FP16: INT8 halves and INT4 quarters weight memory',
              'Smaller models fit on fewer GPUs; decoding speeds up because less data moves per token',
              'Quality can drop, especially at 4-bit or below or with outlier-heavy activations',
              'Post-training methods (GPTQ, AWQ) and quantization-aware training reduce the loss',
            ],
          },
          { type: 'tip', text: 'Always evaluate on your own task before and after quantizing.' },
        ],
      },
    },
    {
      title: 'What is LoRA, and why is it used for fine-tuning?',
      level: 'MEDIUM', pro: false, asked: 75, companies: ['Freshworks', 'Wipro', 'F5', 'Microsoft', 'NetApp', 'LTIMindtree', 'JPMorgan', 'Adobe', 'Siemens', 'Razorpay', 'Ola', 'Netflix'],
      answer: {
        summary: 'LoRA freezes the base weights and trains small low-rank matrices added to selected layers.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Adds low-rank matrices (A × B) to layers such as attention projections',
              'Tiny fraction of parameters train: memory and compute drop sharply, checkpoints are small, adapters can be swapped per task',
              'QLoRA keeps the frozen base model in 4-bit while training the adapters',
              'Quality is often close to full fine-tuning for style, format and domain adaptation, though not always for large knowledge changes',
            ],
          },
        ],
      },
    },
    {
      title: 'You get a GPU out-of-memory error while training. What do you do?',
      level: 'HARD', pro: true, asked: 70, companies: ['Infosys', 'Samsung', 'Jio', 'Stripe', 'Datadog', 'Mphasis', 'Meesho', 'Zoom', 'Amazon', 'Fortinet', 'PayPal', 'Ericsson', 'KPMG'],
      answer: {
        summary: 'Profile first, then cut memory with smaller batches plus accumulation, mixed precision, checkpointing, and sharding for big models.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Profile', text: 'Parameters, gradients, optimizer states and activations all take memory; Adam alone adds about two extra copies of the weights' },
              { title: 'Batch', text: 'Reduce batch size and use gradient accumulation to keep the effective batch size' },
              { title: 'Precision and attention', text: 'BF16 or FP16, activation (gradient) checkpointing, FlashAttention' },
              { title: 'Shrink the problem', text: 'Shorter sequences or smaller crops, smaller model or LoRA, 8-bit or paged optimizer' },
              { title: 'Scale out', text: 'Shard across GPUs (data, tensor, pipeline parallelism, ZeRO, FSDP); offload to CPU as a last resort' },
            ],
          },
        ],
      },
    },
    {
      title: 'How is a large language model trained end to end?',
      level: 'HARD',
      pro: true,
      asked: 80,
      companies: ['Adobe', 'JPMorgan', 'Nvidia', 'Airtel', 'Slack', 'Deloitte', 'Wipro', 'Capgemini', 'Cloudflare', 'Palo Alto Networks', 'ServiceNow', 'Tech Mahindra', 'Zomato', 'Goldman Sachs'],
      answer: {
        summary: 'Pretrain on next-token prediction, fine-tune on instructions, align to human preferences, then evaluate and optimize for serving.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Pretraining', text: 'Next-token prediction on a huge text corpus teaches language, knowledge and reasoning patterns' },
              { title: 'Supervised fine-tuning (SFT)', text: 'Train on curated instruction and response pairs so the model follows instructions' },
              { title: 'Preference alignment', text: 'RLHF (reward model plus reinforcement learning) or direct methods such as DPO move the model toward human-preferred answers' },
              { title: 'Evaluate and ship', text: 'Evaluation, safety testing, and serving optimization (quantization, batching, caching)' },
            ],
          },
        ],
      },
    },
  ],
};