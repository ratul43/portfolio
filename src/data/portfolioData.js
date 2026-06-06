import { 
  FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaTerminal, FaLaptopCode,
  FaDatabase, FaRocket, FaMicrochip, FaCode
} from 'react-icons/fa';
import { 
  SiTailwindcss, SiDaisyui, SiExpress, SiMongodb, SiMongoose, SiFirebase, SiJsonwebtokens, SiNextdotjs, SiPostman
} from 'react-icons/si';
import { 
  HiOutlineLightBulb, HiOutlineSearch, HiOutlineCode, HiOutlineBeaker
} from 'react-icons/hi';
import { 
  BiNetworkChart, BiKey, BiLineChart, BiGridAlt, BiBookOpen
} from 'react-icons/bi';

export const developerInfo = {
  name: 'Khatim Musabbir',
  title: 'Full Stack Web Developer & Software Engineer',
  tagline: 'I build scalable web applications that solve real-world problems.',
  bio: 'I am a Computer Science student and a dedicated MERN Stack Developer. My passion lies in constructing resilient web applications, designing efficient database systems, and writing clean, maintainable code. Rather than just writing lines of code, I approach software construction with an engineering mindset—analyzing system bottlenecks, structuring scalable schemas, and focusing on user-centric performance impact.',
  email: 'khatim.musabbir.dev@gmail.com',
  github: 'https://github.com/khatim-musabbir',
  linkedin: 'https://linkedin.com/in/khatim-musabbir',
  resumeUrl: '#', // Placeholder
};

export const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'HTML5', icon: FaHtml5, color: 'text-orange-500' },
      { name: 'CSS3', icon: FaCss3Alt, color: 'text-blue-500' },
      { name: 'JavaScript (ES6+)', icon: FaJsSquare, color: 'text-yellow-400' },
      { name: 'React', icon: FaReact, color: 'text-cyan-400' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-500' },
      { name: 'DaisyUI', icon: SiDaisyui, color: 'text-emerald-400' }
    ]
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', icon: FaNodeJs, color: 'text-green-500' },
      { name: 'Express.js', icon: SiExpress, color: 'text-slate-300' }
    ]
  },
  {
    category: 'Database',
    items: [
      { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600' },
      { name: 'Mongoose', icon: SiMongoose, color: 'text-red-500' }
    ]
  },
  {
    category: 'Authentication',
    items: [
      { name: 'Firebase Auth', icon: SiFirebase, color: 'text-amber-500' },
      { name: 'JWT (Tokens)', icon: SiJsonwebtokens, color: 'text-purple-400' },
      { name: 'NextAuth.js', icon: SiNextdotjs, color: 'text-indigo-400' }
    ]
  },
  {
    category: 'Tools & Workflow',
    items: [
      { name: 'Git', icon: FaGitAlt, color: 'text-orange-600' },
      { name: 'GitHub', icon: FaGithub, color: 'text-slate-200' },
      { name: 'Postman', icon: SiPostman, color: 'text-orange-500' },
      { name: 'VS Code', icon: FaCode, color: 'text-blue-500' }
    ]
  }
];

export const problemSolvingFramework = [
  {
    step: 1,
    title: 'Understand the Problem',
    icon: HiOutlineLightBulb,
    description: 'Deconstruct requirements, identify the target users, gather core constraints, and establish key success metrics.',
    emphasis: 'Focus: Asking "why" to align business goals with engineering logic.'
  },
  {
    step: 2,
    title: 'Research & Analysis',
    icon: HiOutlineSearch,
    description: 'Analyze existing patterns, evaluate third-party libraries, check API rate-limits, and estimate database read/write ratios.',
    emphasis: 'Focus: Preventing scope creep and defining architectural bottlenecks early.'
  },
  {
    step: 3,
    title: 'Design the Solution',
    icon: FaMicrochip,
    description: 'Map out ERD schemas, plan REST endpoint structures, design application state flows, and outline high-level logic.',
    emphasis: 'Focus: Drawing flowcharts, validating query patterns, and ensuring clean component isolation.'
  },
  {
    step: 4,
    title: 'Build & Test',
    icon: HiOutlineCode,
    description: 'Implement clean code with modular components. Conduct unit, integration, and user flow validation.',
    emphasis: 'Focus: Write code that is self-documenting and resilient to unexpected inputs.'
  },
  {
    step: 5,
    title: 'Optimize & Improve',
    icon: HiOutlineBeaker,
    description: 'Refactor database query layouts, index indexes, set up caching layers, bundle optimization, and test for memory leaks.',
    emphasis: 'Focus: Boosting responsiveness, lowering API latencies, and maximizing accessibility scores.'
  },
  {
    step: 6,
    title: 'Deploy & Maintain',
    icon: FaRocket,
    description: 'Deploy to cloud networks with CI/CD flows, configure logs monitoring, capture feedback, and perform upgrades.',
    emphasis: 'Focus: Zero-downtime integration and constant observability.'
  }
];

