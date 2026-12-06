// Topic: Computer Networks (Core category). Copy this file to add another topic, then import it in ../question-data.js
// Question format: see the template at the top of ../question-data.js

export const computerNetworks = {
  name: 'Computer Networks',
  slug: 'computer-networks',
  questions: [
    {
      title: 'What is a computer network? What are its types?',
      level: 'EASY',
      asked: 41,
      companies: ['TCS', 'Infosys', 'Wipro', 'Accenture'],
      answer: {
        summary: 'A network is two or more connected devices sharing data, files and resources. Types differ by the area they cover.',
        blocks: [
          {
            type: 'cards',
            title: 'Types of networks',
            items: [
              { title: 'PAN', text: 'Personal Area Network. Within about 10 m: earbuds, smartwatch or mouse paired over Bluetooth or USB.' },
              { title: 'LAN', text: 'Local Area Network. A home, room, school or office building, over Ethernet or Wi-Fi.' },
              { title: 'MAN', text: 'Metropolitan Area Network. A city, roughly 5–50 km, linking several LANs, usually over fibre.' },
              { title: 'WAN', text: 'Wide Area Network. Covers a large geographical area. The public internet is the biggest WAN.' },
            ],
          },
          {
            type: 'points',
            title: 'Common uses',
            items: ['Internet and web access', 'Sharing printers, storage and files', 'Remote work, video calls, online classrooms', 'Smart home and IoT devices'],
          },
        ],
      },
    },
    {
      title: 'Explain network topologies with pros and cons.',
      level: 'EASY',
      asked: 33,
      companies: ['Cisco', 'TCS', 'Infosys', 'Dell'],
      answer: {
        summary: 'Topology is the physical or logical layout of devices. Each layout trades cost, scalability and fault tolerance.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Point-to-point', text: 'Two devices on one dedicated link. Simple, low latency, secure; does not scale. E.g. two routers.' },
              { title: 'Star', text: 'All devices connect to a hub or switch. Easy to add or troubleshoot, one bad cable does not drop the rest; hub failure kills everything. Home and office LANs.' },
              { title: 'Bus', text: 'One shared main cable. Cheap and quick; a cable break downs the network, collisions grow with devices. Legacy setups.' },
              { title: 'Ring', text: 'Closed loop, each node linked to two neighbours. Predictable flow, no hub; one break or failed node disrupts the loop.' },
              { title: 'Mesh', text: 'Partial or full interconnection. Best fault tolerance, traffic reroutes; expensive and complex. Data centres.' },
              { title: 'Tree', text: 'Parent–child hierarchy (star-bus). Scales by adding branches; root failure takes down branches. Campuses.' },
              { title: 'Hybrid', text: 'Mix of two or more topologies. Flexible; complex and costly to manage. Enterprises and universities.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the OSI model? Explain all 7 layers and their functions.',
      level: 'MEDIUM',
      pro: true,
      asked: 63,
      companies: ['Cisco', 'Juniper Networks', 'Amazon', 'Google'],
      answer: {
        summary: 'OSI is ISO’s conceptual model that splits communication into 7 layers. Data goes down Layer 7 to 1 when sending, and up 1 to 7 when receiving.',
        blocks: [
          {
            type: 'steps',
            title: 'Layers (top to bottom)',
            items: [
              { title: '7 Application', text: 'Network services for software: HTTP/HTTPS, FTP, SMTP, DNS' },
              { title: '6 Presentation', text: 'Translates, encrypts and compresses data (SSL/TLS, JPEG)' },
              { title: '5 Session', text: 'Opens, manages and closes sessions between applications' },
              { title: '4 Transport', text: 'End-to-end delivery: segmentation, flow control, error recovery (TCP, UDP)' },
              { title: '3 Network', text: 'Logical addressing (IPv4/IPv6) and routing across networks (IP, ICMP, OSPF)' },
              { title: '2 Data Link', text: 'Node-to-node delivery on a LAN: MAC addresses, framing, error detection (Ethernet, Wi-Fi)' },
              { title: '1 Physical', text: 'Raw bits over cables, fibre or radio; topology and transmission mode' },
            ],
          },
          { type: 'tip', text: 'Physical layer transmission modes: simplex, half-duplex, full-duplex.' },
        ],
      },
    },
    {
      title: 'What is the TCP/IP model? How does it differ from OSI?',
      level: 'EASY',
      pro: true,
      asked: 77,
      companies: ['Cisco', 'Palo Alto Networks', 'Amazon', 'Microsoft'],
      answer: {
        summary: 'TCP/IP is the practical 4-layer model the internet runs on. OSI is the 7-layer reference model used for learning.',
        blocks: [
          {
            type: 'steps',
            title: 'TCP/IP layers',
            items: [
              { title: 'Application', text: 'HTTP, HTTPS, FTP, DNS, SMTP' },
              { title: 'Transport', text: 'TCP (reliable) and UDP (fast, no guarantee)' },
              { title: 'Internet', text: 'IP addressing and routing: IPv4, IPv6, ICMP, ARP' },
              { title: 'Network Access', text: 'Physical + Data Link: MAC addressing, Ethernet, Wi-Fi' },
            ],
          },
          {
            type: 'compare',
            left: { title: 'TCP/IP', items: ['4 layers', 'Developed by DARPA', 'Practical model used in real networks', 'Session and Presentation are part of Application', 'Physical and Data Link combined'] },
            right: { title: 'OSI', items: ['7 layers', 'Developed by ISO', 'Reference model for learning', 'Session and Presentation are separate layers', 'Physical and Data Link are separate'] },
          },
        ],
      },
    },
    {
      title: 'Why was a layered architecture chosen?',
      level: 'EASY',
      pro: true,
      asked: 45,
      companies: ['Cisco', 'Arista Networks', 'Microsoft', 'Amazon'],
      answer: {
        summary: 'Layering splits a complex job into small parts. Each layer does one function and talks only to the layers directly above and below.',
        blocks: [
          {
            type: 'points',
            title: 'Key points',
            items: [
              'Divides communication into smaller, manageable parts',
              'Each layer has a specific function',
              'Each layer interacts only with the layers above and below it',
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between a protocol and a standard?',
      level: 'EASY',
      asked: 39,
      companies: ['Cisco', 'Qualcomm', 'Nokia', 'Ericsson'],
      answer: {
        summary: 'A protocol is the set of rules for communication; a standard is the agreed specification that keeps technologies compatible.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Protocol', items: ['A set of rules', 'Defines how devices communicate'] },
            right: { title: 'Standard', items: ['An agreed-upon specification or guideline', 'Ensures devices and technologies work consistently and are compatible'] },
          },
        ],
      },
    },
    {
      title: 'What is the difference between connection-oriented and connectionless services?',
      level: 'EASY',
      asked: 58,
      companies: ['Amazon', 'Google', 'Cisco', 'Cloudflare'],
      answer: {
        summary: 'Connection-oriented (TCP) sets up a connection first for reliable, ordered delivery. Connectionless (UDP) just sends, faster but with no guarantees.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Connection-oriented (TCP)', items: ['Connection set up before data', 'Reliable and ordered delivery', 'Acknowledgments and retransmission', 'Setup, transfer, then termination'] },
            right: { title: 'Connectionless (UDP)', items: ['No connection setup', 'Faster, less overhead', 'No guaranteed delivery or ordering', 'Each packet handled independently'] },
          },
          {
            type: 'steps',
            title: 'TCP three-way handshake',
            items: [
              { title: 'SYN', text: 'Client asks for a connection and sends its initial sequence number' },
              { title: 'SYN-ACK', text: 'Server acknowledges and sends its own sequence number' },
              { title: 'ACK', text: 'Client acknowledges the server’s sequence number' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between circuit switching, packet switching and message switching?',
      level: 'MEDIUM',
      asked: 44,
      companies: ['Cisco', 'Juniper Networks', 'Nokia', 'Airtel'],
      answer: {
        summary: 'Circuit switching reserves a path, packet switching sends independent packets, message switching stores and forwards whole messages.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Circuit switching', text: 'A dedicated path is set up before communication and stays reserved for the whole session.' },
              { title: 'Packet switching', text: 'Data is split into packets sent independently, maybe over different routes, and reassembled at the receiver. E.g. the internet, email, browsing.' },
              { title: 'Message switching', text: 'Whole message is sent as one unit with no dedicated path. Each node stores it, then forwards it (store-and-forward).' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is client-server vs peer-to-peer architecture?',
      level: 'MEDIUM',
      asked: 67,
      companies: ['Amazon', 'Microsoft', 'Google', 'Meta'],
      answer: {
        summary: 'Client-server centralizes services on a server; peer-to-peer lets every device act as both client and server.',
        blocks: [
          {
            type: 'compare',
            left: { title: 'Client-server', items: ['Servers provide services to many clients', 'Client requests; server processes and responds', 'Server manages data, authentication and resources', 'Flow: request → process → display result'] },
            right: { title: 'Peer-to-peer', items: ['Devices communicate and share directly', 'No central server required', 'Each peer is both client and server', 'Shares files, storage and processing power'] },
          },
        ],
      },
    },
    {
      title: 'What are simplex, half-duplex and full-duplex communication?',
      level: 'EASY',
      asked: 35,
      companies: ['Cisco', 'Qualcomm', 'Broadcom', 'Intel'],
      answer: {
        summary: 'They describe the direction of communication: one way, both ways in turns, or both ways at once.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Simplex', text: 'One direction only; the receiver cannot reply. E.g. keyboard → computer.' },
              { title: 'Half-duplex', text: 'Both directions, but only one transmits at a time. E.g. walkie-talkie.' },
              { title: 'Full-duplex', text: 'Both directions simultaneously. E.g. telephone call.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is the difference between unicast, multicast, broadcast and anycast?',
      level: 'EASY',
      asked: 40,
      companies: [],
      answer: {
        summary: 'They differ by who receives the data: one device, a chosen group, everyone, or the nearest of a group.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Unicast', text: 'One-to-one: one sender to one specific receiver.' },
              { title: 'Multicast', text: 'One-to-many selected: only devices that joined the group receive it.' },
              { title: 'Broadcast', text: 'One-to-all: every device in the broadcast domain receives it.' },
              { title: 'Anycast', text: 'One-to-nearest: devices share one anycast IP address and the data goes to the nearest of them.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What are attenuation, noise and distortion?',
      level: 'EASY',
      asked: 30,
      companies: ['Qualcomm', 'Nokia', 'Ericsson', 'Cisco'],
      answer: {
        summary: 'Three ways a signal degrades in transmission: it weakens, gets interfered with, or changes shape.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Attenuation', text: 'Loss of signal strength with distance through the medium.' },
              { title: 'Noise', text: 'Unwanted internal or external signal that interferes with the original.' },
              { title: 'Distortion', text: 'Change in the shape or form of the original signal.' },
            ],
          },
        ],
      },
    },
    {
      title: 'What is multiplexing? (FDM, TDM, WDM)',
      level: 'EASY',
      asked: 32,
      companies: ['Qualcomm', 'Nokia', 'Ericsson', 'Cisco'],
      answer: {
        summary: 'Multiplexing lets multiple signals share one channel. A MUX combines them and a DEMUX separates them at the other end.',
        blocks: [
          {
            type: 'steps',
            title: 'How it works',
            items: [
              { title: 'Sources', text: 'Multiple sources generate data' },
              { title: 'MUX', text: 'Multiplexer combines the signals' },
              { title: 'Shared channel', text: 'Combined signal travels over one medium' },
              { title: 'DEMUX', text: 'Demultiplexer separates the signals' },
              { title: 'Delivery', text: 'Each signal reaches its destination' },
            ],
          },
          {
            type: 'cards',
            title: 'Types',
            items: [
              { title: 'FDM', text: 'Bandwidth is divided into frequency bands; each signal gets its own range.' },
              { title: 'TDM', text: 'Each signal gets an assigned time slot on the channel.' },
              { title: 'WDM', text: 'Signals use different wavelengths (colours) of light.' },
            ],
          },
        ],
      },
    },
  ],
};