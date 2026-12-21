// Topic: CN (Core category). Import it in ../question-data.js
// Question format: see the template at the top of ../question-data.js
// Text is copied as written in the source notes.
// `asked` and `companies` are filled only where the notes give them.
// The notes give a level for one question only; the other `level: 'EASY'` values are defaults.

export const cn = {
  name: 'CN',
  slug: 'cn',
  questions: [
    {
      title: 'What is a computer network? What are its types?',
      level: 'EASY', pro: true, asked: 19, companies: ['Broadcom', 'Amazon', 'Capgemini', 'Intel', 'Accenture', 'Google', 'Atlassian', 'Infosys', 'Dell', 'Qualcomm'],
      answer: {
        summary: 'A computer network is a group of two or more connected devices that share data, files and resources.',
        blocks: [
          {
            type: 'points',
            title: 'Common Usage',
            items: [
              'Internet & Web Access: Browsing websites, streaming video, sending emails and using cloud apps.',
              'Resource & File Sharing: Sharing a single printer, central file storage or network drives across a home or office.',
              'Workplace & Learning: Enabling remote work, video calls, shared databases and online classrooms.',
              'Smart Home & IoT: Connecting smart TVs, speakers, cameras and sensors to a local network or the cloud.',
            ],
          },
          {
            type: 'cards',
            title: 'Types of Computer Networks',
            items: [
              { title: 'PAN (Personal Area Network)', text: 'Covers a tiny range usually within about 10 meters. Example: pairing wireless earbuds, a smartwatch or a mouse to phone or laptop via Bluetooth or a USB cable.' },
              { title: 'LAN (Local Area Network)', text: 'Connects devices inside a limited geographic area like a single home, room, school or office building. It typically runs over Ethernet cables or Wi-Fi.' },
              { title: 'MAN (Metropolitan Area Network)', text: 'A Metropolitan Area Network (MAN) is a computer network that connects a city or large metropolitan region typically covering around 5 to 50 km by interconnecting multiple Local Area Networks (LANs). It usually relies on high-speed links like fiber-optic cables and is used for city-wide networks, local government connections or university/municipal setups.' },
              { title: 'WAN (Wide Area Network)', text: 'It is a computer network that covers a large geographical area. The public internet is the biggest WAN.' },
            ],
          },
        ],
      },
    },
    {
      title: 'Explain network topologies with pros and cons.',
      level: 'EASY', pro: false, asked: 28, companies: ['Google', 'Accenture', 'VMware', 'Samsung', 'Microsoft', 'Cisco', 'Netflix', 'Oracle', 'Ericsson', 'Flipkart'],
      answer: {
        summary: 'Network topology is the physical or logical layout showing how devices are arranged in a computer network.',
        blocks: [
          {
            type: 'points',
            title: 'Point-to-Point Topology',
            items: [
              'Two devices connect directly over a single dedicated link.',
              'Pros: Simple setup, low latency and strong security since no extra nodes share the link.',
              'Cons: Poor scalability (adding more devices requires extra links/management)',
              'Common use: Connecting two routers.',
            ],
          },
          {
            type: 'points',
            title: 'Star Topology',
            items: [
              'Every device connects to a central hub or switch.',
              'Pros: Easy to add or remove devices, simple troubleshooting, and one bad cable or device won’t drop the rest of the network.',
              'Cons: If the central hub or switch fails, the whole network goes down.',
              'Common use: Home networks and office LANs.',
            ],
          },
          {
            type: 'points',
            title: 'Bus Topology',
            items: [
              'All devices attach to a single shared main cable.',
              'Pros: Cheap and quick to set up for small networks with minimal cable.',
              'Cons: A break in the main cable takes down the entire network, traffic collisions slow things down as devices increase, and scalability is limited.',
              'Common use: Small, simple, or legacy setups with low traffic.',
            ],
          },
          {
            type: 'points',
            title: 'Ring Topology',
            items: [
              'Devices connect in a closed loop, with each node linked to two neighbors.',
              'Pros: Predictable data flow with no central hub needed.',
              'Cons: A single break or failed node can disrupt the loop, and adding nodes can interrupt service.',
              'Common use: Certain metropolitan or industrial networks.',
            ],
          },
          {
            type: 'points',
            title: 'Mesh Topology',
            items: [
              'Devices connect to multiple other devices either partial mesh (some connections) or full mesh (every node connects to every other node).',
              'Pros: Top fault tolerance and redundancy. If one link drops, traffic reroutes along another path.',
              'Cons: Expensive and complex.',
              'Common use: Data centers.',
            ],
          },
          {
            type: 'points',
            title: 'Tree Topology',
            items: [
              'Tree topology (also called a star-bus topology or hierarchical topology) is a network layout where devices are arranged in a parent-child hierarchy.',
              'Pros: Scales cleanly by adding new branches.',
              'Cons: Higher cost and complexity; failure in the root can knock out entire branches.',
              'Common use: Large campuses or companies split into departments and buildings.',
            ],
          },
          {
            type: 'points',
            title: 'Hybrid Topology',
            items: [
              'Combines two or more topologies (such as star + mesh or star + ring) to fit specific needs.',
              'Pros: Flexible',
              'Cons: Complex design and management, often carrying higher overall costs.',
              'Common use: Large enterprise and university networks.',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the OSI model? Explain all 7 layers and their functions.',
      level: 'EASY', pro: true, asked: 18, companies: ['VMware', 'Paytm', 'Apple', 'Nokia', 'Juniper', 'Atlassian', 'Broadcom', 'Capgemini', 'Salesforce', 'PayPal'],
      answer: {
        summary: 'The OSI (Open Systems Interconnection) model is a conceptual model developed by the International Organization for Standardization (ISO) that splits network communication into 7 distinct layers.',
        blocks: [
          {
            type: 'points',
            title: 'How data moves',
            items: [
              'It explains how data moves from an application on one device to an application on another device.',
              'When we send data, it starts at Layer 7 and moves down to Layer 1.',
              'On the receiving end, the data moves up from Layer 1 to Layer 7',
            ],
          },
          {
            type: 'cards',
            items: [
              { title: 'Layer 7 - Application Layer', text: 'This is the closest layer to the end user and provides network services directly to software applications. It handles tasks like web browsing, file transfers and email using protocols such as HTTP/HTTPS, FTP, SMTP and DNS.' },
              { title: 'Layer 6 - Presentation Layer', text: 'It acts as the data translator between the Application Layer and the Session Layer. It formats, encrypts and compresses data so different systems can understand each other securely and efficiently.' },
              { title: 'Layer 5 - Session Layer', text: 'This is responsible for opening, managing and closing communication sessions between applications on different devices.' },
              { title: 'Layer 4 - Transport Layer', text: 'This layer ensures end to end delivery of complete messages between applications. It breaks large data into segments, manages flow control and error recovery.' },
              { title: 'Layer 3 - Network Layer', text: 'This layer is responsible for logical addressing and routing data packets across different networks from source to destination.' },
              { title: 'Layer 2 - Data Link Layer', text: 'This layer manages node to node data transfer on the same local network.' },
              { title: 'Layer 1 - Physical Layer', text: 'The Physical Layer (Layer 1) is the first and lowest layer of the OSI model, responsible for transmitting raw binary data (1s and 0s) across a communication medium.' },
            ],
          },
          {
            type: 'points',
            title: 'Layer 3 - Key Functions',
            items: [
              'Logical addressing Assigns unique IP addresses (IPv4 or IPv6) to devices so they can be identified across separate, interconnected networks.',
              'Routing. Determines the best physical or logical path for data to travel from the source network to the destination network.',
            ],
          },
          {
            type: 'points',
            title: 'Layer 2 - Key Functions',
            items: [
              'Physical addressing (MAC addresses). Uses permanent 48-bit MAC addresses to deliver data to the exact device on a local network.',
              'Framing. Wraps Layer 3 packets into Layer 2 frames by adding a header (with source and destination MAC addresses) and a trailer.',
              'Error detection.',
            ],
          },
          {
            type: 'points',
            title: 'Layer 1 - Key Functions',
            items: [
              'Bit transmission. Converts digital frames from Layer 2 into electrical impulses, light pulses, or radio waves for travel. It converts them back into raw bits at the receiving end.',
              'Physical topology. Determines how devices are physically arranged and wired together, such as star, mesh, bus, or ring layouts.',
              'Transmission mode. Establishes whether signals flow one way (simplex), both ways one at a time (half-duplex), or both ways simultaneously (full-duplex).',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the TCP/IP model? How does it differ from OSI?',
      level: 'EASY', pro: true, asked: 45, companies: ['Deloitte', 'Apple', 'Adobe', 'VMware', 'Tech Mahindra', 'IBM'],
      answer: {
        summary: 'The TCP/IP model (Transmission Control Protocol/Internet Protocol) is a networking model that explains how data travels from one device to another over the internet.',
        blocks: [
          {
            type: 'points',
            title: 'Four layers of the TCP/IP model: Application Layer',
            items: [
              'It handles tasks like web browsing, file transfers and email using protocols such as HTTP, HTTPS, FTP, SMTP and DNS.',
              'Example: When you open a website, your browser uses HTTP or HTTPS.',
            ],
          },
          {
            type: 'points',
            title: 'Transport Layer',
            items: [
              'This layer ensures end to end delivery of complete messages between applications.',
              'It breaks large data into segments, manages flow control and error recovery.',
              'Main protocols:',
              'TCP: Reliable communication.',
              'UDP: Faster communication without guaranteed delivery.',
            ],
          },
          {
            type: 'points',
            title: 'Internet/ Network Layer',
            items: [
              'This layer is responsible for logical addressing and routing data packets across different networks from source to destination.',
              'Uses IP addresses.',
              'Example: IPv4 and IPv6.',
            ],
          },
          {
            type: 'points',
            title: 'Network Access Layer',
            items: [
              'It combines the roles of the Physical Layer (Layer 1) and Data Link Layer (Layer 2) from the OSI model',
              'Responsible for transferring data through the physical network.',
              'Uses MAC addressing',
              'Examples: Ethernet and Wi-Fi.',
            ],
          },
          {
            type: 'compare',
            left: {
              title: 'TCP/IP Model',
              items: [
                'Full form: Transmission Control Protocol / Internet Protocol',
                'Number of layers: 4',
                'Developed by: DARPA',
                'Nature: Practical model',
                'Usage: Used in real-world networking',
                'Session layer: Part of Application',
                'Presentation layer: Part of Application',
                'Physical & Data Link: Combined',
              ],
            },
            right: {
              title: 'OSI Model',
              items: [
                'Full form: Open Systems Interconnection',
                'Number of layers: 7',
                'Developed by: ISO',
                'Nature: Reference model',
                'Usage: Mainly used for learning and understanding networking',
                'Session layer: Separate layer',
                'Presentation layer: Separate layer',
                'Physical & Data Link: Separate laye',
              ],
            },
          },
        ],
      },
    },
    {
      title: 'Why was a layered architecture chosen?',
      level: 'EASY', pro: true, asked: 59, companies: ['TCS', 'Amazon', 'Wipro', 'Adobe', 'Accenture', 'Nokia', 'Dell', 'Uber', 'HCL', 'Tech Mahindra'],
      answer: {
        summary: 'Layered architecture was chosen in computer networking to divide the complex process of communication into smaller, manageable parts (layers).',
        blocks: [{ type: 'tip', text: 'Instead of handling all networking tasks together, each layer performs a specific function and communicates with the layers above and below it.' }],
      },
    },
    {
      title: 'What is the difference between a protocol and a standard?',
      level: 'EASY', pro: true, asked: 39, companies: ['Cisco', 'Qualcomm', 'Broadcom', 'Nokia', 'Ericsson', 'Infosys', 'Wipro', 'Capgemini'],
      answer: {
        summary: '',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Protocol', items: ['A set of rules that defines how devices communicate with each other.'] },
            right: { title: 'Standard', items: ['An agreed upon specification or guideline that ensures devices and technologies work consistently and are compatible.'] },
          },
        ],
      },
    },
    {
      title: 'Difference between connection-oriented and connectionless services?',
      level: 'EASY', pro: true, asked: 21, companies: ['Wipro', 'Juniper', 'Microsoft', 'Broadcom', 'Salesforce', 'Infosys', 'Zoho', 'Dell', 'Intel'],
      answer: {
        summary: '',
        blocks: [
          {
            type: 'points',
            title: 'Connection-Oriented Service',
            items: [
              'A connection-oriented service establishes a connection between the sender and receiver before transferring data.',
              'It generally ensures reliable and ordered delivery.',
              'Example: TCP (Transmission Control Protocol).',
            ],
          },
          {
            type: 'steps',
            title: 'How does it work?',
            items: [
              { title: 'Connection establishment', text: 'Sender and receiver establish a connection.' },
              { title: 'Data transfer', text: 'Data is transmitted between them.' },
              { title: 'Connection termination', text: 'The connection is closed after communication.' },
            ],
          },
          {
            type: 'steps',
            title: 'TCP uses a process called the Three-Way Handshake to establish a connection.',
            items: [
              { title: 'Step 1 - SYN (Client → Server)', text: 'The client requests a connection and sends its initial sequence number.' },
              { title: 'Step 2 - SYN-ACK (Server → Client)', text: 'The server acknowledges the client’s request and sends its own sequence number.' },
              { title: 'Step 3 - ACK (Client → Server)', text: 'The client acknowledges the server’s sequence number.' },
            ],
          },
          { type: 'points', title: 'Characteristics', items: ['Reliable data transmission.', 'Acknowledgment of received data.', 'Maintains data order.', 'Error detection and retransmission.', 'SYN - Synchronize', 'SYN-ACK - Synchronize + Acknowledgment'] },
          {
            type: 'points',
            title: 'Connectionless Service',
            items: [
              'A connectionless service sends data directly without establishing a connection between the sender and receiver.',
              'Each packet is transmitted independently.',
              'Example: UDP (User Datagram Protocol).',
            ],
          },
          {
            type: 'steps',
            title: 'How does it work?',
            items: [
              { title: '1', text: 'Sender prepares the data.' },
              { title: '2', text: 'Data is sent directly to the destination.' },
              { title: '3', text: 'Receiver receives packets independently, if they arrive.' },
              { title: '4', text: 'There is no connection establishment or termination process.' },
            ],
          },
          { type: 'points', title: 'Characteristics', items: ['No connection establishment required.', 'Faster with less overhead.', 'No guaranteed delivery.', 'No guaranteed packet ordering.', 'No built-in retransmission.', 'Each packet is handled independently.'] },
        ],
      },
    },
    {
      title: 'What is the difference between circuit switching, packet switching, and message switching?',
      level: 'EASY', pro: true, asked: 58, companies: ['Capgemini', 'Akamai', 'Netflix', 'Dell', 'Qualcomm', 'Cisco', 'Flipkart', 'Ericsson'],
      answer: {
        summary: '',
        blocks: [
          {
            type: 'points',
            title: 'Circuit Switching',
            items: [
              'A dedicated communication path is established between sender and receiver before communication begins.',
              'The entire path remains reserved for the duration of communication.',
            ],
          },
          {
            type: 'points',
            title: 'Packet Switching',
            items: [
              'Data is divided into small units called packets.',
              'Each packet is transmitted independently through the network.',
              'Packets may take different routes to reach the destination.',
              'The receiver reassembles the packets into the original data.',
              'Example: Internet, email, web browsing.',
            ],
          },
          {
            type: 'points',
            title: 'Message Switching',
            items: [
              'The entire message is sent as a single unit.',
              'No dedicated path is established.',
              'Each intermediate node receives the complete message, stores it temporarily, and then forwards it to the next node.',
              'This is called Store-and-Forward switching.',
            ],
          },
        ],
      },
    },
    {
      title: 'What is a client-server vs peer-to-peer architecture?',
      level: 'EASY', pro: false, asked: 37, companies: ['Amazon', 'Juniper', 'Deloitte', 'IBM', 'VMware', 'Zoho'],
      answer: {
        summary: '',
        blocks: [
          {
            type: 'points',
            title: 'Client-Server Architecture',
            items: [
              'In this architecture, one or more server provide services or resources to multiple clients.',
              'Client: Requests services or data.',
              'Server: Receives requests, processes them, and sends responses. The server manages data, authentication and resources.',
            ],
          },
          {
            type: 'steps',
            title: 'Working',
            items: [
              { title: '1', text: 'Client sends a request to the server.' },
              { title: '2', text: 'Server processes the request and sends a response.' },
              { title: '3', text: 'Client displays the result.' },
            ],
          },
          {
            type: 'points',
            title: 'Peer-to-Peer (P2P) Architecture',
            items: [
              'In this architecture, all connected devices (peers) can communicate and share resources directly with each other.',
              'There is no requirement for a central server.',
              'Each peer can act as both a client and a server.',
              'Peers share resources such as files, storage and processing power.',
            ],
          },
        ],
      },
    },
    {
      title: 'What are simplex, half-duplex, and full-duplex communication?',
      level: 'EASY', pro: false, asked: 10, companies: ['Meta', 'Intel', 'Deloitte', 'Samsung', 'Cisco', 'Netflix', 'Microsoft', 'Capgemini'],
      answer: {
        summary: '',
        blocks: [
          { type: 'points', title: 'Simplex Communication', items: ['Communication happens in only one direction.', 'One device only sends data, and the other only receives it.', 'The receiver cannot send data back.', 'Examples: Keyboard → Computer'] },
          { type: 'points', title: 'Half-Duplex Communication', items: ['Communication happens in both directions, but not simultaneously.', 'Both devices can send and receive data.', 'Only one device can transmit at a time.', 'Example: Walkie-talkie.'] },
          { type: 'points', title: 'Full-Duplex Communication', items: ['Communication happens in both directions simultaneously.', 'Both devices can send and receive data at the same time.', 'Examples: Telephone calls'] },
        ],
      },
    },
    {
      title: 'What is the difference between unicast, multicast, broadcast and anycast?',
      level: 'EASY', pro: false, asked: 40, companies: ['Capgemini', 'Juniper', 'IBM', 'Meta', 'Apple', 'Ericsson'],
      answer: {
        summary: '',
        blocks: [
          { type: 'points', title: 'Unicast (One-to-One)', items: ['Data is sent from one sender to one specific receiver.', 'Each communication happens between two devices.'] },
          { type: 'points', title: 'Multicast (One-to-Many Selected)', items: ['Data is sent from one sender to a specific group of receivers.', 'Only devices that have joined the multicast group receive the data.'] },
          { type: 'points', title: 'Broadcast (One-to-All)', items: ['Data is sent from one sender to all devices within a broadcast network.', 'Every device in that broadcast domain receives the message.'] },
          { type: 'points', title: 'Anycast (One-to-Nearest)', items: ['Data is sent to a group of devices sharing the same anycast IP address.'] },
        ],
      },
    },
    {
      title: 'What is attenuation, noise, and distortion?',
      level: 'EASY', pro: true, asked: 46, companies: ['Qualcomm', 'Wipro', 'Netflix', 'Nokia', 'Uber', 'Cisco', 'Deloitte', 'Zoho', 'Capgemini', 'Ericsson'],
      answer: {
        summary: '',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Attenuation', text: 'Attenuation means the loss of signal strength as it travels through a transmission medium. Signal strength decreases with increasing distance.' },
              { title: 'Noise', text: 'Noise is any unwanted external or internal signal that interferes with the original transmitted signal.' },
              { title: 'Distortion', text: 'Distortion means a change in the shape or form of the original signal during transmission.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is multiplexing? (FDM, TDM, WDM)',
      level: 'EASY', pro: false, asked: 23, companies: ['Salesforce', 'Ericsson', 'Zoho', 'Nokia', 'Infosys', 'Cognizant', 'Paytm'],
      answer: {
        summary: 'Multiplexing is a technique in computer networks that allows multiple signals to share a single communication channel.',
        blocks: [
          {
            type: 'points',
            title: 'Overview',
            items: [
              'Instead of using separate communication channels for every device, multiplexing combines multiple signals and transmits them through one shared medium.',
              'At the receiving end, a technique called Demultiplexing separates the combined signals and delivers them to their respective destinations.',
            ],
          },
          {
            type: 'cards',
            title: 'Multiplexing involves two main devices',
            items: [
              { title: 'MUX (Multiplexer)', text: 'Combines multiple input signals into one combined signal.' },
              { title: 'DEMUX (Demultiplexer)', text: 'Separates the combined signal into individual signals.' },
            ],
          },
          {
            type: 'steps',
            title: 'Working',
            items: [
              { title: '1', text: 'Multiple sources generate data.' },
              { title: '2', text: 'MUX combines the data.' },
              { title: '3', text: 'Combined data travels through a shared communication channel.' },
              { title: '4', text: 'DEMUX separates the data.' },
              { title: '5', text: 'Data reaches the correct destination.' },
            ],
          },
          {
            type: 'cards',
            title: 'Types of Multiplexing',
            items: [
              { title: 'FDM (Frequency Division Multiplexing)', text: 'The available bandwidth is divided into different frequency bands. Each signal gets a separate frequency range.' },
              { title: 'TDM (Time Division Multiplexing)', text: 'Each signal gets a specific time slot. Each user gets access to the channel during their assigned time slot.' },
              { title: 'WDM (Wavelength Division Multiplexing)', text: 'Multiple signals are transmitted using different wavelengths (colors) of light.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is framing? Explain its methods (character count, byte stuffing, bit stuffing).',
      level: 'EASY', pro: false, asked: 43, companies: ['PayPal', 'Dell', 'Netflix', 'Wipro', 'Oracle', 'Nokia'],
      answer: {
        summary: 'Framing is the process of dividing a continuous stream of bits into smaller, manageable units called frames.',
        blocks: [
          { type: 'points', title: 'It helps the receiver identify', items: ['Where a frame starts.', 'Where a frame ends.', 'Which bits belong to a particular frame.'] },
          {
            type: 'cards',
            title: 'Methods',
            items: [
              { title: 'Character Count', text: 'A field in the header specifies the total number of characters (bytes) in the frame. The receiver reads this count to determine where the frame ends.' },
              { title: 'Byte Stuffing (Character Stuffing)', text: 'Special bytes are used to mark the beginning and end of a frame.' },
              { title: 'Bit Stuffing', text: 'Bit stuffing is similar to byte stuffing, but it works at the bit level. A special bit pattern is used to identify frame boundaries.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is a MAC address? How is it different from an IP address?',
      level: 'EASY', pro: false, asked: 29, companies: ['Tech Mahindra', 'Zoho', 'Salesforce', 'HCL', 'Paytm', 'Amazon'],
      answer: {
        summary: '',
        blocks: [
          {
            type: 'compare',
            left: { title: 'MAC address', items: ['MAC (Media Access Control) address is a unique hardware address. It operates at Data Link Layer (Layer 2) and is used to identify a device within a local network.'] },
            right: { title: 'IP address', items: ['An IP address is a logical address assigned to a device on a network to identify it and enable communication between different networks. It operates at the Network Layer (Layer 3) of the OSI model.'] },
          },
        ],
      },
    },
    {
      title: 'What are multiple access protocols?',
      level: 'EASY', pro: false, asked: 44, companies: ['Zoho', 'Cisco', 'Deloitte', 'PayPal', 'Netflix', 'Microsoft', 'Wipro', 'Salesforce', 'Apple', 'Intel'],
      answer: {
        summary: '',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'ALOHA', text: 'ALOHA is a random access protocol used in computer networks that allows multiple devices to transmit data over a shared communication channel.' },
              { title: 'Slotted ALOHA', text: 'Slotted ALOHA is a random access protocol used in computer networks in which time is divided into equal-sized slots, and devices are allowed to transmit data only at the beginning of a time slot.' },
            ],
          },
        ],
      },
    },
    {
      title: 'Hub vs switch vs bridge?',
      level: 'EASY', pro: false, asked: 46, companies: ['Accenture', 'Uber', 'Samsung', 'Oracle', 'Akamai', 'Google', 'Wipro'],
      answer: {
        summary: 'Hub, Switch and Bridge are networking devices used to connect computers in a network.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Hub', text: 'A Hub is a basic networking device that connects multiple computers in a network. Works at Layer 1 (Physical Layer) of the OSI model.' },
              { title: 'Switch', text: 'A Switch connects multiple devices in a LAN. Works primarily at Layer 2 (Data Link Layer).' },
              { title: 'Bridge', text: 'A Bridge connects two or more LAN segments. Works at Layer 2 (Data Link Layer).' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is IP addressing?',
      level: 'EASY', pro: false, asked: 47, companies: ['Oracle', 'Akamai', 'TCS', 'Dell', 'Amazon', 'Atlassian', 'Capgemini', 'Ericsson', 'PayPal', 'Netflix'],
      answer: {
        summary: 'IP Addressing is a logical addressing system used to identify devices on a network and enable communication between them.',
        blocks: [
          {
            type: 'cards',
            title: 'Types of IP addresses',
            items: [
              { title: 'IPv4 (Internet Protocol Version 4)', text: 'Uses 32-bit addresses. Written in dotted decimal notation.' },
              { title: 'IPv6 (Internet Protocol Version 6)', text: 'Uses 128-bit addresses. Written in hexadecimal notation.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is subnetting? Subnet mask?',
      level: 'EASY', pro: false, asked: 57, companies: ['Tech Mahindra', 'Cognizant', 'VMware', 'Wipro', 'Dell', 'Ericsson', 'Amazon'],
      answer: {
        summary: 'Subnetting is the process of dividing a large network into smaller logical networks called subnets.',
        blocks: [
          { type: 'tip', text: 'It helps manage IP addresses efficiently and improve network performance.' },
          {
            type: 'points',
            title: 'A Subnet Mask is a 32-bit number used to divide an IPv4 address into two parts:',
            items: ['Network portion: Identifies the network.', 'Host portion: Identifies a particular device within that network.'],
          },
        ],
      },
    },
    {
      title: 'What is IPv6? Why is it needed?',
      level: 'EASY', pro: true, asked: 34, companies: ['Amazon', 'Microsoft', 'Intel', 'Adobe', 'Meta', 'Flipkart', 'VMware', 'HCL', 'Samsung'],
      answer: {
        summary: 'IPv6 (Internet Protocol Version 6) is the latest version of the Internet Protocol.',
        blocks: [
          {
            type: 'points',
            title: 'About IPv6',
            items: [
              'IPv6 was developed to overcome the limitations of IPv4, especially the shortage of available IP addresses.',
              'An IPv6 address consists of 32 bits, divided into 8 groups of 16 bits each, separated by colons (:).',
            ],
          },
          {
            type: 'points',
            title: 'Why is IPv6 needed?',
            items: [
              'IPv4 supports approximately 4.3 billion unique addresses, which are insufficient for billions of devices.',
              'IPv6 supports automatic IP address configuration which reduces the manual configuration..',
            ],
          },
        ],
      },
    },
    {
      title: 'What is IPv4?',
      level: 'EASY', pro: false, asked: 19, companies: ['Apple', 'VMware', 'Ericsson', 'Nokia', 'Paytm', 'Infosys', 'Intel', 'Dell', 'Adobe', 'Flipkart'],
      answer: {
        summary: 'IPv4 (Internet Protocol Version 4) is the fourth version of the Internet Protocol used to identify devices on a network and enable communication between them.',
        blocks: [
          {
            type: 'points',
            title: 'IPv4 Address Format',
            items: [
              'An IPv4 address consists of 32 bits divided into four octets.',
              'Total bits = 32',
              'Each octet = 8 bits',
              'Each octet ranges from 0 to 255.',
              'Total possible addresses = 2^32 ≈ 4.3 billion.',
            ],
          },
          { type: 'points', title: 'Advantages of IPv4', items: ['Simple and widely supported.', 'Compatible with almost all networking devices.'] },
          { type: 'points', title: 'Limitations of IPv4', items: ['Limited address space (approximately 4.3 billion).'] },
        ],
      },
    },
    {
      title: 'What is fragmentation?',
      level: 'EASY', pro: false, asked: 54, companies: ['Tech Mahindra', 'Akamai', 'Ericsson', 'Intel', 'Broadcom', 'Uber', 'Atlassian', 'Apple', 'Microsoft', 'Juniper'],
      answer: {
        summary: 'Fragmentation is the process of dividing a large IP packet into smaller pieces (fragments) so that they can travel through a network that has a smaller Maximum Transmission Unit (MTU).',
        blocks: [
          {
            type: 'steps',
            title: 'How Does Fragmentation Work?',
            items: [
              { title: '1', text: 'The sender creates a large IP packet.' },
              { title: '2', text: 'The packet is divided into smaller fragments.' },
              { title: '3', text: 'Each fragment travels independently through the network.' },
              { title: '4', text: 'The destination reassembles the fragments into the original packet.' },
            ],
          },
        ],
      },
    },
    {
      title: 'Explain routing vs forwarding.',
      level: 'EASY', pro: false, asked: 17, companies: ['Qualcomm', 'Amazon', 'Broadcom', 'Nokia', 'Microsoft', 'VMware', 'Capgemini', 'Dell'],
      answer: {
        summary: 'Routing and Forwarding are two important functions of the Network Layer (Layer 3) in the OSI model.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Routing', items: ['Routing is the process of finding the best path for data packets to travel from the source network to the destination network.'] },
            right: { title: 'Forwarding', items: ['Forwarding is the process of moving each data packet from an incoming port to the right outgoing port based on the forwarding table.'] },
          },
        ],
      },
    },
    {
      title: 'Static vs dynamic routing?',
      level: 'EASY', pro: true, asked: 60, companies: ['Oracle', 'Ericsson', 'Cisco', 'Wipro', 'Microsoft', 'HCL'],
      answer: {
        summary: '',
        blocks: [
          {
            type: 'compare',
            left: {
              title: 'Static Routing',
              items: [
                "Static Routing is a routing method in which network administrators manually configure routes in the router's routing table.",
                'The router does not automatically discover or update routes when the network conditions change.',
              ],
            },
            right: { title: 'Dynamic Routing', items: ['Dynamic Routing is a routing method in which router automatically update routing information.'] },
          },
        ],
      },
    },
    {
      title: 'What is a port number?',
      level: 'EASY', pro: false, asked: 6, companies: ['Netflix', 'Dell', 'Qualcomm', 'Microsoft', 'Adobe', 'Zoho', 'Amazon'],
      answer: {
        summary: 'A Port Number is a 16-bit logical number used to identify a specific application running on a device.',
        blocks: [
          {
            type: 'points',
            title: 'Why Are Port Numbers Needed?',
            items: ['A single computer can run multiple applications.', 'Port numbers help the operating system deliver incoming data to the correct application.'],
          },
          { type: 'tip', text: 'Ex: HTTP, HTTPS, FTP, DNS, SMTP,' },
        ],
      },
    },
    {
      title: 'What is a socket?',
      level: 'EASY', pro: true, asked: 12, companies: ['Broadcom', 'Wipro', 'Paytm', 'VMware', 'Ericsson', 'Amazon'],
      answer: {
        summary: 'A Socket is an endpoint of communication between two devices over a network.',
        blocks: [{ type: 'tip', text: 'It allows applications to send and receive data using protocols like TCP and UDP.' }],
      },
    },
    {
      title: 'TCP (Transmission Control Protocol)',
      level: 'EASY', pro: false, asked: 39, companies: ['TCS', 'Google', 'Samsung', 'Paytm', 'Qualcomm', 'Juniper', 'Broadcom', 'Akamai', 'HCL', 'Infosys'],
      answer: {
        summary: 'TCP is a connection-oriented protocol that provides reliable data transmission between devices.',
        blocks: [
          { type: 'tip', text: 'Before sending data, TCP establishes a connection between the sender and receiver using a three-way handshake.' },
          { type: 'points', title: 'Key features', items: ['Connection-oriented communication.', 'Reliable data delivery.', 'Ensures packets arrive in the correct order.', 'Retransmits lost packets.'] },
          {
            type: 'points',
            title: 'How TCP Works',
            items: [
              'TCP uses a three-way handshake to establish a connection.',
              'Before transmitting data, TCP establishes a connection between the client and server using a three-way handshake.',
              'After establishing the connection, TCP starts transferring data.',
            ],
          },
        ],
      },
    },
    {
      title: 'UDP (User Datagram Protocol)',
      level: 'EASY', pro: true, asked: 24, companies: ['Tech Mahindra', 'Deloitte', 'Zoho', 'Dell', 'Intel', 'Infosys'],
      answer: {
        summary: 'UDP is a connectionless protocol that sends data without establishing a connection.',
        blocks: [
          { type: 'tip', text: 'It does not guarantee packet delivery, ordering or retransmission.' },
          { type: 'points', title: 'Key features', items: ['Connectionless communication.', 'No delivery guarantee.', 'No retransmission.'] },
          {
            type: 'points',
            title: 'How UDP Works',
            items: [
              'UDP does not establish a connection before transmitting data.',
              'Sender sends datagrams directly.',
              'Receiver receives whatever datagrams arrive.',
              'No built-in acknowledgement or retransmission.',
              'Lost packets are not automatically recovered by UDP.',
            ],
          },
        ],
      },
    },
    {
      title: 'Explain TCP congestion control.',
      level: 'EASY', pro: false, asked: 59, companies: ['Netflix', 'Amazon', 'IBM', 'Paytm', 'Tech Mahindra', 'Meta'],
      answer: {
        summary: 'TCP Congestion Control is a mechanism used by TCP to prevent too much data from entering the network at once.',
        blocks: [
          { type: 'tip', text: 'It helps avoid network congestion, packet loss, excessive delays and reduced network performance.' },
          {
            type: 'cards',
            title: 'Four phases of TCP Congestion Control',
            items: [
              { title: 'Slow Start', text: 'TCP starts with a small congestion window. For every ACK received, the congestion window increases.' },
              { title: 'Congestion Avoidance', text: 'Once cwnd reaches ssthresh, TCP switches to congestion avoidance. It increases the window slowly.' },
              { title: 'Fast Retransmit: Detect packet loss', text: 'TCP receives three duplicate ACKs. It assumes a segment has been lost. It retransmits the missing segment immediately.' },
              { title: 'Fast Recovery', text: 'Recover without restarting' },
            ],
          },
        ],
      },
    },
    {
      title: 'HTTP',
      level: 'EASY', pro: false, asked: 7, companies: ['Cisco', 'Google', 'HCL', 'Samsung', 'Infosys', 'Tech Mahindra', 'Deloitte'],
      answer: {
        summary: 'HTTP (HyperText Transfer Protocol) is an application-layer protocol used for communication between a client and a server over a network.',
        blocks: [
          {
            type: 'points',
            title: 'Overview',
            items: [
              'It defines how data is requested, transmitted and received between web browsers, applications and web servers.',
              'HTTP methods define the type of operation a client wants to perform on a resource on a web server.',
            ],
          },
          {
            type: 'cards',
            title: 'Method | Purpose | Example',
            items: [
              { title: 'GET', text: 'Retrieve data | Get user details' },
              { title: 'POST', text: 'Create new data | Register a user' },
              { title: 'PUT', text: 'Completely update existing data | Update entire user profile' },
              { title: 'PATCH', text: 'Partially update data | Update only username' },
              { title: 'DELETE', text: 'Delete data | Delete a user' },
            ],
          },
          {
            type: 'points',
            title: 'How HTTP Works',
            items: [
              'HTTP follows a Client-Server Request-Response Model.',
              'Client: A browser or application sends an HTTP request.',
              'Server: Receives and processes the request.',
              'Processing: Server performs the required operation.',
              'Response: Server sends an HTTP response.',
              'Client: Displays or processes the received data.',
            ],
          },
          {
            type: 'points',
            title: 'Features of HTTP',
            items: [
              'Application Layer Protocol: Works at the application layer of the TCP/IP model.',
              'Client-Server Architecture: Communication happens between clients and servers.',
              'Stateless Protocol: Each request is independent; HTTP does not inherently remember previous requests.',
            ],
          },
        ],
      },
    },
    {
      title: 'What is HTTPS? How does it work?',
      level: 'EASY', pro: false, asked: 35, companies: ['Google', 'Dell', 'Nokia', 'Samsung', 'HCL', 'Akamai', 'Wipro', 'IBM', 'Intel'],
      answer: {
        summary: 'HTTPS (HyperText Transfer Protocol Secure) is the secure version of HTTP.',
        blocks: [
          {
            type: 'points',
            title: 'Overview',
            items: [
              'It is used for communication between a client (browser) and a server over a network.',
              'HTTPS uses TLS (Transport Layer Security) to encrypt communication and protect data from unauthorized access, modification, and interception.',
            ],
          },
          {
            type: 'points',
            title: 'Why Do We Need HTTPS?',
            items: [
              'HTTP sends data without encryption by default.',
              'This means attackers on an untrusted network may be able to read or modify the transmitted information.',
              'HTTPS solves three major security problems:',
              'Encryption: Protects data from being read by unauthorized people.',
              "Authentication: Verifies the server's identity using a digital certificate.",
              'Data Integrity: Ensures data is not modified during transmission without detection.',
            ],
          },
          { type: 'points', title: 'How Does HTTPS Work?', items: ['HTTPS uses TLS to establish a secure connection between the client and server.'] },
        ],
      },
    },
    {
      title: 'What are cookies and sessions?',
      level: 'EASY', pro: true, asked: 7, companies: ['Adobe', 'Intel', 'VMware', 'Infosys', 'IBM', 'TCS', 'Paytm'],
      answer: {
        summary: '',
        blocks: [
          {
            type: 'points',
            title: 'Cookies',
            items: [
              "A cookie is a small piece of data stored in the user's browser by a website.",
              'The browser automatically sends applicable cookies with subsequent HTTP requests to the same website.',
            ],
          },
          {
            type: 'points',
            title: 'How Cookies Work',
            items: [
              'User visits a website.',
              'Server sends an HTTP response containing a Cookie header.',
              'Browser stores the cookie.',
              'Server reads the cookie and uses it to identify the request.',
            ],
          },
          {
            type: 'points',
            title: 'Sessions',
            items: [
              "A session is a mechanism used by a server to maintain information about a particular user's interaction with an application across multiple requests.",
              'Usually, the server stores session data and gives the browser a unique session ID.',
              'The browser sends that session ID with subsequent requests, allowing the server to retrieve the associated session information.',
            ],
          },
          {
            type: 'points',
            title: 'How Sessions Work',
            items: [
              'User logs in to a website.',
              'Server verifies the username and password.',
              'Server creates a session and stores user information.',
              'Server generates a unique session ID.',
              'Server sends the session ID to the browser, usually through a cookie.',
              'Browser sends the session ID with subsequent requests.',
              'Server identifies the user using the session ID and retrieves session data.',
            ],
          },
        ],
      },
    },
    {
      title: 'What is DNS?',
      level: 'EASY', pro: false, asked: 36, companies: ['Salesforce', 'Netflix', 'Wipro', 'Zoho', 'Samsung', 'Atlassian', 'Cognizant', 'Cisco'],
      answer: {
        summary: 'DNS (Domain Name System) is a system that translates human-readable domain names into IP addresses that computers use to identify and communicate with servers.',
        blocks: [
          {
            type: 'points',
            title: 'Why Do We Need DNS?',
            items: [
              'Computers communicate using IP addresses, but remembering IP addresses for every website is difficult.',
              'DNS solves this problem by allowing users to access websites using easy-to-remember domain names.',
            ],
          },
        ],
      },
    },
    {
      title: 'What is a proxy server? Forward vs reverse proxy?',
      level: 'EASY', pro: true, asked: 11, companies: ['Google', 'Microsoft', 'IBM', 'Samsung', 'Ericsson', 'Netflix'],
      answer: {
        summary: 'A proxy server is an intermediary server that sits between a client and another server. It receives requests from the client and forwards them to the destination server.',
        blocks: [
          { type: 'tip', text: 'Instead of communicating directly with the destination server, the client communicates through the proxy.' },
          {
            type: 'steps',
            title: 'How Does a Proxy Server Work?',
            items: [
              { title: '1', text: 'Client sends a request to the proxy server.' },
              { title: '2', text: 'Proxy receives the request.' },
              { title: '3', text: 'Proxy forwards the request to the destination server.' },
              { title: '4', text: 'Destination server processes the request.' },
              { title: '5', text: 'Response returns through the proxy.' },
              { title: '6', text: 'Proxy forwards the response to the client.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is a CDN (Content Delivery Network) ?',
      level: 'EASY', pro: true, asked: 58, companies: ['Akamai', 'PayPal', 'Wipro', 'Samsung', 'Amazon', 'Qualcomm', 'Uber'],
      answer: {
        summary: 'CDN is a geographically distributed network of servers that delivers website content to users from a server located closer to their location.',
        blocks: [{ type: 'tip', text: 'Its main purpose is to reduce latency, improve website loading speed and handle large amounts of traffic.' }],
      },
    },
    {
      title: 'What are the CIA triad ?',
      level: 'EASY', pro: true, asked: 33, companies: ['Cognizant', 'Meta', 'VMware', 'Uber', 'Amazon', 'Tech Mahindra', 'Qualcomm', 'IBM', 'Flipkart', 'Samsung'],
      answer: {
        summary: 'The CIA Triad is a fundamental model in cybersecurity that defines the three core principles used to protect information and systems.',
        blocks: [
          {
            type: 'cards',
            title: 'CIA stands for',
            items: [
              { title: 'Confidentiality', text: 'It ensures that sensitive information is accessible only to authorized users.' },
              { title: 'Integrity', text: 'It ensures that data remains accurate and  consistent during storage or transmission.' },
              { title: 'Availability', text: 'It ensures that information are accessible to authorized users whenever they are needed. It protects against downtime and service disruptions.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is a firewall?',
      level: 'EASY', pro: true, asked: 36, companies: ['Intel', 'Capgemini', 'Infosys', 'Deloitte', 'Oracle', 'Wipro', 'Apple', 'Meta', 'Cognizant', 'Zoho'],
      answer: {
        summary: 'A Firewall is a network security system that monitors and controls incoming and outgoing network traffic based on security rules.',
        blocks: [{ type: 'tip', text: 'It acts as a barrier between a trusted network and an untrusted network to prevent unauthorized access.' }],
      },
    },
    {
      title: 'What is a VPN?',
      level: 'EASY', pro: false, asked: 41, companies: ['Wipro', 'Cognizant', 'Accenture', 'VMware', 'Capgemini', 'Ericsson'],
      answer: {
        summary: 'A VPN is a technology that creates a secure, encrypted connection over the internet between our device and a VPN server.',
        blocks: [
          { type: 'tip', text: 'It protects our internet traffic from being easily intercepted and can hide our original IP address from the websites we visit.' },
          {
            type: 'points',
            title: 'What are the advantages of a VPN?',
            items: [
              'Privacy: Hides your original public IP address from destination websites.',
              'Encryption: Protects traffic between your device and the VPN server.',
              'Public Wi-Fi security: Reduces the risk of traffic interception on untrusted networks.',
              'Remote access: Allows employees to securely access company resources remotely.',
              "Location masking: Makes websites see the VPN server's location rather than our actual public IP location.",
            ],
          },
        ],
      },
    },
    {
      title: 'What are DoS and DDoS attacks? How do you mitigate them?',
      level: 'EASY', pro: true, asked: 54, companies: ['Wipro', 'HCL', 'Juniper', 'Ericsson', 'Broadcom', 'Flipkart'],
      answer: {
        summary: 'DoS (Denial of Service) is an attack in which a single source attempts to overwhelm a target system with excessive requests or malicious traffic.',
        blocks: [
          {
            type: 'steps',
            title: 'How it works',
            items: [
              { title: '1', text: 'An attacker sends a large number of requests to a server.' },
              { title: '2', text: 'The server consumes its resources processing those requests.' },
              { title: '3', text: 'CPU, memory, bandwidth, or connection capacity becomes exhausted.' },
              { title: '4', text: 'Legitimate users cannot access the service.' },
            ],
          },
          {
            type: 'points',
            title: 'DDoS',
            items: [
              'DDoS (Distributed Denial of Service) is an attack in which multiple compromised devices simultaneously send excessive traffic or requests to a target server.',
              'These compromised devices are commonly part of a botnet.',
            ],
          },
          {
            type: 'steps',
            title: 'How it works',
            items: [
              { title: '1', text: 'An attacker compromises multiple devices.' },
              { title: '2', text: 'These devices become part of a botnet.' },
              { title: '3', text: 'The attacker coordinates traffic from these devices.' },
              { title: '4', text: 'The target server receives overwhelming traffic from multiple sources.' },
              { title: '5', text: 'The server becomes slow or unavailable to legitimate users.' },
            ],
          },
          {
            type: 'points',
            title: 'How do you mitigate DoS and DDoS attacks?',
            items: [
              'Rate Limiting: Restricts the number of requests a client can make within a specific time period.',
              'Firewall: Configure firewall rules to filter suspicious traffic and block unauthorized connections.',
              'Load Balancing: Distributes incoming traffic across multiple servers instead of allowing one server to handle everything.',
              'Auto Scaling: Automatically increases server capacity when traffic increases.',
            ],
          },
        ],
      },
    },
    {
      title: 'What happens when you type a URL in the browser?',
      level: 'EASY', pro: false, asked: 10, companies: ['Google', 'Zoho', 'Adobe', 'Ericsson', 'Cisco', 'Microsoft', 'HCL', 'Flipkart'],
      answer: {
        summary: 'When we type a URL  into a browser, several steps happen behind the scenes to retrieve and display the requested webpage.',
        blocks: [
          {
            type: 'points',
            title: 'Overview',
            items: [
              'This process involves DNS, TCP/IP, TLS, HTTP/HTTPS and servers.',
              'URL Parsing: When you enter a URL, the browser first parses it into different components. The browser identifies where and how to access the requested resource.',
            ],
          },
          {
            type: 'cards',
            title: 'Component | Value | Meaning',
            items: [
              { title: 'Protocol', text: 'https | Communication protocol' },
              { title: 'Domain', text: 'www.example.com | Website address' },
              { title: 'Path', text: '/products | Requested resource' },
              { title: 'Query parameter', text: 'id=10 | Additional information' },
            ],
          },
          {
            type: 'points',
            title: 'Next steps',
            items: [
              'Browser Cache Check: Before making a network request, the browser may check whether it already has the required resources stored locally.',
              'DNS Lookup: DNS (Domain Name System) translates a human-readable domain name into an IP address. Once the IP address is resolved, the browser knows where to send the request.',
              'Establishing a TCP Connection: After obtaining the server IP address, the browser establishes a TCP connection with the server',
              'TLS Handshake (HTTPS): If the website uses HTTPS, the browser establishes a secure connection using TLS (Transport Layer Security). Why is TLS important?',
              'Encryption: Protects data from being read by unauthorized parties.',
              "Authentication: Verifies the server's identity.",
              'Integrity: Detects unauthorized modification of transmitted data.',
              'Once the connection is ready, the browser sends an HTTP request to the server.',
              'The web server receives the HTTP request and processes it.',
              'The server sends an HTTP response back to the browser.',
              'Finally, the browser processes the received HTML, CSS and JavaScript to display the webpage.',
            ],
          },
        ],
      },
    },
    {
      title: 'How DNS works',
      level: 'EASY', pro: false, asked: 58, companies: ['Apple', 'Wipro', 'Adobe', 'Ericsson', 'Intel', 'Deloitte', 'VMware', 'Broadcom', 'TCS'],
      answer: {
        summary: 'We type www.example.com into your browser.',
        blocks: [
          {
            type: 'points',
            title: 'Resolution flow',
            items: [
              'The browser checks whether it already knows the IP address.',
              "If the browser doesn't have the IP address, the operating system checks its DNS cache.",
              "If the IP address isn't cached, the request goes to a recursive DNS resolver, usually provided by your ISP or a public DNS provider.",
              'The resolver queries a root DNS server.',
              'The root server directs the resolver to the appropriate Top-Level Domain (TLD) DNS servers.',
              'The TLD server handles domain extensions such as:',
              '.com',
              '.org',
              '.in',
              "It directs the resolver to the domain's authoritative DNS server.",
              'The authoritative DNS server contains the actual DNS records for the domain. It returns the requested IP address.',
              "The resolver returns the IP address to the client and caches the result according to its TTL. The browser can now connect to the website's server.",
            ],
          },
        ],
      },
    },
    {
      title: 'Hub vs switch vs router',
      level: 'EASY', pro: false, asked: 59, companies: ['IBM', 'Amazon', 'HCL', 'Capgemini', 'Nokia', 'TCS', 'Atlassian', 'Microsoft', 'Deloitte'],
      answer: {
        summary: '',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Hub', text: 'A Hub is a basic networking device that connects multiple computers within a network.' },
              { title: 'Switch', text: 'A Switch is a networking device that connects multiple devices within a Local Area Network (LAN).' },
              { title: 'Router', text: 'A Router is a networking device that connects different networks and forwards packets between them using IP addresses.' },
            ],
          },
        ],
      },
    },
    {
      title: 'TCP congestion control',
      level: 'EASY', pro: true, asked: 17, companies: ['Deloitte', 'Amazon', 'Uber', 'Capgemini', 'Oracle', 'Adobe', 'Zoho', 'Intel', 'Akamai', 'PayPal'],
      answer: {
        summary: 'TCP Congestion Control is a mechanism used by TCP (Transmission Control Protocol) to prevent network congestion by controlling how much data a sender transmits into the network.',
        blocks: [
          { type: 'tip', text: 'Its main goal is to avoid overwhelming the network while maintaining efficient data transmission.' },
          {
            type: 'cards',
            title: 'The four commonly taught mechanisms are',
            items: [
              { title: 'Slow Start', text: 'Slow Start increases the congestion window exponentially. Initially, TCP starts with a small congestion window. As acknowledgements arrive, the congestion window grows.' },
              { title: 'Congestion Avoidance', text: 'When cwnd reaches the slow start threshold, Instead of increasing exponentially, TCP increases the congestion window approximately linearly.' },
              { title: 'Fast Retransmit', text: 'Fast Retransmit is a mechanism that allows TCP to retransmit a lost packet without waiting for the retransmission timeout.' },
              { title: 'Fast Recovery', text: 'Fast Recovery helps TCP continue transmitting data after detecting packet loss without returning completely to Slow Start.' },
            ],
          },
        ],
      },
    },
  ],
};