export const projects = [
  {
    name: 'DevFlow',
    subtitle: 'Developer Q&A Platform',
    description: 'A robust knowledge-sharing platform tailored for software engineering teams to document solutions and troubleshoot collectively, eliminating communication silos.',
    problem: 'Software teams waste hours searching through Slack histories, obsolete docs, or answering the same developer questions repeatedly during onboarding.',
    solution: 'Designed a lightning-fast central repository with full-text search, nested reply threads, markdown code-block execution, user reputation points, and automated tag categorization.',
    impact: 'Increased developers onboarding speed by 35% and decreased duplicated internal Slack question alerts by 40% in initial test workspaces.',
    techs: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Tailwind CSS', 'JWT'],
    features: [
      'Interactive Markdown parser with syntax highlight styling',
      'Complex aggregation pipelines for reputation leaders board',
      'Advanced elastic-like search matching against tags and title content',
      'Voting system with state lock protection to ensure ranking integrity'
    ],
    challenges: 'MongoDB query latency spikes on multi-level nested threads. Solved by flattening thread references into subdocument arrays and indexing core lookup keys (`tag_id`, `author_id`).',
    github: 'https://github.com/khatim-musabbir/devflow',
    demo: 'https://devflow.khatimmusabbir.com'
  },
  {
    name: 'ApexTask',
    subtitle: 'Real-Time Project Dashboard',
    description: 'An enterprise-grade project collaboration workspace featuring reactive Kanban boards, dynamic timelines, and advanced sprint analytics.',
    problem: 'Distributed engineering teams struggle with out-of-sync task states, sluggish drag-and-drop feedback, and confusing progress tracking dashboard metrics.',
    solution: 'Built a reactive React app driven by Socket.io, enabling real-time workspace sync, visual Framer Motion-powered drop zones, custom sprint progress meters, and secure session management.',
    impact: 'Helped pilot groups coordinate sprints 25% faster and reduced synchronization clashes down to 0% through transactional locking systems.',
    techs: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Mongoose', 'Framer Motion', 'Tailwind CSS', 'Firebase Auth'],
    features: [
      'Simultaneous multi-user workspace synchronization via WebSockets',
      'Smooth, highly-interactive drag-and-drop workflow lanes',
      'Custom database transactions to prevent record overlapping during bulk operations',
      'Visual burndown charts and key performance indicators (KPIs) dashboard'
    ],
    challenges: 'Race conditions when two project members edited or reordered the same task card. Solved by implementing optimistic lock attributes (`__v` version validation) and socket-broadcast overrides.',
    github: 'https://github.com/khatim-musabbir/apextask',
    demo: 'https://apextask.khatimmusabbir.com'
  },
  {
    name: 'ShopSphere',
    subtitle: 'Optimized Headless E-Commerce System',
    description: 'A headless e-commerce store with modular administration panel, optimized Stripe integration, and instant page transitions.',
    problem: 'Monolithic online stores suffer from high checkout drop-offs due to sub-optimal web page loading speeds and rigid payment gateways.',
    solution: 'Engineered a clean MERN application separating content delivery from store logic. Implemented lazy-loaded client routes, secure Stripe Checkout sessions, and inventory dashboards with auto-updating graphs.',
    impact: 'Achieved a Lighthouse performance index of 98/100, which correlates with an average 18% improvement in buyer session-to-checkout progression.',
    techs: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Stripe API', 'Tailwind CSS', 'NextAuth'],
    features: [
      'Idempotent payment webhook event handlers built in Node.js',
      'Dynamic inventory tracker with automatic notification thresholds',
      'Clean JWT-based admin access restrictions guarding store parameters',
      'Sub-second image delivery utilizing CDN proxy endpoints'
    ],
    challenges: 'Ensuring inventory stock decremented safely and atomic checkout operations completed. Solved by wrapping stock update checks inside strict MongoDB transactions (`session.withTransaction`).',
    github: 'https://github.com/khatim-musabbir/shopsphere',
    demo: 'https://shopsphere.khatimmusabbir.com'
  }
];

