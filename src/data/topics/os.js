// Topic: Operating Systems (Core category). Import it in ../question-data.js
// Question format: see the template at the top of ../question-data.js
// This PDF has no difficulty, "asked %" or Pro data. `level` is my own judgement; `asked` is omitted; `companies` is empty. Edit as needed.

export const operatingSystems = {
  name: 'Operating Systems',
  slug: 'os',
  questions: [
    {
      title: 'What is an operating system, and what are its main functions?',
      level: 'EASY', pro: false, asked: 25, companies: ['Bosch', 'Red Hat', 'JPMorgan', 'Ericsson', 'Nvidia', 'Huawei', 'Meesho', 'LinkedIn', 'Akamai', 'ServiceNow', 'Databricks', 'Honeywell', 'Adobe', 'Texas Instruments', 'Myntra'],
      answer: {
        summary: 'An OS is system software that manages hardware resources and provides services to applications, acting as the interface between users, programs and hardware.',
        blocks: [
          { type: 'points', title: 'Main functions', items: ['Process management (creation, scheduling, termination)', 'Memory management (allocation, virtual memory, protection)', 'File system management', 'Device and I/O management', 'Security and access control', 'User interface (shell or GUI) plus the system call interface'] },
          { type: 'tip', text: 'Goals: convenience for users, efficient use of resources, and isolation so programs cannot damage each other or the system.' },
        ],
      },
    },
    {
      title: 'What is the difference between the kernel and the operating system? What are monolithic, microkernel and hybrid kernels?',
      level: 'MEDIUM', pro: false, asked: 49, companies: ['Barclays', 'Flipkart', 'Amazon', 'Tech Mahindra', 'Akamai', 'Uber', 'Apple', 'Microsoft', 'Jio', 'Ola', 'GitLab', 'TCS', 'Google', 'Walmart'],
      answer: {
        summary: 'The kernel is the privileged core of the OS; the OS also includes system libraries, utilities and the shell.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Monolithic (Linux)', text: 'Scheduler, file systems, drivers and networking all run in kernel space as one program. Fast, but a faulty driver can crash the system.' },
              { title: 'Microkernel (Minix, QNX)', text: 'Only scheduling, memory and IPC in the kernel; other services are user-space servers. More modular and robust, but more message-passing overhead.' },
              { title: 'Hybrid (Windows NT, macOS)', text: 'A mix of both, keeping some services in the kernel for speed.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What are user mode and kernel mode, and how does the CPU switch between them?',
      level: 'EASY', pro: false, asked: 39, companies: ['PayPal', 'LTIMindtree', 'Infosys', 'TCS', 'NetApp', 'Paytm', 'Atlassian', 'Akamai', 'Zoho', 'Ericsson', 'Capgemini', 'Nokia', 'Intel'],
      answer: {
        summary: 'Kernel mode can run any instruction and touch all memory and hardware; user mode is restricted so a buggy app cannot corrupt the system.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['The CPU switches to kernel mode on a system call, an interrupt or an exception', 'It returns to user mode when the kernel finishes (a mode bit in a CPU register records the current mode)', 'Privileged instructions (I/O, changing page tables, halting) fault if run in user mode'] },
        ],
      },
    },
    {
      title: 'What is a system call, and how does it work?',
      level: 'MEDIUM', pro: false, asked: 17, companies: ['Infosys', 'Cognizant', 'Uber', 'Dell', 'Salesforce', 'Palo Alto Networks', 'Intel', 'Morgan Stanley', 'Apple', 'TCS', 'Samsung', 'Nvidia'],
      answer: {
        summary: 'The controlled entry point through which a user program asks the kernel for a service, such as opening a file, creating a process or allocating memory.',
        blocks: [
          {
            type: 'steps',
            title: 'Flow',
            items: [
              { title: 'Wrapper', text: 'The program calls a library wrapper (e.g. open or write in libc)' },
              { title: 'Trap', text: 'It puts the call number and arguments in registers and executes a trap instruction (syscall)' },
              { title: 'Kernel mode', text: 'The CPU switches to kernel mode and jumps to the kernel’s handler' },
              { title: 'Work and return', text: 'The kernel validates arguments, does the work, returns the result to user mode' },
            ],
          },
          { type: 'points', title: 'Categories', items: ['Process control: fork, exec, exit', 'File management: open, read, write, close', 'Device management: ioctl', 'Information: getpid', 'Communication: pipe, socket'] },
          { type: 'tip', text: 'printf may call write underneath. strace shows the actual system calls.' },
        ],
      },
    },
    {
      title: 'What is an interrupt, and how does it differ from an exception (trap)?',
      level: 'MEDIUM', pro: false, asked: 47, companies: ['Microsoft', 'Freshworks', 'Tesla', 'Snap', 'Siemens', 'Dell', 'LinkedIn', 'Infosys', 'EY', 'Honeywell', 'Dropbox', 'HCL', 'Visa', 'MongoDB', 'Mphasis'],
      answer: {
        summary: 'Interrupts are asynchronous signals from hardware; exceptions and traps are synchronous and caused by the running instruction.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Interrupt', items: ['Asynchronous, from hardware', 'Keyboard press, disk read finished, timer tick', 'Makes the CPU pause and run an interrupt handler'] },
            right: { title: 'Exception / trap', items: ['Synchronous, caused by the instruction', 'Divide by zero, page fault, or an intentional system call'] },
          },
          { type: 'tip', text: 'Handling: save CPU state, look up the handler in the interrupt vector table, run it in kernel mode, restore state and resume. The timer interrupt is how the OS regains control for preemptive scheduling.' },
        ],
      },
    },
    {
      title: 'Describe the boot process.',
      level: 'EASY', pro: true, asked: 58, companies: ['Spotify', 'Akamai', 'Apple', 'Mphasis', 'Cognizant', 'Persistent', 'Ola', 'Stripe', 'Netflix', 'Arista', 'Capgemini', 'Nagarro', 'Oracle', 'Accenture', 'Twitter (X)'],
      answer: {
        summary: 'Firmware, then bootloader, then kernel, then the first user-space process.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Firmware', text: 'BIOS or UEFI runs hardware checks (POST) and finds a boot device' },
              { title: 'Bootloader', text: 'E.g. GRUB loads the kernel image, and often an initial RAM disk, into memory and starts it' },
              { title: 'Kernel init', text: 'Initialises memory management, drivers and devices; mounts the root file system' },
              { title: 'Init', text: 'Starts the first user-space process (init or systemd, PID 1), which launches services and login' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between a program and a process? What does a process’s memory layout look like?',
      level: 'EASY', pro: false, asked: 55, companies: ['Ola', 'Amazon', 'ServiceNow', 'Zoom', 'HPE', 'Razorpay', 'MongoDB', 'Capgemini', 'Snowflake', 'Dropbox', 'Apple', 'Zomato', 'JPMorgan', 'AMD', 'Akamai'],
      answer: {
        summary: 'A program is a passive file of instructions on disk; a process is a running instance with its own address space, registers, open files and state. One program can have many processes.',
        blocks: [
          {
            type: 'steps',
            title: 'Layout, low to high addresses',
            items: [
              { title: 'Text', text: 'Code, read-only' },
              { title: 'Data', text: 'Initialised globals' },
              { title: 'BSS', text: 'Uninitialised globals, zeroed' },
              { title: 'Heap', text: 'Dynamic allocation, grows upward' },
              { title: 'Stack', text: 'Function calls and local variables, grows downward' },
            ],
          },
          { type: 'tip', text: 'Memory-mapped regions sit in between the heap and the stack.' },
        ],
      },
    },
    {
      title: 'What are the states of a process, and what is a process control block (PCB)?',
      level: 'EASY', pro: false, asked: 60, companies: ['Arista', 'LinkedIn', 'IBM', 'NetApp', 'LTIMindtree', 'Akamai', 'Samsung', 'Huawei', 'Apple', 'Zoho', 'Cloudflare', 'TCS', 'Tech Mahindra', 'Uber', 'Palo Alto Networks'],
      answer: {
        summary: 'A process moves between New, Ready, Running, Waiting and Terminated. The PCB is the kernel’s record of the process.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'States', text: 'New (being created), Ready (waiting for CPU), Running, Waiting/Blocked (waiting for I/O or an event), Terminated.' },
              { title: 'Transitions', text: 'Ready→Running on dispatch; Running→Ready on preemption; Running→Waiting on an I/O request; Waiting→Ready when the event completes.' },
              { title: 'PCB contents', text: 'Process ID, state, program counter and registers, scheduling info, memory info (page tables), open file descriptors, accounting data, parent and child links. Saved and restored on context switches.' },
            ],
          },
        ],
      },
    },
    {
      title: 'How do fork() and exec() work?',
      level: 'MEDIUM', pro: true, asked: 30, companies: ['Amazon', 'Capgemini', 'Fortinet', 'Microsoft', 'Walmart', 'Apple', 'HPE', 'ServiceNow', 'LTIMindtree', 'Wipro', 'Meesho', 'JPMorgan', 'Airtel'],
      answer: {
        summary: 'fork() copies the calling process; exec() replaces its program image. Together they are how shells run commands.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['fork() creates a child copy of the parent (copy-on-write makes it cheap); returns 0 in the child, the child’s PID in the parent, -1 on failure', 'exec() replaces the memory image with a new program; the PID stays the same and it does not return on success', 'Shell pattern: fork, exec in the child, parent calls wait() to collect the exit status'] },
          {
            type: 'points',
            title: 'Example (C)',
            items: [
              'pid_t pid = fork();',
              'if (pid < 0) { perror("fork"); exit(1); }',
              'if (pid == 0) {                    // child',
              '    execlp("ls", "ls", "-l", NULL); // replaces the child’s image',
              '    perror("exec failed"); _exit(1);',
              '} else {                           // parent',
              '    int status; waitpid(pid, &status, 0); // reap the child',
              '    printf("child exited with %d\\n", WEXITSTATUS(status));',
              '}',
            ],
          },
        ],
      },
    },
    {
      title: 'What are zombie and orphan processes, and how do you handle them?',
      level: 'MEDIUM', pro: false, asked: 49, companies: ['Nagarro', 'Infosys', 'Razorpay', 'Zoho', 'Lenovo', 'Twilio', 'Intel', 'IBM', 'Stripe', 'Freshworks', 'Fortinet', 'Jio'],
      answer: {
        summary: 'A zombie has exited but not been reaped; an orphan is still running after its parent exited.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Zombie', items: ['Child has exited, but its process-table entry remains because the parent has not called wait()', 'Uses no CPU or memory, only a table slot; shows as Z (defunct) in ps', 'Fix: parent calls wait/waitpid (or handles SIGCHLD)', 'Killing the zombie does nothing; fix or end the parent'] },
            right: { title: 'Orphan', items: ['Parent exited while the child is still running', 'init (PID 1) adopts it and reaps it when it ends', 'Generally harmless'] },
          },
        ],
      },
    },
    {
      title: 'What is a context switch, and why is it expensive?',
      level: 'MEDIUM', pro: true, asked: 47, companies: ['Walmart', 'Nvidia', 'Twitter (X)', 'Airtel', 'Apple', 'Ola', 'Snap', 'Intel', 'VMware', 'Samsung', 'HCL', 'Jio', 'Slack', 'Netflix'],
      answer: {
        summary: 'A context switch saves the running task’s state (registers, program counter, stack pointer) in its PCB and loads another’s, so the CPU can multitask.',
        blocks: [
          { type: 'points', title: 'Why it costs', items: ['The saving and loading work itself', 'Scheduler overhead', 'Indirect costs: cache and TLB invalidation, especially across different address spaces, make the next instructions slower'] },
          { type: 'tip', text: 'Thread switches within the same process are cheaper because the address space stays the same. Reduce switching by limiting runnable threads and system call churn.' },
        ],
      },
    },
    {
      title: 'What is the difference between a process and a thread?',
      level: 'EASY', pro: false, asked: 47, companies: ['HPE', 'Databricks', 'Texas Instruments', 'Twitter (X)', 'Swiggy', 'SAP', 'Amazon', 'Accenture', 'Apple', 'Cloudflare', 'Barclays', 'LinkedIn', 'Uber'],
      answer: {
        summary: 'A process owns an address space and resources; a thread is a unit of execution inside a process.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Process', items: ['Own address space, file descriptors and resources', 'Better isolation: a crash rarely kills another process', 'Costlier to create and switch', 'Use for isolation and security'] },
            right: { title: 'Thread', items: ['Shares code, heap, globals and open files; own stack, registers and program counter', 'Cheaper creation and switching', 'Easy shared-memory communication, but needs synchronisation to avoid races', 'Use for fine-grained concurrency in one app'] },
          },
        ],
      },
    },
    {
      title: 'What are user-level threads and kernel-level threads, and what are the multithreading models?',
      level: 'MEDIUM', pro: false, asked: 13, companies: ['Airtel', 'Microsoft', 'Adobe', 'HCL', 'Tech Mahindra', 'Dell', 'IBM', 'Atlassian', 'Amazon', 'NetApp', 'AMD', 'Capgemini', 'Ericsson'],
      answer: {
        summary: 'User-level threads are managed by a library; kernel-level threads are managed by the OS.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'User-level', items: ['Managed by a library, kernel unaware', 'Fast to create and switch', 'One blocking system call blocks the whole process', 'Cannot use several cores'] },
            right: { title: 'Kernel-level', items: ['Managed by the OS', 'Run in parallel on several cores', 'Block independently', 'Higher creation and switching cost'] },
          },
          {
            type: 'cards',
            title: 'Models',
            items: [
              { title: 'Many-to-one', text: 'Many user threads on one kernel thread.' },
              { title: 'One-to-one', text: 'Each user thread has a kernel thread (Linux, Windows).' },
              { title: 'Many-to-many', text: 'Multiplexed, as in some runtimes and green-thread systems such as Go’s goroutines.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What do threads share, and what are the benefits and risks of multithreading?',
      level: 'EASY', pro: false, asked: 55, companies: ['Dell', 'Capgemini', 'Palo Alto Networks', 'Qualcomm', 'VMware', 'Cloudflare', 'Airtel', 'GitHub', 'LTIMindtree', 'Freshworks', 'PwC', 'Visa', 'Red Hat'],
      answer: {
        summary: 'Threads share the process’s memory but each has its own stack and registers.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Shared', items: ['Code', 'Global and heap data', 'Open files', 'Signal handlers'] },
            right: { title: 'Private', items: ['Stack', 'Registers', 'Thread ID', 'Thread-local storage'] },
          },
          {
            type: 'compare',
            left: { title: 'Benefits', items: ['Responsiveness during blocking work', 'Resource sharing', 'Lower overhead than processes', 'Use of multiple cores'] },
            right: { title: 'Risks', items: ['Race conditions', 'Deadlocks', 'Harder debugging', 'False sharing and cache contention'] },
          },
          { type: 'tip', text: 'Protect shared data with locks, or use message passing.' },
        ],
      },
    },
    {
      title: 'What are the inter-process communication (IPC) mechanisms?',
      level: 'EASY', pro: false, asked: 49, companies: ['PhonePe', 'Salesforce', 'Akamai', 'Oracle', 'Dell', 'Capgemini', 'Google', 'Zoho', 'Nvidia', 'Airtel', 'Netflix', 'TCS', 'Fortinet', 'Meta'],
      answer: {
        summary: 'Pipes, FIFOs, message queues, shared memory, sockets and signals. Choose by need.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Pipes / FIFOs', text: 'Pipes: unidirectional byte streams between related processes. Named pipes (FIFOs): between unrelated processes through a file name.' },
              { title: 'Message queues', text: 'Structured messages through the kernel.' },
              { title: 'Shared memory', text: 'Fastest, since processes map the same memory, but needs synchronisation.' },
              { title: 'Sockets', text: 'Local or network communication.' },
              { title: 'Signals', text: 'Simple notifications.' },
            ],
          },
          { type: 'tip', text: 'Shared memory for high throughput, pipes for simple streaming, sockets for network or client-server, message queues for decoupled messaging.' },
        ],
      },
    },
    {
      title: 'What are signals, and how do SIGTERM and SIGKILL differ?',
      level: 'MEDIUM', pro: false, asked: 19, companies: ['ServiceNow', 'Slack', 'Cisco', 'Cognizant', 'Lenovo', 'Jio', 'Netflix', 'Arista', 'SAP', 'GitHub', 'GitLab', 'Google', 'Akamai', 'Airtel', 'Atlassian'],
      answer: {
        summary: 'A signal is a software notification delivered to a process. SIGTERM can be caught; SIGKILL cannot.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'SIGTERM', items: ['Politely asks the process to terminate', 'Can be caught, so it can clean up'] },
            right: { title: 'SIGKILL (signal 9)', items: ['Cannot be caught, blocked or ignored', 'Ends the process immediately without cleanup', 'Last resort (SIGSTOP likewise cannot be caught)'] },
          },
          { type: 'points', title: 'Other examples', items: ['SIGINT from Ctrl+C', 'SIGSEGV on invalid memory access', 'SIGCHLD when a child exits', 'Handlers should be short and use only async-signal-safe functions'] },
        ],
      },
    },
    {
      title: 'What is the difference between multiprogramming, multitasking, multiprocessing and multithreading?',
      level: 'EASY', pro: true, asked: 48, companies: ['KPMG', 'Adobe', 'Goldman Sachs', 'Cisco', 'Capgemini', 'Google', 'Broadcom', 'Walmart', 'Nvidia', 'Honeywell', 'LinkedIn', 'Persistent', 'Twitter (X)', 'Stripe'],
      answer: {
        summary: 'Four related ideas about keeping the CPU busy and doing several things at once.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Multiprogramming', text: 'Several programs in memory; the CPU switches to another when one waits for I/O. Improves utilisation.' },
              { title: 'Multitasking (time-sharing)', text: 'Rapid switching among tasks with time slices, so they appear to run at once.' },
              { title: 'Multiprocessing', text: 'More than one CPU or core running tasks truly in parallel.' },
              { title: 'Multithreading', text: 'Several threads inside one process.' },
            ],
          },
          { type: 'tip', text: 'Concurrency = making progress on several tasks (possibly interleaved). Parallelism = executing them at the same instant on different cores.' },
        ],
      },
    },
    {
      title: 'What is a daemon process, and what is PID 1?',
      level: 'EASY', pro: false, asked: 30, companies: ['Microsoft', 'Walmart', 'Datadog', 'Samsung', 'Cloudflare', 'PayPal', 'PhonePe', 'Jio', 'Tesla', 'Akamai', 'AMD', 'Uber', 'Deloitte', 'Wipro'],
      answer: {
        summary: 'A daemon is a background service process; PID 1 is the ancestor of all user-space processes.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Daemon', items: ['Background process, usually started at boot and detached from a terminal', 'Provides a service (web server, scheduler, logging)', 'Names often end in d: sshd, crond'] },
            right: { title: 'PID 1', items: ['First user-space process (init or systemd)', 'Starts services, adopts orphans, reaps zombies', 'In containers it must also handle signals and reap children, so lightweight init programs are sometimes added'] },
          },
        ],
      },
    },
    {
      title: 'What does the CPU scheduler do, and which metrics evaluate scheduling algorithms?',
      level: 'EASY', pro: false, asked: 14, companies: ['Salesforce', 'Wipro', 'Google', 'Fortinet', 'IBM', 'Meta', 'Airbnb', 'Paytm', 'Zoom', 'EY', 'Broadcom', 'LinkedIn', 'Netflix'],
      answer: {
        summary: 'The scheduler picks which ready process runs next; the dispatcher then performs the context switch and gives it the CPU.',
        blocks: [
          {
            type: 'cards',
            title: 'Metrics',
            items: [
              { title: 'CPU utilisation', text: 'Keep the CPU busy.' },
              { title: 'Throughput', text: 'Processes completed per unit time.' },
              { title: 'Turnaround time', text: 'Completion minus arrival.' },
              { title: 'Waiting time', text: 'Time in the ready queue = turnaround minus burst time.' },
              { title: 'Response time', text: 'Arrival to first run.' },
            ],
          },
          { type: 'tip', text: 'Interactive systems care most about response time; batch systems about throughput and turnaround.' },
        ],
      },
    },
    {
      title: 'What is the difference between preemptive and non-preemptive scheduling?',
      level: 'EASY', pro: false, asked: 59, companies: ['Walmart', 'Deloitte', 'Zoom', 'Infosys', 'Mphasis', 'LTIMindtree', 'Databricks', 'Zomato', 'Wipro', 'Paytm', 'Ericsson', 'Oracle', 'Myntra'],
      answer: {
        summary: 'Non-preemptive: a process keeps the CPU until it finishes or blocks. Preemptive: the OS can take the CPU away.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Non-preemptive', items: ['Simple, low overhead', 'A long job can delay everyone', 'FCFS, non-preemptive SJF'] },
            right: { title: 'Preemptive', items: ['Taken away on time-slice expiry or a higher-priority process', 'Better responsiveness and fairness', 'More context-switch overhead; needs careful handling of shared data', 'Round robin, SRTF, preemptive priority'] },
          },
          { type: 'tip', text: 'Modern general-purpose OSes are preemptive. Cooperative multitasking relies on processes yielding and can be stalled by one that never does.' },
        ],
      },
    },
    {
      title: 'Explain FCFS scheduling and the convoy effect.',
      level: 'EASY', pro: false, asked: 44, companies: ['Accenture', 'Amazon', 'AMD', 'HPE', 'Mphasis', 'Honeywell', 'Cloudflare', 'Juniper', 'Huawei', 'Arista', 'Barclays', 'Twilio'],
      answer: {
        summary: 'First-Come, First-Served runs processes in arrival order, non-preemptively. Simple, but average waiting time can be long.',
        blocks: [
          { type: 'tip', text: 'Convoy effect: short processes get stuck behind one long CPU-bound process, which lowers I/O device utilisation and hurts response time.' },
        ],
      },
    },
    {
      title: 'Explain SJF and SRTF. What are their problems?',
      level: 'MEDIUM', pro: false, asked: 35, companies: ['Paytm', 'MongoDB', 'Ola', 'Meesho', 'Slack', 'Airbnb', 'Zoom', 'PhonePe', 'Mphasis', 'Barclays', 'Uber', 'Amazon'],
      answer: {
        summary: 'SJF picks the process with the smallest next CPU burst. SRTF is its preemptive version.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'SJF', items: ['Smallest next CPU burst first', 'Non-preemptive', 'Provably optimal for average waiting time'] },
            right: { title: 'SRTF', items: ['Preemptive SJF', 'A newly arrived process with shorter remaining time takes the CPU'] },
          },
          { type: 'points', title: 'Problems', items: ['Next burst length is unknown and must be predicted (e.g. exponential averaging of past bursts)', 'Long processes can starve'] },
        ],
      },
    },
    {
      title: 'Explain round robin scheduling and how the time quantum affects it.',
      level: 'MEDIUM', pro: true, asked: 18, companies: ['Adobe', 'Red Hat', 'Capgemini', 'Amazon', 'Meta', 'Oracle', 'Cloudflare', 'VMware', 'Juniper', 'Salesforce', 'F5', 'Paytm', 'PhonePe', 'Qualcomm', 'Jio'],
      answer: {
        summary: 'Each process runs for at most one time quantum, then goes to the back of the ready queue. Good response time and fairness; the basis of time-sharing.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Quantum too large', items: ['Behaves like FCFS'] },
            right: { title: 'Quantum too small', items: ['Excessive context switching', 'Wastes CPU time'] },
          },
          { type: 'tip', text: 'Rule of thumb: longer than most CPU bursts (around 80%) but short enough to be responsive (often 10 to 100 ms).' },
        ],
      },
    },
    {
      title: 'Explain priority scheduling, starvation and aging.',
      level: 'EASY', pro: false, asked: 19, companies: ['Broadcom', 'Bosch', 'NetApp', 'Cisco', 'Oracle', 'Tech Mahindra', 'Huawei', 'Nokia', 'Samsung', 'Airtel', 'Meta', 'Airbnb', 'SAP', 'Myntra'],
      answer: {
        summary: 'The highest-priority ready process runs. Low-priority processes can starve; aging fixes that.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Priorities can be internal (resource needs) or external (importance)', 'Can be preemptive or not', 'Starvation: low-priority processes wait indefinitely if higher-priority ones keep arriving', 'Aging gradually raises the priority of waiting processes so they eventually run'] },
        ],
      },
    },
    {
      title: 'What are multilevel queue and multilevel feedback queue scheduling?',
      level: 'HARD', pro: true, asked: 30, companies: ['Slack', 'Amazon', 'Microsoft', 'Apple', 'Cognizant', 'Jio', 'Juniper', 'Broadcom', 'NetApp', 'Tech Mahindra', 'Adobe', 'Oracle', 'Accenture', 'Capgemini', 'Infosys'],
      answer: {
        summary: 'Both split the ready queue into levels. MLFQ lets processes move between levels based on behaviour.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Multilevel queue', items: ['Separate queues (system, interactive, batch)', 'Each has its own algorithm', 'CPU time divided among queues', 'A process stays in its queue'] },
            right: { title: 'Multilevel feedback queue', items: ['Processes move between queues by behaviour', 'New jobs start high with a short quantum', 'Those using the whole quantum drop lower; I/O-bound and interactive stay high', 'Aging moves long-waiting jobs up'] },
          },
          { type: 'tip', text: 'MLFQ approximates SJF without knowing burst times and is the basis of many real schedulers.' },
        ],
      },
    },
    {
      title: 'Compute the average waiting time for P1 (arrival 0, burst 5), P2 (arrival 1, burst 3) and P3 (arrival 2, burst 1) under FCFS, SJF, SRTF and round robin.',
      level: 'MEDIUM', pro: true, asked: 35, companies: ['Microsoft', 'Capgemini', 'ServiceNow', 'Persistent', 'Cisco', 'JPMorgan', 'Qualcomm', 'Zoom', 'Snowflake', 'Meta', 'Uber', 'Myntra', 'Nagarro', 'Amazon'],
      answer: {
        summary: 'SRTF gives the best average waiting time here (about 1.67). Waiting time = completion time − arrival time − burst time.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'FCFS', text: 'P1 0–5, P2 5–8, P3 8–9. Waiting 0, 4, 6 → average 10/3 ≈ 3.33. Average turnaround (5+7+7)/3 ≈ 6.33.' },
              { title: 'Non-preemptive SJF', text: 'P1 0–5, P3 5–6, P2 6–9. Waiting P1 0, P3 3, P2 5 → average 8/3 ≈ 2.67.' },
              { title: 'SRTF', text: 'P1 0–1, P2 1–2, P3 2–3, P2 3–5, P1 5–9. Waiting P1 4, P2 1, P3 0 → average 5/3 ≈ 1.67 (best).' },
              { title: 'Round robin (quantum 2)', text: 'New arrivals queue before the preempted process. Completion P1 9, P2 8, P3 5 → waiting 4, 4, 2 → average 10/3 ≈ 3.33.' },
            ],
          },
          { type: 'tip', text: 'Always state your tie-breaking assumptions.' },
        ],
      },
    },
    {
      title: 'How does Linux schedule processes?',
      level: 'HARD', pro: false, asked: 41, companies: ['Atlassian', 'Microsoft', 'Cisco', 'Dell', 'Flipkart', 'Amazon', 'Nokia', 'Netflix', 'Tech Mahindra', 'Huawei', 'TCS', 'Apple'],
      answer: {
        summary: 'A preemptive, priority-aware fair scheduler for normal tasks, with separate real-time policies.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['CFS tracked each task’s virtual runtime and always ran the task with the least (kept in a red-black tree), weighted by nice values', 'Kernels 6.6 and later use EEVDF, a related fair scheduler that also considers latency', 'Real-time policies (SCHED_FIFO, SCHED_RR) take priority over normal tasks', 'Each core has its own run queue with load balancing across cores', 'Nice values range from -20 (highest priority) to 19 (lowest)'] },
        ],
      },
    },
    {
      title: 'What is a race condition, and what is the critical section problem?',
      level: 'MEDIUM', pro: false, asked: 54, companies: ['Visa', 'Bosch', 'Amazon', 'MediaTek', 'JPMorgan', 'Juniper', 'Dell', 'Morgan Stanley', 'Snowflake', 'Twitter (X)', 'Siemens', 'Lenovo', 'Swiggy'],
      answer: {
        summary: 'A race condition is when the outcome depends on the unpredictable timing of concurrent accesses to shared data.',
        blocks: [
          { type: 'tip', text: 'Example: two threads doing counter = counter + 1 is a read-modify-write sequence that can lose updates.' },
          {
            type: 'cards',
            title: 'A correct critical-section solution needs',
            items: [
              { title: 'Mutual exclusion', text: 'Only one process in the section at a time.' },
              { title: 'Progress', text: 'A process outside the section cannot block others from entering.' },
              { title: 'Bounded waiting', text: 'No process waits forever.' },
            ],
          },
          { type: 'points', title: 'Solutions', items: ['Locks (mutexes)', 'Semaphores', 'Monitors', 'Atomic hardware instructions (test-and-set, compare-and-swap)', 'Peterson’s algorithm for two processes'] },
        ],
      },
    },
    {
      title: 'Show a race condition and fix it with a lock.',
      level: 'MEDIUM', pro: false, asked: 37, companies: ['Apple', 'Mphasis', 'Dell', 'Infosys', 'Morgan Stanley', 'Adobe', 'Ericsson', 'Nokia', 'Jio', 'KPMG', 'Walmart', 'ServiceNow', 'HCL', 'Broadcom'],
      answer: {
        summary: 'Python’s GIL does not make counter += 1 atomic, because it compiles to separate load, add and store steps, so threads can still lose updates.',
        blocks: [
          {
            type: 'points',
            title: 'Example (Python)',
            items: [
              'import threading',
              'counter = 0',
              'lock = threading.Lock()',
              'def unsafe(n):',
              '    global counter',
              '    for _ in range(n): counter += 1   # read-modify-write: updates can be lost',
              'def safe(n):',
              '    global counter',
              '    for _ in range(n):',
              '        with lock:                    # only one thread in the critical section',
              '            counter += 1',
              'threads = [threading.Thread(target=safe, args=(100_000,)) for _ in range(4)]',
              '[t.start() for t in threads]; [t.join() for t in threads]',
              'print(counter)  # 400000 with the lock',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between a mutex and a semaphore?',
      level: 'EASY', pro: true, asked: 59, companies: ['Persistent', 'Ericsson', 'Datadog', 'F5', 'PayPal', 'Uber', 'GitLab', 'Razorpay', 'Freshworks', 'Fortinet', 'Nagarro', 'Capgemini', 'ServiceNow', 'Texas Instruments', 'Slack'],
      answer: {
        summary: 'A mutex is a lock with ownership; a semaphore is a counter-based signalling mechanism.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Mutex', items: ['Locking mechanism with ownership: only the locker can unlock', 'Protects a critical section (value 0 or 1)', 'Use for mutual exclusion'] },
            right: { title: 'Semaphore', items: ['Signalling mechanism with a counter, via wait (P) and signal (V)', 'Counting: up to N concurrent users; binary: like a lock but without ownership', 'Use for resource counting and signalling (e.g. producer-consumer)'] },
          },
        ],
      },
    },
    {
      title: 'What are monitors and condition variables?',
      level: 'MEDIUM', pro: false, asked: 19, companies: ['Snowflake', 'Tech Mahindra', 'Palo Alto Networks', 'MongoDB', 'Paytm', 'Snap', 'IBM', 'Oracle', 'Infosys', 'LinkedIn', 'NetApp', 'TCS', 'Wipro', 'Apple'],
      answer: {
        summary: 'A monitor bundles shared data with the procedures that access it, guaranteeing only one thread is active inside at a time.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Example: Java synchronized methods', 'Condition variables (wait, signal, broadcast) let a thread sleep inside a monitor or mutex until a condition becomes true'] },
          { type: 'tip', text: 'Always wait in a loop that rechecks the condition, because of spurious wakeups and because another thread may have changed the state first.' },
        ],
      },
    },
    {
      title: 'When would you use a spinlock instead of a mutex?',
      level: 'MEDIUM', pro: false, asked: 50, companies: ['Deloitte', 'Cognizant', 'Adobe', 'Netflix', 'Capgemini', 'Apple', 'Jio', 'Airtel', 'Flipkart', 'Atlassian', 'Cloudflare', 'Dell', 'PayPal'],
      answer: {
        summary: 'Use a spinlock for very short critical sections on multicore systems, or where sleeping is not allowed.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Spinlock', items: ['Busy-waits in a loop, wasting CPU but avoiding a context switch', 'Good for very short critical sections on multicore', 'Used in kernels where sleeping is not allowed (interrupt handlers)'] },
            right: { title: 'Mutex', items: ['Puts the waiting thread to sleep', 'Better for longer critical sections or when the holder may block'] },
          },
          { type: 'tip', text: 'On a single core, spinning is useless: the holder cannot run while you spin.' },
        ],
      },
    },
    {
      title: 'Solve the producer-consumer (bounded buffer) problem with semaphores.',
      level: 'HARD', pro: false, asked: 18, companies: ['Google', 'Apple', 'Adobe', 'SAP', 'Databricks', 'Barclays', 'KPMG', 'Airbnb', 'Spotify', 'HPE', 'Datadog', 'AMD', 'Honeywell'],
      answer: {
        summary: 'Use three semaphores: empty (free slots, starts at N), full (filled slots, starts at 0) and mutex (protects the buffer, starts at 1).',
        blocks: [
          { type: 'tip', text: 'The order of waits matters. Taking the mutex before empty or full can deadlock: a producer could hold the mutex while waiting for space that only a consumer, blocked on the mutex, can free.' },
          {
            type: 'points',
            title: 'Pseudocode',
            items: [
              'semaphore mutex = 1, empty = N, full = 0;',
              'producer: item = produce(); wait(empty); wait(mutex); insert(item); signal(mutex); signal(full);',
              'consumer: wait(full); wait(mutex); item = remove(); signal(mutex); signal(empty); consume(item);',
            ],
          },
        ],
      },
    },
    {
      title: 'Solve the readers-writers problem.',
      level: 'HARD', pro: false, asked: 53, companies: ['Persistent', 'PayPal', 'F5', 'Deloitte', 'Paytm', 'Nokia', 'Arista', 'PhonePe', 'Lenovo', 'GitHub', 'TCS', 'Ericsson', 'MongoDB', 'Datadog'],
      answer: {
        summary: 'Many readers may read at once, but a writer needs exclusive access. The first reader locks out writers; the last reader lets them back in.',
        blocks: [
          {
            type: 'points',
            title: 'Pseudocode',
            items: [
              'semaphore rw_mutex = 1, mutex = 1; int read_count = 0;',
              'writer: wait(rw_mutex); write(); signal(rw_mutex);',
              'reader: wait(mutex); if (++read_count == 1) wait(rw_mutex); signal(mutex);',
              '        read();',
              '        wait(mutex); if (--read_count == 0) signal(rw_mutex); signal(mutex);',
            ],
          },
          { type: 'tip', text: 'This version favours readers, so writers can starve. A writer-preference or fair (queue-based) version prevents that at some cost in concurrency.' },
        ],
      },
    },
    {
      title: 'What is the dining philosophers problem, and how do you avoid deadlock in it?',
      level: 'MEDIUM', pro: false, asked: 46, companies: ['Dell', 'Walmart', 'Intel', 'Juniper', 'Jio', 'Mphasis', 'Cloudflare', 'Datadog', 'SAP', 'Ola', 'Morgan Stanley', 'Paytm', 'Palo Alto Networks'],
      answer: {
        summary: 'Five philosophers, one fork between each pair, two forks needed to eat. If everyone grabs their left fork at once, they deadlock.',
        blocks: [
          { type: 'points', title: 'Solutions', items: ['Allow at most four philosophers to sit at once', 'Impose a resource ordering (pick up the lower-numbered fork first)', 'Make one philosopher pick up forks in the opposite order (asymmetric)', 'Pick up both forks atomically inside a monitor'] },
          { type: 'tip', text: 'It illustrates deadlock, starvation and the need for resource ordering.' },
        ],
      },
    },
    {
      title: 'What is priority inversion, and how is it solved?',
      level: 'HARD', pro: false, asked: 53, companies: ['Freshworks', 'Samsung', 'MongoDB', 'Akamai', 'Salesforce', 'Amazon', 'Oracle', 'PayPal', 'Razorpay', 'Jio', 'Tech Mahindra', 'Zoho', 'Datadog'],
      answer: {
        summary: 'A high-priority task waits for a lock held by a low-priority task, while a medium-priority task preempts the low one, so the high-priority task is effectively delayed by the medium one. This famously affected the Mars Pathfinder.',
        blocks: [
          { type: 'points', title: 'Solutions', items: ['Priority inheritance: the lock holder temporarily inherits the waiter’s priority', 'Priority ceiling protocols', 'Avoid locks shared between very different priorities'] },
        ],
      },
    },
    {
      title: 'What is a deadlock, and what are the four necessary conditions?',
      level: 'EASY', pro: false, asked: 59, companies: ['Stripe', 'Juniper', 'Arista', 'Salesforce', 'Tech Mahindra', 'Airtel', 'Cloudflare', 'Broadcom', 'Visa', 'Huawei', 'SAP', 'Zoho'],
      answer: {
        summary: 'A deadlock is a state where a set of processes is permanently blocked, each waiting for a resource held by another in the set.',
        blocks: [
          {
            type: 'cards',
            title: 'Coffman’s four conditions (all must hold)',
            items: [
              { title: 'Mutual exclusion', text: 'A resource is held exclusively.' },
              { title: 'Hold and wait', text: 'A process holds resources while waiting for more.' },
              { title: 'No preemption', text: 'Resources cannot be forcibly taken away.' },
              { title: 'Circular wait', text: 'A cycle of processes each waiting for the next one’s resource.' },
            ],
          },
          { type: 'tip', text: 'Breaking any one condition prevents deadlock.' },
        ],
      },
    },
    {
      title: 'How do you prevent deadlocks? Show a lock-ordering fix.',
      level: 'MEDIUM', pro: true, asked: 11, companies: ['Meesho', 'Accenture', 'Capgemini', 'AMD', 'Qualcomm', 'HCL', 'Zoho', 'Snowflake', 'Broadcom', 'Cognizant', 'IBM', 'Red Hat'],
      answer: {
        summary: 'Break one condition. A global lock ordering (no circular wait) is the most practical.',
        blocks: [
          { type: 'points', title: 'Options', items: ['Avoid mutual exclusion where possible (read-only or sharable resources)', 'Request all resources at once (no hold and wait, at the cost of utilisation)', 'Allow preemption (release and retry)', 'Impose a global ordering on resources (no circular wait)', 'Also: lock timeouts or try-lock with backoff, and hold locks as briefly as possible'] },
          {
            type: 'points',
            title: 'Example (Python): always acquire locks in one global order',
            items: [
              'def transfer(src, dst, amount):',
              '    first, second = sorted((src, dst), key=lambda acct: acct.id)',
              '    with first.lock:',
              '        with second.lock:',
              '            src.balance -= amount',
              '            dst.balance += amount',
            ],
          },
        ],
      },
    },
    {
      title: 'What is deadlock avoidance, and how does the Banker’s algorithm work?',
      level: 'HARD', pro: false, asked: 7, companies: ['IBM', 'Walmart', 'Dropbox', 'Razorpay', 'Capgemini', 'Microsoft', 'Honeywell', 'Twitter (X)', 'Amazon', 'Google', 'Siemens', 'HPE', 'PhonePe', 'Broadcom', 'Ericsson'],
      answer: {
        summary: 'Avoidance grants a request only if the system stays in a safe state, meaning some order exists in which all processes can run to completion.',
        blocks: [
          { type: 'points', title: 'Data kept', items: ['Available: free resources', 'Max: the most each process may need', 'Allocation: current holdings', 'Need = Max − Allocation'] },
          {
            type: 'steps',
            title: 'Safety check',
            items: [
              { title: 'Start', text: 'Work = Available' },
              { title: 'Find', text: 'An unfinished process whose Need ≤ Work' },
              { title: 'Pretend it finishes', text: 'Add its Allocation to Work; repeat' },
              { title: 'Verdict', text: 'If all processes can finish, the state is safe' },
            ],
          },
          { type: 'tip', text: 'For a request: check it is within Need and Available, tentatively grant it, run the safety check, roll back if unsafe. It needs maximum needs in advance, so it is rarely used in general-purpose systems.' },
        ],
      },
    },
    {
      title: 'How are deadlocks detected and recovered from?',
      level: 'MEDIUM', pro: true, asked: 55, companies: ['PayPal', 'HPE', 'Spotify', 'Slack', 'Walmart', 'Shopify', 'Flipkart', 'Cisco', 'Honeywell', 'Huawei', 'Freshworks', 'Swiggy', 'Atlassian', 'JPMorgan', 'LTIMindtree'],
      answer: {
        summary: 'Detect cycles in a resource allocation or wait-for graph, then terminate or preempt to recover.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Detection', items: ['Build a resource allocation graph or wait-for graph and look for cycles', 'Single-instance resources: a cycle means deadlock', 'Multiple instances: use a detection algorithm similar to Banker’s'] },
            right: { title: 'Recovery', items: ['Terminate one or all deadlocked processes', 'Or preempt resources and roll back a process to a checkpoint', 'Choose victims by priority, progress and cost', 'Avoid always picking the same victim (starvation)'] },
          },
          { type: 'tip', text: 'Many general-purpose systems ignore the problem (the ostrich approach). Databases detect deadlocks and abort one transaction.' },
        ],
      },
    },
    {
      title: 'What is the difference between deadlock, livelock and starvation?',
      level: 'MEDIUM', pro: false, asked: 45, companies: ['Airbnb', 'IBM', 'Walmart', 'Akamai', 'LinkedIn', 'Honeywell', 'Deloitte', 'Siemens', 'Fortinet', 'Wipro', 'Infosys', 'Shopify', 'Datadog', 'GitHub'],
      answer: {
        summary: 'Deadlock: stuck forever. Livelock: busy but making no progress. Starvation: one process is perpetually passed over.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Deadlock', text: 'Processes are blocked forever waiting for each other.' },
              { title: 'Livelock', text: 'Processes keep changing state in response to each other (e.g. repeatedly backing off and retrying) but make no progress, like two people stepping aside in a corridor.' },
              { title: 'Starvation', text: 'A process waits indefinitely because others are always favoured, while the system as a whole keeps working. Aging and fair queues fix it.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What happens if a thread locks a non-recursive mutex twice?',
      level: 'MEDIUM', pro: true, asked: 53, companies: ['Zoho', 'Akamai', 'Airtel', 'LTIMindtree', 'Huawei', 'TCS', 'VMware', 'Accenture', 'Atlassian', 'HPE', 'Zomato', 'Fortinet', 'Samsung', 'HCL', 'Broadcom'],
      answer: {
        summary: 'It deadlocks itself: the second lock call blocks waiting for a mutex that only the same blocked thread could release.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['A recursive (reentrant) mutex tracks the owner and a count, allowing the same thread to lock repeatedly and requiring the same number of unlocks', 'Prefer restructuring code so locks are not needed recursively, because reentrant locks can hide design problems'] },
        ],
      },
    },
    {
      title: 'What is the difference between logical (virtual) and physical addresses?',
      level: 'EASY', pro: false, asked: 6, companies: ['Razorpay', 'Cloudflare', 'Nokia', 'Capgemini', 'Deloitte', 'Flipkart', 'Samsung', 'AMD', 'IBM', 'TCS', 'PwC', 'Myntra', 'Stripe'],
      answer: {
        summary: 'A logical address is what a program generates and sees; a physical address is the actual location in RAM.',
        blocks: [
          { type: 'tip', text: 'The MMU translates logical to physical addresses at run time, using page tables (or base and limit registers in simple schemes). That gives each process a private address space, lets the OS place data anywhere in RAM, and protects processes from each other.' },
        ],
      },
    },
    {
      title: 'How does contiguous memory allocation work, and what are first fit, best fit and worst fit?',
      level: 'MEDIUM', pro: false, asked: 54, companies: ['Meesho', 'Fortinet', 'AMD', 'Atlassian', 'Cloudflare', 'LTIMindtree', 'Broadcom', 'Uber', 'Datadog', 'Oracle', 'Amazon', 'Samsung'],
      answer: {
        summary: 'Each process gets one contiguous block from a list of free holes.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'First fit', text: 'First hole that is large enough. Fast, usually good.' },
              { title: 'Best fit', text: 'Smallest sufficient hole. Leaves small unusable fragments.' },
              { title: 'Worst fit', text: 'Largest hole. Leaves a large remainder but performs poorly in practice.' },
            ],
          },
          { type: 'tip', text: 'It suffers from external fragmentation. Compaction (moving processes to merge free space) can fix it but is expensive.' },
        ],
      },
    },
    {
      title: 'What are internal and external fragmentation, and how are they solved?',
      level: 'EASY', pro: false, asked: 36, companies: ['Paytm', 'SAP', 'Nagarro', 'LinkedIn', 'Juniper', 'MediaTek', 'Arista', 'Lenovo', 'Nokia', 'Qualcomm', 'KPMG', 'Databricks', 'Twilio', 'Cloudflare', 'Freshworks'],
      answer: {
        summary: 'Internal: wasted space inside an allocated block. External: enough free memory in total, but split into small holes.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Internal', items: ['E.g. a 4 KB page allocated for 3 KB of data wastes 1 KB', 'Fixed-size partitions; the last page of a process'] },
            right: { title: 'External', items: ['Free memory is split into small non-contiguous holes', 'Variable-size partitions and segmentation'] },
          },
          { type: 'tip', text: 'Paging removes external fragmentation but causes some internal fragmentation; segmentation has the opposite trade-off. Compaction, paging and good allocators reduce the problem.' },
        ],
      },
    },
    {
      title: 'How does paging work?',
      level: 'EASY', pro: true, asked: 48, companies: ['Databricks', 'Uber', 'Paytm', 'Jio', 'NetApp', 'Fortinet', 'Arista', 'Cognizant', 'Cloudflare', 'Ericsson', 'IBM', 'Airtel'],
      answer: {
        summary: 'Physical memory is split into fixed-size frames and the logical address space into same-size pages (commonly 4 KB). The page table maps page numbers to frame numbers.',
        blocks: [
          {
            type: 'steps',
            title: 'Address translation',
            items: [
              { title: 'Split', text: 'Logical address = page number + offset' },
              { title: 'Look up', text: 'Use the page number to index the page table and get a frame number' },
              { title: 'Combine', text: 'Physical address = frame number followed by the same offset' },
            ],
          },
          {
            type: 'compare',
            left: { title: 'Benefits', items: ['No external fragmentation', 'Easy sharing and protection (permission bits per page)', 'Basis of virtual memory'] },
            right: { title: 'Costs', items: ['Page table memory', 'An extra memory access per translation (reduced by the TLB)'] },
          },
        ],
      },
    },
    {
      title: 'For a 32-bit address space with 4 KB pages, how many bits are the page number and offset, and how large is the page table?',
      level: 'MEDIUM', pro: false, asked: 60, companies: ['Nokia', 'NetApp', 'Visa', 'Shopify', 'Mphasis', 'TCS', 'Slack', 'Red Hat', 'Salesforce', 'Akamai', 'Siemens', 'Arista', 'Juniper', 'Meta'],
      answer: {
        summary: '12-bit offset, 20-bit page number, and a 4 MB flat page table per process.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Offset', text: '4 KB = 2^12 bytes, so the offset is 12 bits' },
              { title: 'Page number', text: '32 − 12 = 20 bits, giving 2^20 (about 1 million) pages' },
              { title: 'Table size', text: 'With 4-byte entries, 2^20 × 4 bytes = 4 MB per process' },
            ],
          },
          { type: 'tip', text: 'That is wasteful when most of the address space is unused. Fix: a multilevel page table, where only the used parts exist.' },
        ],
      },
    },
    {
      title: 'What are multilevel, hashed and inverted page tables?',
      level: 'HARD', pro: false, asked: 39, companies: ['Amazon', 'F5', 'Bosch', 'Razorpay', 'Zoho', 'GitLab', 'Flipkart', 'Mphasis', 'Wipro', 'Nvidia', 'Visa', 'Apple', 'Adobe', 'Stripe'],
      answer: {
        summary: 'Three ways to shrink or speed up page tables for large address spaces.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Multilevel (hierarchical)', text: 'The page table is itself paged. 32-bit with 4 KB pages: 10 bits outer, 10 bits inner, 12 bits offset; each table has 1,024 entries × 4 bytes = 4 KB (exactly one page), and unused regions need no inner tables. x86-64 uses four levels (five with the extension) for 48-bit addresses.' },
              { title: 'Hashed', text: 'The page number is hashed to find entries. Useful for sparse large address spaces.' },
              { title: 'Inverted', text: 'One entry per physical frame, not per virtual page. Saves space but lookups are slower (usually via a hash) and sharing pages is harder.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the TLB, and how do you compute effective access time?',
      level: 'HARD', pro: false, asked: 33, companies: ['Datadog', 'Databricks', 'Nokia', 'Nvidia', 'Salesforce', 'Capgemini', 'Bosch', 'Swiggy', 'Samsung', 'NetApp', 'KPMG', 'F5', 'Barclays', 'Google'],
      answer: {
        summary: 'The TLB is a small, fast hardware cache of recent page-to-frame translations. On a hit translation is almost free; on a miss the CPU walks the page table in memory.',
        blocks: [
          { type: 'tip', text: 'Context switches between processes may flush the TLB unless entries are tagged with address-space IDs.' },
          { type: 'points', title: 'Formula', items: ['EAT = hit ratio × (TLB time + memory time) + miss ratio × (TLB time + page-table access + memory time)'] },
          {
            type: 'points',
            title: 'Example: single-level page table, TLB 20 ns, memory 100 ns',
            items: ['80% hit ratio: EAT = 0.8 × 120 + 0.2 × 220 = 140 ns', '98% hit ratio: EAT = 0.98 × 120 + 0.02 × 220 = 122 ns'],
          },
        ],
      },
    },
    {
      title: 'What is the difference between paging and segmentation?',
      level: 'EASY', pro: true, asked: 18, companies: ['Qualcomm', 'Snap', 'Paytm', 'Palo Alto Networks', 'Dropbox', 'Honeywell', 'Intel', 'Deloitte', 'EY', 'MongoDB', 'Cisco', 'Stripe', 'Broadcom'],
      answer: {
        summary: 'Paging uses fixed-size pages and is invisible to the programmer; segmentation uses variable-size logical units.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Paging', items: ['Fixed-size pages', 'Invisible to the programmer', 'Avoids external fragmentation', 'Address = page number + offset'] },
            right: { title: 'Segmentation', items: ['Variable-size units (code, data, stack, modules)', 'Matches how programmers think; protection and sharing by unit', 'Causes external fragmentation', 'Address = segment number + offset (checked against a limit)'] },
          },
          { type: 'tip', text: 'Many systems combine them (segmented paging); modern 64-bit Linux mostly relies on paging.' },
        ],
      },
    },
    {
      title: 'What is virtual memory, and what are its benefits?',
      level: 'EASY', pro: true, asked: 24, companies: ['Oracle', 'MongoDB', 'Swiggy', 'Palo Alto Networks', 'Cloudflare', 'Google', 'HCL', 'EY', 'Airtel', 'Apple', 'Adobe', 'Tesla', 'Freshworks', 'PwC', 'Qualcomm'],
      answer: {
        summary: 'Virtual memory lets a process use an address space larger than physical RAM by keeping only needed pages in memory and the rest on disk (swap or the backing file), transparently.',
        blocks: [
          { type: 'points', title: 'Benefits', items: ['Programs larger than RAM can run', 'More processes fit in memory at once', 'Each process is isolated with its own address space', 'Memory can be shared', 'Faster loading, since only needed pages are read'] },
          { type: 'tip', text: 'Cost: page faults are slow, so performance depends on locality of reference.' },
        ],
      },
    },
    {
      title: 'What is demand paging, and what happens on a page fault?',
      level: 'MEDIUM', pro: true, asked: 5, companies: ['LinkedIn', 'MediaTek', 'Meesho', 'Cognizant', 'Barclays', 'Freshworks', 'Persistent', 'Broadcom', 'Stripe', 'Amazon', 'F5', 'Arista', 'Razorpay'],
      answer: {
        summary: 'Demand paging loads a page into memory only when it is first accessed.',
        blocks: [
          {
            type: 'steps',
            title: 'Page fault sequence',
            items: [
              { title: 'Fault', text: 'The CPU raises a fault when the page table marks the page invalid' },
              { title: 'Check', text: 'The OS checks the address is legal; if not, it sends a segmentation fault' },
              { title: 'Frame', text: 'Find a free frame, or evict a victim page (written back if dirty)' },
              { title: 'Load', text: 'Read the page from disk' },
              { title: 'Update', text: 'Update the page table and TLB' },
              { title: 'Restart', text: 'Restart the faulting instruction' },
            ],
          },
          { type: 'tip', text: 'A minor fault finds the page already in memory and just maps it (shared library, first-touch zero page). A major fault needs disk I/O.' },
        ],
      },
    },
    {
      title: 'How do page faults affect effective access time?',
      level: 'MEDIUM', pro: true, asked: 18, companies: ['Snowflake', 'Shopify', 'Bosch', 'Cognizant', 'ServiceNow', 'Stripe', 'LTIMindtree', 'PwC', 'LinkedIn', 'Juniper', 'Razorpay', 'Zoho', 'Barclays', 'Dell'],
      answer: {
        summary: 'EAT = (1 − p) × memory access time + p × page fault service time, where p is the page fault rate.',
        blocks: [
          {
            type: 'points',
            title: 'Example',
            items: [
              'Memory access 200 ns, fault service 8 ms (8,000,000 ns), p = 1 in 1,000',
              'EAT = 0.999 × 200 + 0.001 × 8,000,000 ≈ 8,200 ns, about a 41× slowdown',
              'To keep slowdown under 10%, p must be below about 1 in 400,000',
            ],
          },
          { type: 'tip', text: 'This is why keeping the fault rate extremely low matters.' },
        ],
      },
    },
    {
      title: 'Explain the page replacement algorithms FIFO, Optimal, LRU and Clock, with the classic example.',
      level: 'HARD', pro: false, asked: 37, companies: ['ServiceNow', 'Morgan Stanley', 'Meesho', 'Flipkart', 'LinkedIn', 'LTIMindtree', 'Cisco', 'SAP', 'Snap', 'Jio', 'PayPal', 'Broadcom', 'Zoom', 'Twilio', 'Persistent'],
      answer: {
        summary: 'Four ways to pick which page to evict when memory is full.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'FIFO', text: 'Evicts the oldest page. Simple, can evict a heavily used page, suffers Belady’s anomaly.' },
              { title: 'Optimal (Belady’s)', text: 'Evicts the page not used for the longest time. Lowest possible faults but needs the future, so it is a benchmark.' },
              { title: 'LRU', text: 'Evicts the least recently used page. Good approximation of Optimal based on locality; exact LRU needs hardware support, counters or a stack.' },
              { title: 'Clock (second chance)', text: 'Approximates LRU with a reference bit and a circular pointer.' },
            ],
          },
          {
            type: 'points',
            title: 'Classic example',
            items: ['Reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1 with 3 frames', 'FIFO = 15 faults, LRU = 12, Optimal = 9'],
          },
          { type: 'tip', text: 'Dirty pages must be written back on eviction, so policies often prefer clean pages.' },
        ],
      },
    },
    {
      title: 'What is Belady’s anomaly?',
      level: 'HARD', pro: false, asked: 33, companies: ['F5', 'Cloudflare', 'Oracle', 'Atlassian', 'Arista', 'Meta', 'Amazon', 'Qualcomm', 'Zoom', 'SAP', 'Honeywell', 'Slack', 'Deloitte', 'Mphasis'],
      answer: {
        summary: 'With some algorithms (notably FIFO), giving a process more frames can increase the number of page faults.',
        blocks: [
          { type: 'points', title: 'Example', items: ['Reference string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 under FIFO', '3 frames → 9 faults; 4 frames → 10 faults'] },
          { type: 'tip', text: 'Stack algorithms such as LRU and Optimal never show it, because the set of pages held with n frames is always a subset of those held with n + 1 frames.' },
        ],
      },
    },
    {
      title: 'How would you implement an LRU cache or LRU page replacement?',
      level: 'MEDIUM', pro: true, asked: 6, companies: ['Ericsson', 'SAP', 'Walmart', 'Razorpay', 'Juniper', 'Palo Alto Networks', 'Red Hat', 'VMware', 'PayPal', 'IBM', 'Myntra', 'Qualcomm'],
      answer: {
        summary: 'A hash map plus a doubly linked list (or an ordered dictionary) gives O(1) get and put. Hardware uses approximations such as the clock algorithm, because exact tracking on every memory access is too costly.',
        blocks: [
          {
            type: 'points',
            title: 'Example (Python)',
            items: [
              'from collections import OrderedDict',
              'class LRUCache:',
              '    def __init__(self, capacity):',
              '        self.cap = capacity',
              '        self.data = OrderedDict()',
              '    def get(self, key):',
              '        if key not in self.data: return -1',
              '        self.data.move_to_end(key)          # mark as most recently used',
              '        return self.data[key]',
              '    def put(self, key, value):',
              '        self.data[key] = value',
              '        self.data.move_to_end(key)',
              '        if len(self.data) > self.cap:',
              '            self.data.popitem(last=False)   # evict least recently used',
            ],
          },
        ],
      },
    },
    {
      title: 'What is thrashing, what causes it, and how do you fix it?',
      level: 'MEDIUM', pro: true, asked: 11, companies: ['Cisco', 'Google', 'Dell', 'Broadcom', 'Cognizant', 'Accenture', 'HCL', 'Lenovo', 'Slack', 'Twitter (X)', 'Persistent', 'Palo Alto Networks'],
      answer: {
        summary: 'Thrashing is when the system spends more time paging than executing, because processes lack enough frames for their active pages, so nearly every access faults.',
        blocks: [
          { type: 'tip', text: 'Vicious cycle: low CPU utilisation makes the OS admit more processes, which causes more faults and even lower utilisation.' },
          { type: 'points', title: 'Fixes', items: ['Reduce the degree of multiprogramming (suspend or swap out processes)', 'Use the working-set model or page-fault-frequency control to give each process enough frames', 'Add RAM, improve locality', 'Use local replacement so one process cannot steal frames from others'] },
        ],
      },
    },
    {
      title: 'What is the working set model?',
      level: 'MEDIUM', pro: true, asked: 36, companies: ['NetApp', 'Twilio', 'LinkedIn', 'PwC', 'Infosys', 'HPE', 'PhonePe', 'ServiceNow', 'Spotify', 'Microsoft', 'Walmart', 'Meesho', 'Zoom', 'EY', 'Atlassian'],
      answer: {
        summary: 'A process’s working set is the set of pages it referenced in its most recent window of time (or references). If the sum of all working sets exceeds available memory, thrashing occurs.',
        blocks: [
          { type: 'tip', text: 'The OS tries to keep each process’s working set resident, and suspends processes when memory is overcommitted.' },
        ],
      },
    },
    {
      title: 'What is copy-on-write (COW)?',
      level: 'MEDIUM', pro: false, asked: 13, companies: ['Zoho', 'Mphasis', 'Flipkart', 'Salesforce', 'Nagarro', 'Accenture', 'Snap', 'Cisco', 'Slack', 'Texas Instruments', 'VMware', 'SAP', 'Google', 'Ola', 'Arista'],
      answer: {
        summary: 'After fork(), parent and child share the same physical pages, marked read-only. When either writes, a page fault occurs and the OS copies just that page for the writer.',
        blocks: [
          { type: 'tip', text: 'It makes fork() fast and saves memory, especially when the child immediately calls exec(). Also used for snapshots and shared zero pages.' },
        ],
      },
    },
    {
      title: 'What are memory-mapped files (mmap), and why are they useful?',
      level: 'MEDIUM', pro: false, asked: 22, companies: ['Akamai', 'Wipro', 'Salesforce', 'PayPal', 'Netflix', 'Nvidia', 'Stripe', 'KPMG', 'Ola', 'Samsung', 'Siemens', 'Qualcomm', 'Snowflake', 'LinkedIn', 'Lenovo'],
      answer: {
        summary: 'mmap maps a file (or anonymous memory) into a process’s address space, so reads and writes become ordinary memory accesses. The OS loads pages on demand through the page cache and writes dirty pages back.',
        blocks: [
          { type: 'points', title: 'Benefits', items: ['No explicit read and write calls', 'Less copying', 'Shared memory between processes mapping the same file', 'Fast access to large files such as datasets or model weights'] },
        ],
      },
    },
    {
      title: 'What is the difference between stack and heap memory?',
      level: 'EASY', pro: true, asked: 21, companies: ['Snowflake', 'Ola', 'Freshworks', 'Siemens', 'GitLab', 'Mphasis', 'Shopify', 'Goldman Sachs', 'Visa', 'Zoom', 'Airbnb', 'Persistent', 'Broadcom'],
      answer: {
        summary: 'The stack holds call frames and locals, managed automatically; the heap holds dynamic allocations with flexible lifetime.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Stack', items: ['Function call frames and local variables', 'Allocated and freed automatically, LIFO', 'Very fast, but limited in size (stack overflow)', 'Each thread has its own'] },
            right: { title: 'Heap', items: ['Dynamic allocation (malloc, new), lives until freed or garbage collected', 'Flexible size and lifetime', 'Slower; fragmentation, leaks, dangling pointers', 'Shared by all threads'] },
          },
        ],
      },
    },
    {
      title: 'How does malloc work, and what is a memory leak?',
      level: 'MEDIUM', pro: false, asked: 23, companies: ['Capgemini', 'Meta', 'AMD', 'MongoDB', 'Cloudflare', 'GitLab', 'Swiggy', 'Arista', 'Dropbox', 'Infosys', 'Palo Alto Networks', 'Airbnb', 'SAP', 'Deloitte', 'KPMG'],
      answer: {
        summary: 'malloc manages free lists on the heap. Small requests come from memory obtained with brk or sbrk; large ones (above a threshold such as 128 KB in glibc) use mmap directly.',
        blocks: [
          { type: 'tip', text: 'free returns blocks to the allocator, which may coalesce neighbours; the memory is not always returned to the OS.' },
          { type: 'points', title: 'Memory leaks', items: ['Allocated memory no longer reachable or needed but never freed, so usage grows over time', 'Find with Valgrind, AddressSanitizer and heap profilers', 'In managed languages, look for objects held by caches or global references'] },
        ],
      },
    },
    {
      title: 'How does memory protection work, and what is the difference between a page fault and a segmentation fault?',
      level: 'MEDIUM', pro: true, asked: 21, companies: ['Freshworks', 'Jio', 'Cisco', 'Walmart', 'Netflix', 'Huawei', 'Stripe', 'Fortinet', 'Zoho', 'LinkedIn', 'Twitter (X)', 'Visa', 'Cloudflare', 'Datadog'],
      answer: {
        summary: 'Protection uses base and limit registers in simple systems and per-page permission bits (read, write, execute, user/supervisor) in paging systems. Hardware raises a fault on a violation.',
        blocks: [
          { type: 'tip', text: 'Features such as the no-execute (NX) bit stop data pages from running as code.' },
          {
            type: 'compare',
            left: { title: 'Page fault', items: ['A normal event when a valid page is not currently mapped', 'The OS can handle it'] },
            right: { title: 'Segmentation fault', items: ['Process receives SIGSEGV on an invalid address or permission violation', 'Terminates the process by default'] },
          },
        ],
      },
    },
    {
      title: 'What are swapping and huge pages?',
      level: 'MEDIUM', pro: false, asked: 17, companies: ['Visa', 'Samsung', 'Nagarro', 'Accenture', 'PhonePe', 'Zoom', 'LinkedIn', 'SAP', 'Ola', 'Snowflake', 'Datadog', 'Salesforce', 'Ericsson'],
      answer: {
        summary: 'Swapping moves processes or pages between RAM and disk; huge pages reduce translation overhead for large workloads.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Swapping', items: ['Moves whole processes or (in modern systems) individual pages between RAM and disk', 'Swap space is a disk area reserved for this', 'Heavy swapping slows the system sharply'] },
            right: { title: 'Huge pages', items: ['2 MB or 1 GB instead of 4 KB', 'Fewer page table entries and TLB misses for databases and large models', 'More internal fragmentation, less flexible allocation'] },
          },
        ],
      },
    },
    {
      title: 'Why does locality of reference matter?',
      level: 'MEDIUM', pro: true, asked: 43, companies: ['Qualcomm', 'Deloitte', 'Freshworks', 'Spotify', 'Samsung', 'Airbnb', 'Nvidia', 'Lenovo', 'Cisco', 'F5', 'Nokia', 'Walmart'],
      answer: {
        summary: 'Temporal locality (recently used data is used again) and spatial locality (nearby data is used soon) are why caches, TLBs and paging work.',
        blocks: [
          { type: 'tip', text: 'Traversing a 2D array row by row (row-major in C) is much faster than column by column, because it uses each cache line fully.' },
          {
            type: 'compare',
            left: { title: 'Fast: sequential access', items: ['for i: for j: sum += a[i][j];', 'Good spatial locality'] },
            right: { title: 'Slow: strided access', items: ['for j: for i: sum += a[i][j];', 'Frequent cache and TLB misses'] },
          },
        ],
      },
    },
    {
      title: 'How are frames allocated to processes, and what are global and local replacement?',
      level: 'HARD', pro: false, asked: 31, companies: ['Juniper', 'TCS', 'Airbnb', 'Netflix', 'Salesforce', 'EY', 'JPMorgan', 'Meesho', 'Spotify', 'Nagarro', 'VMware', 'Zomato'],
      answer: {
        summary: 'Frames are allocated equally or proportionally (by size or priority), always with a minimum needed to run an instruction.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Global replacement', items: ['A process may evict a frame belonging to any process', 'Better utilisation', 'One process can hurt another’s fault rate'] },
            right: { title: 'Local replacement', items: ['Victim chosen only among the process’s own frames', 'More predictable', 'May waste memory'] },
          },
        ],
      },
    },
    {
      title: 'What is a file system, and how is data organized on disk?',
      level: 'EASY', pro: true, asked: 23, companies: ['Flipkart', 'Slack', 'Swiggy', 'Apple', 'Nokia', 'Tech Mahindra', 'Stripe', 'HPE', 'Ericsson', 'Snowflake', 'Jio', 'Broadcom', 'Akamai'],
      answer: {
        summary: 'A file system organises how files and directories are stored, named, located and protected on a storage device, and provides operations such as create, open, read, write, seek, delete and set permissions.',
        blocks: [
          { type: 'points', title: 'Typical layout', items: ['Boot block', 'Superblock (size, block size, free counts)', 'Free-space management structures', 'Inode table (file metadata)', 'Data blocks; directories map names to inodes'] },
          { type: 'points', title: 'Common file systems', items: ['ext4, XFS, Btrfs (Linux)', 'NTFS (Windows)', 'APFS (macOS)', 'FAT32 and exFAT (removable media)'] },
        ],
      },
    },
    {
      title: 'What is an inode, and what does it store?',
      level: 'MEDIUM', pro: false, asked: 22, companies: ['Juniper', 'Dell', 'Fortinet', 'TCS', 'F5', 'AMD', 'Nvidia', 'IBM', 'Akamai', 'Apple', 'Arista', 'Broadcom', 'PhonePe'],
      answer: {
        summary: 'The on-disk structure holding a file’s metadata. It does not store the file name; that lives in directory entries mapping names to inode numbers.',
        blocks: [
          { type: 'points', title: 'Stores', items: ['Type, size, owner and group, permissions', 'Timestamps and link count', 'Pointers to data blocks: direct plus single, double and triple indirect blocks, so small files are fast and large files are supported'] },
          { type: 'tip', text: 'A file system can run out of inodes (check with df -i) even when space remains, e.g. with millions of tiny files.' },
        ],
      },
    },
    {
      title: 'What is the difference between a hard link and a soft (symbolic) link?',
      level: 'MEDIUM', pro: true, asked: 50, companies: ['Bosch', 'Capgemini', 'Broadcom', 'Juniper', 'Flipkart', 'Arista', 'Atlassian', 'Twilio', 'Myntra', 'Freshworks', 'Fortinet', 'Honeywell'],
      answer: {
        summary: 'A hard link is another name for the same inode; a soft link is a separate file holding a path.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Hard link', items: ['Another directory entry pointing to the same inode', 'Indistinguishable from the original', 'Data persists until all links are removed (link count reaches zero)', 'Cannot cross file systems or (normally) link directories'] },
            right: { title: 'Soft link', items: ['A small file containing a path to the target', 'Can cross file systems and point to directories', 'Dangles if the target is removed or moved'] },
          },
          {
            type: 'points',
            title: 'Commands',
            items: ['ln original.txt hard.txt        # hard link (same inode)', 'ln -s original.txt soft.txt     # symbolic link (stores a path)', 'ls -li original.txt hard.txt    # show inode numbers'],
          },
        ],
      },
    },
    {
      title: 'What are the file allocation methods?',
      level: 'MEDIUM', pro: false, asked: 21, companies: ['LinkedIn', 'Cisco', 'Oracle', 'Paytm', 'Arista', 'Atlassian', 'Samsung', 'TCS', 'Myntra', 'Dell', 'NetApp', 'GitHub', 'Salesforce', 'Amazon'],
      answer: {
        summary: 'Contiguous, linked and indexed allocation.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Contiguous', text: 'Consecutive blocks. Fast sequential and direct access, but external fragmentation and hard to grow files.' },
              { title: 'Linked', text: 'Each block points to the next (FAT keeps links in a table). No external fragmentation, but slow random access and fragile if a pointer is lost.' },
              { title: 'Indexed', text: 'An index block (or inode) lists all data block addresses. Direct access, no external fragmentation, index overhead (Unix inodes use multilevel indexing).' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is journaling, and why do file systems use it?',
      level: 'MEDIUM', pro: true, asked: 33, companies: ['Paytm', 'HCL', 'Walmart', 'Palo Alto Networks', 'Broadcom', 'Uber', 'TCS', 'Cisco', 'Tech Mahindra', 'Oracle', 'Deloitte', 'LTIMindtree', 'Arista'],
      answer: {
        summary: 'A journal (write-ahead log) records intended metadata changes (and optionally data) before applying them. After a crash the file system replays or discards the journal instead of scanning the whole disk, so recovery is fast and consistent.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Examples: ext3 and ext4, NTFS, XFS', 'Copy-on-write file systems (Btrfs, ZFS, APFS) stay consistent by never overwriting live data in place', 'Journaling protects file system structure; it does not replace backups'] },
        ],
      },
    },
    {
      title: 'How is free space managed on a disk?',
      level: 'MEDIUM', pro: false, asked: 55, companies: ['Nagarro', 'Arista', 'Ericsson', 'F5', 'Cisco', 'Nokia', 'Atlassian', 'Airtel', 'Uber', 'Google', 'Intel', 'Accenture'],
      answer: {
        summary: 'Bitmaps, linked lists, grouping/counting, and extent- or tree-based structures.',
        blocks: [
          { type: 'points', title: 'Methods', items: ['Bit vector (bitmap): one bit per block; simple and fast to find contiguous free space, but needs memory on large disks', 'Linked list of free blocks', 'Grouping or counting (store runs of free blocks)', 'Extent- or tree-based structures in modern file systems'] },
        ],
      },
    },
    {
      title: 'What is a file descriptor? What are stdin, stdout and stderr?',
      level: 'EASY', pro: false, asked: 39, companies: ['Akamai', 'Salesforce', 'Broadcom', 'VMware', 'AMD', 'NetApp', 'Arista', 'Amazon', 'Cloudflare', 'Palo Alto Networks', 'Netflix', 'Dell', 'Apple', 'Oracle'],
      answer: {
        summary: 'A file descriptor is a small non-negative integer the kernel gives a process to refer to an open file, socket, pipe or device.',
        blocks: [
          {
            type: 'cards',
            title: 'By convention',
            items: [
              { title: '0', text: 'Standard input (stdin).' },
              { title: '1', text: 'Standard output (stdout).' },
              { title: '2', text: 'Standard error (stderr).' },
            ],
          },
          { type: 'points', title: 'Key points', items: ['The per-process table points to system-wide open file entries', 'Redirection (>, 2>&1, <) and pipes (|) work by rewiring these descriptors', 'Limit per process: ulimit -n. "Too many open files" usually means a leak or a low limit'] },
        ],
      },
    },
    {
      title: 'What is the page cache, and why does Linux show little free memory?',
      level: 'MEDIUM', pro: false, asked: 37, companies: ['Zoho', 'Ola', 'Amazon', 'Atlassian', 'NetApp', 'JPMorgan', 'Visa', 'Ericsson', 'IBM', 'Meesho', 'Mphasis', 'Cisco', 'HPE'],
      answer: {
        summary: 'Linux uses spare RAM to cache file data and metadata, so repeated reads avoid the disk. This memory is released when applications need it.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Look at the "available" column of free -h, not "free"', 'High usage that is mostly cache is healthy; low available memory plus heavy swap activity signals real pressure', 'Writes go to the cache first and are flushed later (dirty pages), which is why sync and fsync exist for durability'] },
        ],
      },
    },
    {
      title: 'What are the disk scheduling algorithms?',
      level: 'MEDIUM', pro: true, asked: 41, companies: ['Myntra', 'Amazon', 'Barclays', 'Flipkart', 'Tesla', 'Meesho', 'JPMorgan', 'HPE', 'Broadcom', 'Dropbox', 'Paytm', 'Deloitte', 'LTIMindtree', 'Dell'],
      answer: {
        summary: 'Algorithms that order disk requests to cut head movement. They matter for spinning disks, not SSDs.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'FCFS', text: 'Arrival order. Fair, long head movement.' },
              { title: 'SSTF', text: 'Closest request first. Low seek time, but can starve distant requests.' },
              { title: 'SCAN (elevator)', text: 'Head sweeps one way serving requests, then reverses.' },
              { title: 'C-SCAN', text: 'Sweeps one way and returns to the start without serving, for more uniform waiting.' },
              { title: 'LOOK / C-LOOK', text: 'Like SCAN / C-SCAN but turn around at the last request instead of the disk end.' },
            ],
          },
          { type: 'tip', text: 'SSDs have no mechanical seek, so modern kernels use simple schedulers (none or mq-deadline) for them.' },
        ],
      },
    },
    {
      title: 'What are the common RAID levels?',
      level: 'EASY', pro: false, asked: 23, companies: ['Capgemini', 'Goldman Sachs', 'Siemens', 'NetApp', 'Razorpay', 'Walmart', 'PayPal', 'Datadog', 'Broadcom', 'Lenovo', 'Uber', 'EY', 'Samsung'],
      answer: {
        summary: 'RAID combines disks for speed, redundancy or both.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'RAID 0', text: 'Striping for speed, no redundancy. One failure loses everything.' },
              { title: 'RAID 1', text: 'Mirroring. Full redundancy, half the usable capacity.' },
              { title: 'RAID 5', text: 'Striping with distributed single parity. Survives one failure, at least three disks, slower writes.' },
              { title: 'RAID 6', text: 'Double parity. Survives two failures, at least four disks.' },
              { title: 'RAID 10', text: 'Striped mirrors. Good speed and redundancy at higher cost.' },
            ],
          },
          { type: 'tip', text: 'RAID is not a backup: it does not protect against deletion or corruption.' },
        ],
      },
    },
    {
      title: 'What is the difference between polling, interrupt-driven I/O and DMA?',
      level: 'EASY', pro: false, asked: 11, companies: ['Jio', 'NetApp', 'Salesforce', 'Airtel', 'Amazon', 'Fortinet', 'Akamai', 'Zoho', 'Myntra', 'Oracle', 'LinkedIn', 'Mphasis', 'Adobe', 'PwC'],
      answer: {
        summary: 'Three ways for the CPU to deal with a device, each involving the CPU less than the last.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Polling', text: 'The CPU repeatedly checks the device status. Simple, but wastes CPU time.' },
              { title: 'Interrupt-driven I/O', text: 'The device signals the CPU when ready, so the CPU can do other work. Still per-byte CPU involvement for the transfer.' },
              { title: 'DMA', text: 'A DMA controller moves data between device and memory without the CPU, which is interrupted only when the whole transfer completes. Best for large transfers (disks, network cards).' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between blocking, non-blocking and asynchronous I/O, and how do select, poll and epoll work?',
      level: 'HARD', pro: true, asked: 28, companies: ['Texas Instruments', 'Nvidia', 'Paytm', 'Airtel', 'Microsoft', 'F5', 'Tech Mahindra', 'Stripe', 'PayPal', 'Zoom', 'Juniper', 'Salesforce', 'Dell', 'Cloudflare'],
      answer: {
        summary: 'Blocking waits for completion; non-blocking returns immediately; asynchronous starts the operation and notifies on completion.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Blocking', text: 'The call waits until the operation completes.' },
              { title: 'Non-blocking', text: 'Returns immediately (often with a would-block error) if the operation cannot complete.' },
              { title: 'Asynchronous', text: 'Operation started, completion notified later (callbacks, signals, io_uring on Linux).' },
            ],
          },
          {
            type: 'compare',
            left: { title: 'select / poll', items: ['Watch many file descriptors', 'Scan the whole list on every call (linear)'] },
            right: { title: 'epoll (Linux)', items: ['Registers descriptors once, returns only the ready ones', 'Scales to tens of thousands of connections', 'Basis of event loops in nginx, Node.js and Python’s asyncio'] },
          },
          { type: 'tip', text: 'Thread-per-connection wastes memory and context switches at high connection counts; an event loop with non-blocking I/O handles many connections on a few threads.' },
        ],
      },
    },
    {
      title: 'What is zero-copy I/O?',
      level: 'MEDIUM', pro: true, asked: 23, companies: ['Dell', 'Goldman Sachs', 'Snap', 'Stripe', 'ServiceNow', 'Walmart', 'KPMG', 'Cisco', 'Slack', 'Texas Instruments', 'Spotify', 'GitLab', 'Airbnb', 'LinkedIn'],
      answer: {
        summary: 'Zero-copy lets the kernel move data directly between buffers (or use DMA), skipping user-space copies.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Normal file send', items: ['Disk → kernel page cache', '→ user buffer', '→ kernel socket buffer', '→ network card'] },
            right: { title: 'Zero-copy (sendfile, mmap)', items: ['Kernel moves data directly between buffers or via DMA', 'Saves CPU and memory bandwidth', 'Good for static file servers and data pipelines'] },
          },
        ],
      },
    },
    {
      title: 'Which Linux commands do you use to inspect processes, memory, disk and ports?',
      level: 'EASY', pro: false, asked: 47, companies: ['Razorpay', 'PhonePe', 'JPMorgan', 'Twitter (X)', 'Snap', 'Zomato', 'Slack', 'Snowflake', 'Nokia', 'MediaTek', 'AMD', 'HPE', 'Morgan Stanley'],
      answer: {
        summary: 'A small toolkit covers most cases.',
        blocks: [
          {
            type: 'points',
            title: 'Commands',
            items: [
              'ps aux | grep python         # list processes',
              'top / htop                   # live CPU and memory per process',
              'free -h                      # memory (read the "available" column)',
              'vmstat 1                     # CPU, memory, swap, I/O every second',
              'iostat -x 1                  # disk utilisation and latency',
              'df -h ; du -sh *             # disk space by file system / directory',
              'lsof -i :8080                # which process uses a port',
              'ss -ltnp                     # listening sockets and their processes',
              'strace -p <pid>              # trace system calls of a process',
              'kill -15 <pid> ; kill -9 <pid>        # SIGTERM first, SIGKILL as last resort',
              'nice -n 10 cmd ; renice 5 -p <pid>    # change scheduling priority',
              'dmesg | tail                 # kernel messages (OOM kills, hardware errors)',
            ],
          },
        ],
      },
    },
    {
      title: 'How do Linux file permissions work?',
      level: 'EASY', pro: true, asked: 53, companies: ['Twitter (X)', 'Freshworks', 'GitHub', 'ServiceNow', 'EY', 'Infosys', 'Wipro', 'SAP', 'Mphasis', 'JPMorgan', 'Twilio', 'Akamai', 'Microsoft', 'Airbnb', 'Databricks'],
      answer: {
        summary: 'Each file has an owner, a group and permissions for owner, group and others, each made of read (4), write (2) and execute (1) bits.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['chmod 755 = owner rwx, group r-x, others r-x', 'Directories need execute permission to enter them', 'chown changes owner and group; umask sets default permissions for new files', 'Special bits: setuid and setgid (run with the owner’s or group’s identity), sticky bit (only owners can delete files in a shared directory like /tmp)', 'Use least privilege; avoid running services as root'] },
          { type: 'points', title: 'Commands', items: ['ls -l script.sh                 # -rwxr-xr-x 1 user group ...', 'chmod 755 script.sh', 'chmod u+x script.sh', 'chown user:group file.txt'] },
        ],
      },
    },
    {
      title: 'What is load average, and how do you debug a slow server?',
      level: 'MEDIUM', pro: false, asked: 54, companies: ['GitHub', 'Myntra', 'Cisco', 'Microsoft', 'Ericsson', 'Visa', 'JPMorgan', 'Adobe', 'LinkedIn', 'Meesho', 'MongoDB', 'Netflix'],
      answer: {
        summary: 'Load average is the average number of tasks that are running, runnable, or in uninterruptible sleep (usually waiting on disk) over 1, 5 and 15 minutes. Compare it with the number of cores: a load of 8 on 4 cores means tasks are queuing.',
        blocks: [
          {
            type: 'steps',
            title: 'Method',
            items: [
              { title: 'CPU', text: 'top: user, system and iowait percentages' },
              { title: 'Memory', text: 'free -h; swap in and out in vmstat' },
              { title: 'Disk and network', text: 'iostat, df, ss, sar' },
              { title: 'Hot process', text: 'Use strace or perf to see what it is doing' },
              { title: 'Logs', text: 'Check logs and dmesg for errors' },
            ],
          },
          { type: 'tip', text: 'High load with low CPU use usually means processes are blocked on I/O. High system time suggests heavy system calls or context switching.' },
        ],
      },
    },
    {
      title: 'What is the OOM killer, and how do you investigate an out-of-memory kill?',
      level: 'MEDIUM', pro: false, asked: 15, companies: ['Walmart', 'Ericsson', 'Intel', 'Capgemini', 'Cisco', 'Jio', 'HCL', 'Cognizant', 'Apple', 'Oracle', 'Accenture', 'Arista', 'Infosys', 'Deloitte', 'Paytm'],
      answer: {
        summary: 'When Linux cannot find free memory (RAM and swap exhausted), the OOM killer picks a process by a badness score (oom_score) and kills it with SIGKILL. Linux overcommits by default, so allocations can succeed even when the memory is not really available until touched.',
        blocks: [
          { type: 'points', title: 'Investigate', items: ['dmesg or journalctl: "Out of memory: Killed process ..."', 'Monitor memory growth', 'In containers, a cgroup memory limit triggers an OOM kill (often exit code 137 = 128 + signal 9)'] },
          { type: 'tip', text: 'Fix by reducing memory use, raising limits, adding swap carefully, or fixing the leak.' },
        ],
      },
    },
    {
      title: 'What is the difference between virtual machines and containers?',
      level: 'EASY', pro: false, asked: 31, companies: ['Meesho', 'Texas Instruments', 'Mphasis', 'Twitter (X)', 'Walmart', 'Visa', 'Deloitte', 'Barclays', 'Qualcomm', 'SAP', 'ServiceNow', 'Palo Alto Networks'],
      answer: {
        summary: 'A VM runs a full guest OS on virtual hardware; a container is an isolated group of processes sharing the host kernel.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Virtual machine', items: ['Own kernel on virtual hardware from a hypervisor', 'Strong isolation, but heavy (GBs, slower startup)', 'Type 1: KVM, Xen, ESXi (on hardware)', 'Type 2: VirtualBox, VMware Workstation (on a host OS)'] },
            right: { title: 'Container', items: ['Shares the host kernel', 'Lightweight (MBs, near-instant start), weaker isolation', 'Only runs apps compatible with the host kernel', 'Docker packages apps into images and runs them as containers; registries like Docker Hub store images'] },
          },
        ],
      },
    },
    {
      title: 'How do namespaces and cgroups make containers work?',
      level: 'MEDIUM', pro: true, asked: 38, companies: ['IBM', 'Cognizant', 'Amazon', 'Microsoft', 'HPE', 'Swiggy', 'Snowflake', 'SAP', 'Jio', 'Red Hat', 'Infosys', 'PwC'],
      answer: {
        summary: 'Namespaces isolate what a process can see; cgroups limit what it can use. Together with layered file systems, that is a container.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Namespaces', text: 'Own isolated view of resources: PID, network, mount, UTS (hostname), IPC and user (ID mapping).' },
              { title: 'cgroups', text: 'Limit and account for CPU, memory, I/O and process counts per group. Exceeding the memory limit triggers an OOM kill.' },
              { title: 'Overlay file system', text: 'Provides layered images.' },
            ],
          },
          { type: 'tip', text: 'These Linux kernel features, not a separate OS, are what a container is.' },
        ],
      },
    },
    {
      title: 'What are the main OS security mechanisms?',
      level: 'MEDIUM', pro: false, asked: 24, companies: ['HCL', 'Samsung', 'Broadcom', 'Red Hat', 'Infosys', 'Ola', 'Razorpay', 'Intel', 'F5', 'Myntra', 'KPMG', 'PwC', 'Capgemini', 'Honeywell', 'Adobe'],
      answer: {
        summary: 'Authentication, authorisation, least privilege and process isolation, backed by hardening features.',
        blocks: [
          { type: 'points', title: 'Core', items: ['Authentication: who you are (passwords, keys, MFA)', 'Authorisation: what you may do (permissions, ACLs, roles)', 'Least privilege', 'Process isolation via address spaces and user/kernel modes'] },
          { type: 'points', title: 'Hardening', items: ['ASLR (address space layout randomisation)', 'NX (no-execute) memory', 'Stack canaries', 'Sandboxing: seccomp, namespaces, mandatory access control (SELinux, AppArmor)', 'Auditing and logging'] },
          { type: 'points', title: 'Common threats', items: ['Buffer overflows', 'Privilege escalation', 'Malware', 'Misconfigured permissions'] },
        ],
      },
    },
    {
      title: 'Why does multiprocessing speed up CPU-bound Python while threading often does not?',
      level: 'MEDIUM', pro: false, asked: 58, companies: ['Paytm', 'GitLab', 'Freshworks', 'Zoom', 'Infosys', 'Wipro', 'GitHub', 'Cloudflare', 'JPMorgan', 'Zoho', 'Microsoft', 'Twilio', 'Nagarro'],
      answer: {
        summary: 'CPython’s global interpreter lock lets only one thread run Python bytecode at a time. Threads still work well for I/O-bound work because the lock is released while waiting on I/O.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Threads', items: ['One thread runs bytecode at a time (GIL)', 'No multi-core speedup for CPU-bound Python', 'Fine for I/O-bound work'] },
            right: { title: 'Processes', items: ['Separate interpreters and address spaces, run in parallel on different cores', 'Cost: memory duplication and IPC (pickling, shared memory)'] },
          },
          { type: 'tip', text: 'asyncio uses a single-threaded event loop (built on epoll) for many concurrent I/O tasks, such as LLM API calls.' },
          {
            type: 'points',
            title: 'Example (Python)',
            items: [
              'from concurrent.futures import ProcessPoolExecutor',
              'def cpu_heavy(x): return sum(i * i for i in range(x))',
              'if __name__ == "__main__":',
              '    with ProcessPoolExecutor() as ex:   # one worker process per core by default',
              '        results = list(ex.map(cpu_heavy, [10_000_000] * 8))',
            ],
          },
        ],
      },
    },
    {
      title: 'How do memory mapping and the page cache affect loading large ML models and datasets?',
      level: 'HARD', pro: false, asked: 51, companies: ['Oracle', 'GitLab', 'Cognizant', 'Swiggy', 'Fortinet', 'Red Hat', 'NetApp', 'Visa', 'Apple', 'Akamai', 'Meesho', 'Atlassian', 'Honeywell'],
      answer: {
        summary: 'Memory-mappable formats (such as safetensors) load lazily through the page cache, avoid an extra copy, and are shared between processes using the same file.',
        blocks: [
          { type: 'points', title: 'Key points', items: ['Pages load on first access, so starting many workers is faster and uses less RAM', 'First load reads from disk (cold cache); later loads are fast (warm cache), which is why a second run often starts much faster', 'If the file does not fit in RAM you get constant page faults and thrashing: check available memory; for big datasets prefer streaming or memory-mapped arrays'] },
        ],
      },
    },
    {
      title: 'How do OS concepts show up when training or serving ML models?',
      level: 'HARD', pro: false, asked: 20, companies: ['Red Hat', 'Huawei', 'Broadcom', 'Akamai', 'Paytm', 'Juniper', 'Salesforce', 'Deloitte', 'Accenture', 'NetApp', 'Adobe', 'Atlassian'],
      answer: {
        summary: 'Processes, memory, containers and scheduling all affect ML workloads.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Processes and threads', text: 'Data loader workers are separate processes (PyTorch DataLoader with num_workers); pinned (page-locked) host memory allows faster asynchronous copies to the GPU.' },
              { title: 'Memory', text: 'OOM can be on the GPU or on the host (OOM killer). Swapping or page cache pressure slows data loading; watch available-memory metrics for both.' },
              { title: 'Containers', text: 'GPU containers share the host kernel and driver, with cgroup limits on CPU and memory. A memory limit set too low kills the training job.' },
              { title: 'Scheduling and locality', text: 'CPU affinity and NUMA placement matter for high-throughput inference servers; too many threads per core cause context-switch overhead.' },
            ],
          },
        ],
      },
    },
    {
      title: 'How should a model-serving process handle shutdown signals?',
      level: 'MEDIUM', pro: true, asked: 16, companies: ['Visa', 'AMD', 'Broadcom', 'NetApp', 'Fortinet', 'Juniper', 'IBM', 'Microsoft', 'Dell', 'Samsung', 'Infosys', 'HCL', 'Amazon', 'Arista'],
      answer: {
        summary: 'Orchestrators such as Kubernetes send SIGTERM and wait a grace period before SIGKILL, so the service should catch SIGTERM and drain gracefully.',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Catch SIGTERM', text: 'Stop accepting new requests' },
              { title: 'Drain', text: 'Finish in-flight work' },
              { title: 'Clean up', text: 'Flush logs and close connections, then exit' },
            ],
          },
          { type: 'tip', text: 'In containers the main process is PID 1, which does not get default signal handlers, so handle SIGTERM explicitly (or run under a small init process) and reap child processes.' },
          {
            type: 'points',
            title: 'Example (Python)',
            items: [
              'import signal, sys',
              'shutting_down = False',
              'def handle_sigterm(signum, frame):',
              '    global shutting_down',
              '    shutting_down = True   # stop accepting new work; let the loop drain and exit',
              'signal.signal(signal.SIGTERM, handle_sigterm)',
            ],
          },
        ],
      },
    },
  ],
};