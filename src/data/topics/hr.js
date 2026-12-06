// Topic: HR Interview Questions (HR category). Copy this file to add another topic, then import it in ../question-data.js
// Question format: see the template at the top of ../question-data.js
// Note: sample answers are written for one candidate (projects, college, dates). Replace the details with your own, and keep them true.

export const hrInterview = {
  name: 'HR Interview Questions',
  slug: 'hr',
  questions: [
    {
      title: 'Tell me about yourself.',
      level: 'EASY',
      asked: 95,
      companies: [],
      answer: {
        summary: 'Give a 60–90 second story: who you are now, what you built, and why this role.',
        blocks: [
          {
            type: 'steps',
            title: 'Structure',
            items: [
              { title: 'Present', text: 'Who you are now (final-year B.Tech CS, focused on becoming an AI engineer)' },
              { title: 'Past', text: 'What you built: RAGOps, AgentOps, MedLeaf-ViT' },
              { title: 'Future', text: 'Why this role and what you want to learn' },
            ],
          },
          { type: 'tip', text: 'Put your strongest topic last, because interviewers usually ask about whatever you mention at the end. Say only what is true for you.' },
        ],
      },
    },
    {
      title: 'Why do you want to work in AI?',
      level: 'EASY',
      asked: 80,
      companies: [],
      answer: {
        summary: 'Tie your answer to something you built, not to hype.',
        blocks: [
          {
            type: 'points',
            title: 'Sample answer',
            items: [
              'I enjoy building systems that solve real-world problems',
              'AI can understand unstructured information, make decisions and automate tasks that used to need human effort',
              'Working on DataPilot and RAGOps, I enjoyed the whole process: experimenting with LLMs, building RAG pipelines, evaluating accuracy, making them reliable for production',
              'AI is still early and there is a lot left to build',
            ],
          },
          { type: 'tip', text: 'Interviewers hear “AI is the future” constantly. Mention a specific problem that interests you (reliability, evaluation, retrieval quality) to signal depth.' },
        ],
      },
    },
    {
      title: 'Why do you want to join our company, and why this internship?',
      level: 'EASY',
      asked: 85,
      companies: [],
      answer: {
        summary: 'Show you chose them for a concrete reason and link one specific thing to your own work.',
        blocks: [
          { type: 'tip', text: 'Sample: “I read about [a specific product, team or blog post]. The work on [area] matches what I’ve been building. An internship here would let me see how these ideas work at real scale, and I’d learn faster from engineers who have solved these problems in production.”' },
          {
            type: 'points',
            title: 'Prepare',
            items: [
              'Research the product, team focus, recent launches, engineering blog and tech stack',
              'Never say “because it’s a big brand”',
              'Stay honest about startup vs large firm',
            ],
          },
        ],
      },
    },
    {
      title: 'Why should we hire you for this internship when you have no work experience?',
      level: 'MEDIUM',
      asked: 85,
      companies: [],
      answer: {
        summary: 'Convert “no experience” into evidence: shipped projects, deployments, measured comparisons.',
        blocks: [
          { type: 'tip', text: 'Sample: “I may not have formal industry experience, but I have shipped real projects end to end. RAGOps has a Next.js frontend, FastAPI backend with PostgreSQL, Qdrant and Redis, an evaluation engine and a deployed version, and I compared pipeline versions on the same question set instead of guessing. I learn quickly, debug patiently and can own a task from design to deployment.”' },
          {
            type: 'points',
            title: 'Do and avoid',
            items: [
              'Use projects, deployment, measurable comparisons, a research paper, consistent self-study',
              'Do not compare yourself with other candidates',
              'Do not say “I’m a hard worker” without proof',
            ],
          },
        ],
      },
    },
    {
      title: 'What are your strengths?',
      level: 'EASY',
      asked: 85,
      companies: [],
      answer: {
        summary: 'Pick two or three that fit the role and back each with a short example.',
        blocks: [
          {
            type: 'cards',
            title: 'Strengths drawn from this candidate’s work',
            items: [
              { title: 'Independent deep learning', text: 'Built evaluation platforms for RAG and agents instead of stopping at tutorials.' },
              { title: 'Honesty about quality', text: 'Found the paper’s claims did not match the notebook, so rebuilt the real system.' },
              { title: 'Ownership and shipping', text: 'Takes projects from idea to a deployed, working version.' },
            ],
          },
          { type: 'tip', text: 'Sample: “My strength is that I measure before I claim. In MedLeaf-ViT my notebook did not match the paper, so I rebuilt the full architecture. In RAGOps every change is tested on a fixed question set.”' },
        ],
      },
    },
    {
      title: 'What is your biggest weakness?',
      level: 'MEDIUM',
      asked: 85,
      companies: [],
      answer: {
        summary: 'Choose a real, non-critical weakness, show awareness, and explain what you are doing about it.',
        blocks: [
          { type: 'tip', text: 'Sample: “I tend to go deep and build things end to end, which sometimes makes me spend too long on a design before shipping a first version. I’ve started time-boxing work, cutting scope and building a simplified version first. It’s helping me deliver earlier and iterate.”' },
          {
            type: 'points',
            title: 'Rules',
            items: [
              'Never say “I’m a perfectionist”',
              'Never name a weakness that is essential to the job',
              'Another honest option: limited experience in a large team codebase, with steps you are taking (open source, code reviews, reading production code)',
            ],
          },
        ],
      },
    },
    {
      title: 'Your CGPA is 7.48. How do you justify it?',
      level: 'MEDIUM',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Be calm, honest and brief. No excuses; redirect to evidence of skill.',
        blocks: [
          { type: 'tip', text: 'Sample: “My CGPA is 7.48 and I know it is not my strongest number. I put a lot of my time into building real AI projects and research for practical skills. I’m confident in my fundamentals and happy to be assessed in technical rounds or a take-home task, because that shows what I can actually do.”' },
          {
            type: 'points',
            title: 'Avoid',
            items: ['Blaming teachers or the college', 'Claiming a trend you cannot support', 'Instead: offer to demonstrate skills and mention projects and paper work'],
          },
        ],
      },
    },
    {
      title: 'What are your biggest achievements?',
      level: 'EASY',
      asked: 75,
      companies: [],
      answer: {
        summary: 'Choose two that show impact and effort. Quantify where you can without inventing numbers.',
        blocks: [
          {
            type: 'points',
            title: 'Suggested achievements',
            items: [
              'Built and deployed RAGOps with a full evaluation engine and experiment harness',
              'Completed AgentOps with a coding agent and a multi-agent research system',
              'Built MedLeaf-ViT and prepared it as an IEEE-format research paper',
            ],
          },
          { type: 'tip', text: 'Sample: “I’m proud of building and deploying RAGOps. It compares RAG pipelines on retrieval and answer-quality metrics, and I ran experiments across three pipeline versions on the same question set. It taught me how to design an evaluation, not only an application.”' },
        ],
      },
    },
    {
      title: 'What do you do to stay updated and keep learning in AI?',
      level: 'EASY',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Name concrete sources and habits, and show that you learn by building.',
        blocks: [
          { type: 'tip', text: 'Sample: “I learn by building. I follow a topic map: Python, ML and deep learning, transformers, RAG, agents, evaluation, production. For each topic I study, then build or test it in a project, and keep structured notes (e.g. Docker notes in Markdown). When I read a paper, I try it on my own evaluation set before I trust it.”' },
          {
            type: 'points',
            title: 'Remember',
            items: ['Mention papers, engineering blogs, documentation, building, not just “YouTube and Google”', 'Have one recent thing you learned ready for the follow-up'],
          },
        ],
      },
    },
    {
      title: 'What motivates you?',
      level: 'EASY',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Keep it positive, specific and related to the work, not only salary or status.',
        blocks: [
          { type: 'tip', text: 'Sample: “I’m motivated by problems that are hard to get exactly right. When a RAG system gives a wrong answer, I like tracing the cause (parsing, chunking, retrieval or generation) and proving the fix with a metric. Seeing a system get measurably better keeps me going.”' },
        ],
      },
    },
    {
      title: 'How would your friends, teammates or mentors describe you?',
      level: 'EASY',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Pick two or three traits and support them with behavior.',
        blocks: [
          { type: 'tip', text: 'Sample: “Practical and persistent. If something doesn’t work, I keep debugging until I understand why, and I prefer a direct conversation about what works and what doesn’t.”' },
          { type: 'points', title: 'Remember', items: ['Traits: practical, curious, persistent, honest', 'Make sure they match what you showed elsewhere in the interview'] },
        ],
      },
    },
    {
      title: 'Describe yourself in three words.',
      level: 'EASY',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Pick words you can justify immediately, and expect “give an example of each”.',
        blocks: [
          { type: 'tip', text: 'Sample: “Curious, because I keep exploring how things work underneath; hands-on, because I learn by building; and dependable, because I finish what I start and communicate clearly.”' },
        ],
      },
    },
    {
      title: 'What do you do outside studies and projects?',
      level: 'EASY',
      asked: 50,
      companies: [],
      answer: {
        summary: 'One or two honest sentences about a real interest. It shows personality and balance.',
        blocks: [
          {
            type: 'points',
            title: 'Tips',
            items: [
              'If most of your time goes into building and learning, say so and add one genuine non-tech interest',
              'Do not invent hobbies; interviewers often follow up',
              'Connect it to a useful trait if natural (discipline from sports, patience from a creative hobby) without forcing it',
            ],
          },
        ],
      },
    },
    {
      title: 'What do you know about our company?',
      level: 'EASY',
      asked: 80,
      companies: [],
      answer: {
        summary: 'Do 20–30 minutes of research beforehand and connect one thing to your own work.',
        blocks: [
          {
            type: 'points',
            title: 'Research',
            items: ['Company website, product pages, engineering blog, recent news, job description', 'Note product, customers, technology and values'],
          },
          { type: 'tip', text: 'Structure: “You build [product] for [customers]. I noticed [recent launch or focus]. I’m especially interested in [team or technology] because it connects with my work on RAG and evaluation.” If you do not know something, be honest rather than guessing.' },
        ],
      },
    },
    {
      title: 'Walk me through your best project.',
      level: 'MEDIUM',
      asked: 90,
      companies: [],
      answer: {
        summary: 'Problem, what you built, how, results and what you learned, in two to three minutes, then stop for questions.',
        blocks: [
          { type: 'tip', text: 'Sample (RAGOps): “Teams build RAG chatbots quickly but rarely know whether the system is correct. RAGOps evaluates and monitors RAG pipelines: build a pipeline, test it in a playground, run it on an evaluation dataset, score it on retrieval metrics (recall, precision, MRR, nDCG) and answer metrics (faithfulness, relevance, hallucination). Next.js frontend, FastAPI backend with PostgreSQL, Qdrant and Redis, deployed on Vercel and Railway. I compared three pipeline versions on the same question set, which showed which changes (chunking, retrieval, reranking) really helped.”' },
          { type: 'tip', text: 'Be ready for follow-ups on every technology and number you mention. Do not mention anything you cannot explain.' },
        ],
      },
    },
    {
      title: 'Explain your project to a non-technical person.',
      level: 'MEDIUM',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Use one everyday analogy, then one sentence on your own contribution. Clarity beats jargon.',
        blocks: [
          { type: 'tip', text: 'Sample: “Imagine a company chatbot that answers from its documents, but sometimes gives a wrong answer very confidently. My project is like an exam and report card for that chatbot: it asks many test questions, checks whether it found the right pages and whether its answers are supported by them, and shows where it fails so the team can fix it.”' },
        ],
      },
    },
    {
      title: 'What was your role in the project?',
      level: 'EASY',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Be precise: say what you personally designed, built, tested and deployed, and credit teammates.',
        blocks: [
          { type: 'tip', text: 'Sample: “I owned the project end to end: I designed the evaluation approach, built the FastAPI backend and the Next.js dashboard, set up the databases and ran the experiments. I decided what to build first and what to cut.”' },
          { type: 'points', title: 'Avoid', items: ['“We did everything” when asked about your contribution'] },
        ],
      },
    },
    {
      title: 'What was the biggest challenge in your project, and how did you handle it?',
      level: 'MEDIUM',
      asked: 75,
      companies: [],
      answer: {
        summary: 'Use STAR with a real challenge and a lesson.',
        blocks: [
          { type: 'tip', text: 'Sample (MedLeaf-ViT): while preparing the paper I found a gap between what it claimed (dual-branch CNN and ViT with a custom token-pruning module) and what my Colab notebook did (fine-tuning a pretrained model, no custom architecture). Instead of submitting anyway, I built the full system so the paper matched the work. It took longer, but I can now defend the result.' },
          { type: 'tip', text: 'Alternative story: in RAGOps the experiment became too broad, so I simplified it to a single document set and rebuilt the pipeline versions cleanly so comparisons were fair.' },
        ],
      },
    },
    {
      title: 'What would you do differently if you built it again?',
      level: 'MEDIUM',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Show reflection, not regret. Name one or two concrete improvements.',
        blocks: [
          { type: 'tip', text: 'Sample: “I’d define the evaluation dataset and success metrics before writing most of the application code, start with the smallest working version and deploy earlier for feedback, and add more automated tests around the evaluation pipeline.”' },
          { type: 'points', title: 'Avoid', items: ['Saying “nothing”: it suggests you did not learn from the project'] },
        ],
      },
    },
    {
      title: 'Why did you choose to build these projects?',
      level: 'EASY',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Connect the projects to one theme (reliability and evaluation) so the portfolio looks intentional.',
        blocks: [
          { type: 'tip', text: 'Sample: “Most tutorials stop when the chatbot gives an answer, but real companies care whether it is correct, safe and affordable. So I built evaluation and observability projects: RAGOps for retrieval-based systems and AgentOps for agents, because that is where AI engineers add real value.”' },
        ],
      },
    },
    {
      title: 'Tell me about your research paper experience.',
      level: 'MEDIUM',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Explain the system simply, the lesson on research integrity, and state the paper’s status exactly.',
        blocks: [
          { type: 'tip', text: 'Sample: “MedLeaf-ViT is an offline system for recognizing Indian medicinal plants using a dual-branch CNN and Vision Transformer with a custom token-refinement module. I wrote it in IEEE format with a mentor. The biggest lesson was research integrity: when the implementation didn’t match the claims, I rebuilt the system, and I re-ran the evaluation after cleaning the dataset labels.”' },
          {
            type: 'points',
            title: 'Be ready to explain',
            items: ['The architecture simply', 'The dataset and metrics', 'What you learned about reproducibility', 'Do not overstate the status (submitted, accepted); say exactly where it stands'],
          },
        ],
      },
    },
    {
      title: 'How do you handle it when you don’t know something?',
      level: 'EASY',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Say you don’t know yet, then explain how you would find out. Never bluff.',
        blocks: [
          { type: 'tip', text: 'Sample: when I had to migrate a schema search layer from one vector database to another, I read the documentation, built a small test, compared results against the old setup, then migrated. I ask mentors or teammates after I’ve tried first.' },
          { type: 'points', title: 'Remember', items: ['Honesty plus a learning plan lands better than a confident wrong answer'] },
        ],
      },
    },
    {
      title: 'How do you learn a new technology quickly?',
      level: 'EASY',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Describe a repeatable loop with a real example.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Learn the core idea', text: 'Official documentation, source code, tutorials, papers' },
              { title: 'Build a small example', text: 'Get something working' },
              { title: 'Break it on purpose', text: 'Understand the failure modes' },
              { title: 'Apply it in a real project', text: 'Example: Docker, learned via structured notes on containers vs VMs, commands, Docker Hub, then practice on own projects' },
            ],
          },
          { type: 'tip', text: 'Mention how long it takes you to become productive and which sources you trust.' },
        ],
      },
    },
    {
      title: 'How do you check that your project actually works?',
      level: 'MEDIUM',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Use a fixed evaluation set and measure properly, not a few demo questions.',
        blocks: [
          { type: 'tip', text: 'Sample: “For the resume Q&A experiment I ran all pipeline versions on the same 51 questions, so differences came from the changes and not the data. I track retrieval and answer metrics separately, and in AgentOps I based results on real task runs instead of made-up numbers.”' },
          { type: 'points', title: 'Remember', items: ['Shows engineering maturity', 'Be ready to explain one metric in plain words'] },
        ],
      },
    },
    {
      title: 'How do you prioritize when time is short?',
      level: 'MEDIUM',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Protect what proves the main claim first, and cut scope deliberately.',
        blocks: [
          { type: 'tip', text: 'Sample: “In AgentOps I used a four-week plan and decided real benchmarking would take priority over fancier sandboxing or more agent roles if time ran short. I started with a simpler way to run tests and improved it later.”' },
          { type: 'points', title: 'Remember', items: ['Show that you cut scope deliberately, not randomly', 'Be able to explain the trade-offs'] },
        ],
      },
    },
    {
      title: 'Do you use AI tools while coding? Is the work really yours?',
      level: 'MEDIUM',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Be honest, and be ready to prove you understand every part.',
        blocks: [
          { type: 'tip', text: 'Sample: “Yes, I use AI assistants for boilerplate, debugging ideas and learning, but I design the architecture, review every change, test it, and can explain any part of my project. I can walk through the code or implement something live.”' },
          {
            type: 'points',
            title: 'Rules',
            items: [
              'Be ready to explain a file, change a feature or debug in front of the interviewer',
              'Do not claim you wrote everything by hand if you did not',
              'Do not hide tool use that company policy may care about',
            ],
          },
        ],
      },
    },
    {
      title: 'Which projects should we look at on your GitHub?',
      level: 'EASY',
      asked: 45,
      companies: [],
      answer: {
        summary: 'Point to two or three with a one-line reason each.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'RAGOps', text: 'Evaluation platform for RAG. Shows full-stack work and evaluation thinking. Start here.' },
              { title: 'AgentOps', text: 'Agent reliability.' },
              { title: 'MedLeaf-ViT', text: 'Research project.' },
              { title: 'Supporting work', text: 'DataPilot (text-to-SQL), Substrate, Road to Offer.' },
            ],
          },
          { type: 'tip', text: 'Before the interview, check that README files are clear, links work and live demos are up.' },
        ],
      },
    },
    {
      title: 'How should you structure answers to behavioral questions?',
      level: 'EASY',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Use STAR and keep a bank of six to eight reusable true stories.',
        blocks: [
          {
            type: 'steps',
            title: 'STAR',
            items: [
              { title: 'Situation', text: 'Brief context' },
              { title: 'Task', text: 'Your responsibility' },
              { title: 'Action', text: 'What you personally did (the most important part)' },
              { title: 'Result', text: 'The outcome, plus what you learned' },
            ],
          },
          {
            type: 'points',
            title: 'Stories to prepare',
            items: ['Best project', 'Teamwork', 'Conflict or disagreement', 'Deadline', 'Failure or mistake', 'Feedback received', 'Initiative', 'Keep each to 90 seconds–2 minutes, say “I” for your own actions, end with a result and a lesson'],
          },
        ],
      },
    },
    {
      title: 'Tell me about a time you worked in a team.',
      level: 'MEDIUM',
      asked: 80,
      companies: [],
      answer: {
        summary: 'Show you communicate, share credit and care about the team’s result.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Situation', text: 'A project or hackathon with several people and a shared goal' },
              { title: 'Task', text: 'Your specific part (e.g. backend or evaluation logic)' },
              { title: 'Action', text: 'Agreed interfaces, split work, shared progress, helped when someone was blocked' },
              { title: 'Result', text: 'What the team delivered and what you learned about collaboration' },
            ],
          },
          { type: 'tip', text: 'Sample (adapt with your real example): “I took responsibility for the backend API. We agreed on request/response formats first so the frontend could be built in parallel. When a teammate got stuck on integration, I paired with him for an hour and we delivered on time. Clear interfaces save more time than extra coding hours.”' },
        ],
      },
    },
    {
      title: 'Tell me about a time you disagreed with a teammate or mentor.',
      level: 'MEDIUM',
      asked: 75,
      companies: [],
      answer: {
        summary: 'Show respect, evidence and a constructive outcome. Never criticize the person.',
        blocks: [
          { type: 'tip', text: 'Sample: “A teammate and I disagreed on the approach. Instead of arguing, I proposed a quick comparison: we tried both on the same test set. His was better in one area and mine in another, so we combined them. Data resolves disagreements faster than opinions.”' },
          { type: 'points', title: 'With a senior or mentor', items: ['Ask questions to understand their reasoning', 'Share your evidence politely', 'Accept the decision if it goes the other way'] },
        ],
      },
    },
    {
      title: 'Tell me about a time you worked under a tight deadline.',
      level: 'MEDIUM',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Highlight planning, prioritization and communication, not just long hours.',
        blocks: [
          { type: 'tip', text: 'Sample (AgentOps, four weeks): split into weekly milestones: core loop, instrumentation, evaluation, failure analysis. I decided in advance that real benchmark runs mattered more than fancy sandboxing or extra agent roles, so I started with a simpler way to run tests and cut scope on the rest. I finished with a working system and honest results from real runs.' },
        ],
      },
    },
    {
      title: 'Tell me about a mistake or failure and what you learned.',
      level: 'MEDIUM',
      asked: 80,
      companies: [],
      answer: {
        summary: 'Pick a real mistake with a clear lesson, own it without blaming others, and finish with what you changed.',
        blocks: [
          { type: 'tip', text: 'Sample: “I initially wrote the paper around an architecture my notebook didn’t implement. I caught the gap before submission, took responsibility, rebuilt the system so the claims were true, and re-ran the evaluation. Now I define what I’ll claim and verify it with experiments before writing.”' },
        ],
      },
    },
    {
      title: 'Tell me about a time you received critical feedback.',
      level: 'MEDIUM',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Show that you listen, act and follow up. Never call feedback unfair.',
        blocks: [
          { type: 'tip', text: 'Sample (adapt): “A mentor said sections of my paper were unclear and placeholders needed finalizing. I made a checklist from the comments, fixed formatting, replaced placeholders and re-ran the full evaluation after cleaning dataset labels. The paper was clearer afterward, and I now ask for feedback earlier.”' },
        ],
      },
    },
    {
      title: 'Tell me about a time you took initiative or showed ownership.',
      level: 'MEDIUM',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Show something nobody asked you to do, the result, and what you learned.',
        blocks: [
          { type: 'tip', text: 'Sample: “I saw that most chatbot demos have no measurement behind them. On my own, I built a platform that scores RAG pipelines and another that tracks agent reliability, deployed them and used them to compare pipeline versions. Nobody assigned this; I wanted to understand how production AI systems are validated.”' },
        ],
      },
    },
    {
      title: 'Tell me about a time you dealt with an unclear or changing requirement.',
      level: 'MEDIUM',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Ask clarifying questions, write down assumptions, deliver a small first version, and confirm direction.',
        blocks: [
          { type: 'tip', text: 'Sample: “My RAG experiment’s scope kept growing. I defined the main question (which retrieval choices improve answers), narrowed to one handbook document, and rebuilt three clean pipeline versions with a fixed metric set. A clear question made it manageable, and I could add more later.”' },
        ],
      },
    },
    {
      title: 'How do you manage your time between academics, projects and other commitments?',
      level: 'EASY',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Mention concrete habits and be honest about trade-offs.',
        blocks: [
          { type: 'tip', text: 'Sample: “I plan weekly with fixed time for classes and revision and break projects into small milestones. I use a task list, review it every few days and protect time for the highest-impact work. Under pressure I drop low-value tasks instead of compromising on quality.”' },
        ],
      },
    },
    {
      title: 'Tell me about a time you had to learn something very quickly.',
      level: 'MEDIUM',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Show your learning process: documentation, small experiment, validate, apply.',
        blocks: [
          { type: 'tip', text: 'Sample: “I needed to move a schema-retrieval layer from one vector database to another in a text-to-SQL project. I read the documentation, built a small test collection, compared search results against the old setup, then migrated step by step. I quickly became comfortable with how the new database stores, filters and ranks data.”' },
        ],
      },
    },
    {
      title: 'Tell me about a time you were tempted to cut a corner. What did you do?',
      level: 'MEDIUM',
      asked: 50,
      companies: [],
      answer: {
        summary: 'This tests integrity. Say you prefer being correct over looking good and would raise problems early.',
        blocks: [
          { type: 'tip', text: 'Sample: “With limited time it would have been easier to report expected benchmark numbers for my agent platform. I used only results from real task runs, even if the first results were less impressive. The honest numbers also showed me real failure patterns I could fix.”' },
        ],
      },
    },
    {
      title: 'How do you handle stress or pressure?',
      level: 'EASY',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Describe a real coping method with a short example. Do not say “I don’t get stressed”.',
        blocks: [
          { type: 'tip', text: 'Sample: “I break the pressure into concrete tasks, start with the most important, and communicate early if something is at risk. When a bug blocks me, I take a short break, then isolate the problem with a minimal test.”' },
        ],
      },
    },
    {
      title: 'What would you do if a teammate was not contributing?',
      level: 'MEDIUM',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Judgment test: talk first, escalate second, stay factual.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Talk privately', text: 'Find out if something is blocking them (unclear tasks, workload) and offer help' },
              { title: 'Escalate calmly', text: 'If it continues and affects the team, raise it with the lead, focusing on the task and impact, not blame' },
              { title: 'Goal', text: 'Get the work done and keep the relationship' },
            ],
          },
        ],
      },
    },
    {
      title: 'What if you disagreed with your manager’s technical decision?',
      level: 'MEDIUM',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Disagree and commit: understand, present evidence, then support the decision.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Understand', text: 'They may know constraints you don’t' },
              { title: 'Present evidence', text: 'A quick experiment or comparison, plus an alternative' },
              { title: 'Commit', text: 'If they still choose their approach, support it and note the risk so you can revisit with data' },
            ],
          },
        ],
      },
    },
    {
      title: 'Tell me about a time an AI system you built gave a wrong or unsafe output. What did you do?',
      level: 'MEDIUM',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Describe the failure, how you found the cause, and how you prevented it from recurring.',
        blocks: [
          { type: 'tip', text: 'Sample (adapt): “In a RAG pipeline an answer sounded confident but wasn’t supported by the documents. I traced step by step and found the right passage wasn’t being retrieved, so I changed chunking and retrieval and measured again on the same question set. Faithfulness and recall improved, and I added the failing question to my test set so it can’t regress silently.”' },
          { type: 'points', title: 'The habit that matters', items: ['Reproduce', 'Locate the failing stage', 'Fix', 'Add a regression test'] },
        ],
      },
    },
    {
      title: 'How do you think about responsible AI, such as bias, privacy and safety?',
      level: 'MEDIUM',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Treat them as engineering requirements and keep it practical, tied to your experience.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Privacy', text: 'Avoid sensitive data in prompts and logs; apply access control to retrievable documents.' },
              { title: 'Safety', text: 'Test for hallucinations and misuse, keep humans in the loop for risky actions, treat retrieved or user content as untrusted.' },
              { title: 'Bias', text: 'Evaluate on varied examples instead of assuming a model is fair.' },
            ],
          },
        ],
      },
    },
    {
      title: 'Where do you see yourself in five years?',
      level: 'EASY',
      asked: 80,
      companies: [],
      answer: {
        summary: 'Show realistic, skill-focused ambition that fits the company and role.',
        blocks: [
          { type: 'tip', text: 'Sample: “A strong AI engineer who can own production systems end to end: retrieval, agents, evaluation and deployment. First, learn how a real team builds and operates these systems, then take on larger responsibility such as designing evaluation and reliability for AI products. This internship is the first step.”' },
          { type: 'points', title: 'Avoid', items: ['“In your seat”', 'Plans that make the internship look temporary', 'Title-focused answers'] },
        ],
      },
    },
    {
      title: 'What do you expect to learn from this internship, and what are your goals?',
      level: 'EASY',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Name two or three specific learning goals and one deliverable.',
        blocks: [
          { type: 'tip', text: 'Sample: “I’d like to see how production AI systems are built and monitored: data, evaluation, deployment, cost and reliability. My goals are to deliver a useful piece of work, learn from code reviews, and become someone the team can trust with bigger tasks.”' },
        ],
      },
    },
    {
      title: 'Would you be interested in a full-time role after the internship?',
      level: 'EASY',
      asked: 65,
      companies: [],
      answer: {
        summary: 'Be honest about your plans.',
        blocks: [
          { type: 'tip', text: 'Sample: “Yes. If the internship goes well and the team finds my work valuable, I’d be very happy to continue after graduation in June 2027. I’m treating this as a chance to prove myself and see if it’s the right fit on both sides.”' },
          { type: 'points', title: 'Remember', items: ['If you are considering higher studies, say so only if true and keep it brief'] },
        ],
      },
    },
    {
      title: 'What are your stipend or salary expectations?',
      level: 'MEDIUM',
      asked: 70,
      companies: [],
      answer: {
        summary: 'Research the market range first and never give a number from nowhere.',
        blocks: [
          { type: 'tip', text: 'Sample: “I’m more focused on learning and the opportunity right now. I’d expect a stipend in line with your internship standards and the market for this role. I’m open to discussing it once I know more about the responsibilities.”' },
          { type: 'points', title: 'If pushed', items: ['Give a researched, reasonable range and say you are flexible', 'Avoid lowballing or demanding too much', 'Ask about conversion terms as well'] },
        ],
      },
    },
    {
      title: 'When can you start, and for how long can you intern?',
      level: 'EASY',
      asked: 60,
      companies: [],
      answer: {
        summary: 'State your real availability clearly and plan around academic commitments.',
        blocks: [
          { type: 'tip', text: 'Sample: “I’m in my final year, graduating in June 2027. I can start from [date] and commit [duration], and I’ll plan around exams and submissions so they don’t affect my work here.”' },
          { type: 'points', title: 'Check beforehand', items: ['Semester schedule and exam dates', 'Remote, hybrid or on-site', 'Hours or months you can commit', 'Your college’s internship and attendance rules'] },
        ],
      },
    },
    {
      title: 'Are you willing to relocate or work from the office?',
      level: 'EASY',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Answer honestly and positively. If you have constraints, state them calmly and ask about options.',
        blocks: [
          { type: 'tip', text: 'Sample: “Yes, I’m comfortable working from the office and can relocate. Could you tell me about the work arrangement and whether the company supports interns with accommodation or relocation?”' },
          { type: 'points', title: 'Remember', items: ['Do not agree to something you cannot do'] },
        ],
      },
    },
    {
      title: 'Are you comfortable with a bond or a service agreement?',
      level: 'MEDIUM',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Ask for the details before answering, and read the document before signing.',
        blocks: [
          { type: 'tip', text: 'Sample: “I’d like to understand the terms first. Could you share the details and how it applies to interns? I’m committed to doing my best work and staying where I’m learning, and I’ll read the terms carefully before accepting.”' },
          { type: 'points', title: 'Ask about', items: ['Duration', 'Conditions and penalties', 'How it applies to interns vs full-time roles', 'Do not accept vague promises; clarify what is binding in writing'] },
        ],
      },
    },
    {
      title: 'Do you have any other offers or interviews in progress?',
      level: 'EASY',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Be honest and professional. Do not invent offers or hide other interviews.',
        blocks: [
          { type: 'tip', text: 'Sample: “I’m interviewing with a few companies, but this role is a strong fit for the work I’m interested in. If I receive another offer, I’ll be transparent about timelines.”' },
          { type: 'points', title: 'If you have none', items: ['Say you are exploring and prioritizing roles that match your AI interests'] },
        ],
      },
    },
    {
      title: 'Would you be okay with tasks that are not glamorous, such as data cleaning, testing or documentation?',
      level: 'EASY',
      asked: 55,
      companies: [],
      answer: {
        summary: 'This tests attitude. Show you value fundamentals and are team-oriented.',
        blocks: [
          { type: 'tip', text: 'Sample: “Yes. In my projects much of the improvement came from unglamorous parts: cleaning dataset labels, building evaluation sets, fixing parsing problems. Reliable AI products depend on that work.”' },
        ],
      },
    },
    {
      title: 'What kind of work environment and manager do you prefer?',
      level: 'EASY',
      asked: 55,
      companies: [],
      answer: {
        summary: 'Show flexibility. Avoid extremes like “no supervision” or “constant guidance”.',
        blocks: [
          { type: 'tip', text: 'Sample: “Clear expectations, frequent and direct feedback, and room to take ownership. A manager who explains the goal and constraints, lets me propose the approach, and reviews my work regularly.”' },
        ],
      },
    },
    {
      title: 'How will you balance the internship with your final-year commitments?',
      level: 'MEDIUM',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Mention concrete planning habits and early transparency. Interviewers worry about interns who disappear during exams.',
        blocks: [
          { type: 'tip', text: 'Sample: “I’ve planned my schedule around classes, exams and submissions. I’ll agree on working hours and expectations upfront, communicate early if there’s a clash, and keep my tasks well-scoped and tracked so deadlines aren’t affected.”' },
        ],
      },
    },
    {
      title: 'How do you handle rejection or a setback in the interview process?',
      level: 'EASY',
      asked: 50,
      companies: [],
      answer: {
        summary: 'Show resilience and a concrete improvement habit, not frustration or blame.',
        blocks: [
          { type: 'tip', text: 'Sample: “I treat it as information. I ask for feedback if possible, identify what to improve (a weak topic or how I explained a project) and practice before the next interview. Rejections in competitive roles are normal.”' },
        ],
      },
    },
    {
      title: 'What questions should you ask the HR or interviewer?',
      level: 'EASY',
      asked: 75,
      companies: [],
      answer: {
        summary: 'Pick three or four that show genuine interest. Avoid salary, leave or perks in a first conversation unless they raise it.',
        blocks: [
          {
            type: 'points',
            title: 'Good questions',
            items: [
              'What would a successful internship look like after the first month and at the end?',
              'What projects might an intern work on, and which technologies does the team use?',
              'How are interns mentored and reviewed?',
              'What does the team do to evaluate and monitor its AI systems?',
              'What are the next steps and the timeline?',
            ],
          },
          { type: 'tip', text: 'Write your questions down and ask them confidently. It signals curiosity and preparation.' },
        ],
      },
    },
    {
      title: 'Is there anything else you would like to add?',
      level: 'EASY',
      asked: 60,
      companies: [],
      answer: {
        summary: 'Use it as a short closing pitch, not a repeat of your introduction.',
        blocks: [
          { type: 'tip', text: 'Sample: “Thank you for the conversation. I build things end to end, I measure results honestly, and I learn quickly. I’m excited about this role and would be glad to show my work in more detail or complete a task to demonstrate my skills.”' },
          { type: 'points', title: 'Remember', items: ['End with thanks, enthusiasm and willingness to take the next step'] },
        ],
      },
    },
    {
      title: 'How should you prepare on the day of the HR interview?',
      level: 'EASY',
      asked: 50,
      companies: [],
      answer: {
        summary: 'Prepare before, stay structured and honest during, and follow up after.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Before', text: 'Review your resume line by line, practice top ten answers aloud, prepare two or three project stories, research the company, test device, camera and internet for online interviews.' },
              { title: 'During', text: 'Listen fully before answering, keep answers structured and concise, make eye contact (or look at the camera), be honest about gaps, ask for a moment to think if needed.' },
              { title: 'After', text: 'Send a short thank-you message, note the questions you found hard, and use them to improve your next preparation.' },
            ],
          },
        ],
      },
    },
  ],
};