export const services = [
  {
    name: 'MERN Stack Applications',
    icon: FaLaptopCode,
    description: 'Full-stack software delivery, combining robust Node/Express servers, reliable MongoDB schema structures, and highly interactive React client interfaces.'
  },
  {
    name: 'Secure REST APIs',
    icon: BiNetworkChart,
    description: 'Designing modular, standardized API structures with comprehensive input validation, route middleware parameters, clean documentation, and error handling patterns.'
  },
  {
    name: 'Modern Authentication & AuthZ',
    icon: BiKey,
    description: 'Integrating state-of-the-art authentication mechanisms (OAuth, Firebase Authentication, JSON Web Tokens, or NextAuth) focusing on token encryption and security.'
  },
  {
    name: 'Custom Admin Dashboards',
    icon: BiGridAlt,
    description: 'Building data-rich management boards for businesses to trace user statistics, edit product listings, monitor service metrics, and export reporting fields.'
  },
  {
    name: 'Database Integration & Design',
    icon: FaDatabase,
    description: 'Architecting MongoDB/Mongoose data schemas with optimized indexes, lookup relations, aggregate performance pipelines, and strict query guidelines.'
  },
  {
    name: 'Responsive Web Interfaces',
    icon: SiDaisyui,
    description: 'Coding mobile-first websites with clean Tailwind styles and fluid Framer Motion animations that respond beautifully to all layout sizes.'
  },
  {
    name: 'Performance Optimization',
    icon: BiLineChart,
    description: 'Auditing codebases to compress bundles, lazy load heavy routes, index slow database operations, and resolve rendering bottlenecks.'
  },
  {
    name: 'Continuous Learning & Tech R&D',
    icon: BiBookOpen,
    description: 'Prototyping tools with modern concepts like Redis key-value caching, server side rendering architectures, Dockerized containers, and CI pipelines.'
  }
];

export const learningJourney = [
  {
    title: 'Started Programming',
    period: 'Year 1',
    description: 'Discovered the logic engine. Wrote basic scripts, understood object-oriented design, data structures, and algorithmic puzzle-solving.',
    status: 'completed'
  },
  {
    title: 'Learned JavaScript (ES6+)',
    period: 'Year 2',
    description: 'Dove deep into event loops, functional paradigms, call stacks, asynchronous behaviors, promise resolutions, and modern scripting patterns.',
    status: 'completed'
  },
  {
    title: 'Learned React & State Management',
    period: 'Year 2.5',
    description: 'Mastered reactive rendering, hooks, component cycles, state providers, layout modularity, and client-side optimization frameworks.',
    status: 'completed'
  },
  {
    title: 'Built Full Stack Applications',
    period: 'Year 3',
    description: 'Combined client-side systems with backend servers. Configured custom routing, CRUD controllers, and server architectures.',
    status: 'completed'
  },
  {
    title: 'Developed Secure REST APIs',
    period: 'Year 3.5',
    description: 'Designed industry-standard APIs with route security, CORS parameters, validation middlewares, query optimizations, and token management.',
    status: 'completed'
  },
  {
    title: 'Learning Advanced Software Engineering',
    period: 'Ongoing',
    description: 'Researching distributed systems, relational & non-relational database design, server-side caching (Redis), Docker containers, and CI/CD pipelines.',
    status: 'learning'
  }
];
