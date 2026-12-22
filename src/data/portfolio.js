// Edit the copy and links here. Leave unavailable URLs as null to hide their buttons.
export const profile = {
  firstName: 'Abhishek',
  lastName: 'Pandey',
  title: 'Software Developer',
  location: 'Pune, Maharashtra',
  intro: 'Final-year CSE (AI-ML) student building full-stack web applications with React, Node.js, and AWS.',
  about: [
    'I work across the MERN stack, from React interfaces to REST APIs and the databases behind them. My projects also use PostgreSQL, Docker, and AWS.',
    'I’m interested in how AI fits into working applications. I’ve built a multi-agent app generator and integrated a Gemini chatbot into a coaching institute’s student portal.',
  ],
  portrait: '/images/portrait.jpeg',
  photo: '/images/abhishek.jpeg',
  email: 'pandeyabhisbek8@gmail.com',
  phone: '+91 6394778295',
  socials: [
    { name: 'GitHub', url: 'https://github.com/abhicse12' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/abhishekpandey-mern' },
    { name: 'LeetCode', url: 'https://leetcode.com/u/Abhishekp12/' },
  ],
  resume: 'Abhishekp_2027.pdf',
}

export const fullName = [profile.firstName, profile.lastName].join(' ')
export const seo = {
  title: fullName + ' — ' + profile.title,
  description: fullName + ' is a software developer in Pune building full-stack web applications with React, Node.js, PostgreSQL, AI APIs, and AWS.',
  siteUrl: null, // Optional custom domain. Vercel's production URL is used automatically.
  image: '/images/portfolio.jpg',
}

// Section titles, navigation and interface text
export const nav = {
  home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects',
  story: 'My story', contact: 'Contact',
}
export const labels = {
  greeting: 'Hi, I’m ',
  lead: 'I’m a',
  roles: [profile.title, 'Full-stack Developer', 'CSE (AI-ML) Student'],
  flip: 'Flip to the next role',
  switch: 'Switch between light and dark themes',
  cord: 'Pull me',
  cityClock: 'Pune',
  localTime: 'Local time',
  timeZone: 'Asia/Kolkata',
  doorNames: ['Web', 'Data', 'AI & tools', 'Cloud'],
  doorCategories: [[1, 2], [0, 3], [4, 7], [5, 6]],
  // Projects shown inside each door, by index in the projects list below.
  // 0 Smart App Builder, 1 Sophix, 2 CloudDrive, 3 Clear Air Window, 4 Sword Swarm, 5 Transcripto, 6 EchoVerse, 7 MeterFlow
  doorProjects: [[1, 2, 6, 5, 4], [2, 6, 7, 5], [0, 1, 6, 5], [0, 2, 3, 1]],
  doorsTitle: 'Open a door to see the stack.',
  doorsNote: 'Four doors, four parts of my toolkit. Each one opens on the tools and the projects built with them.',
  enter: 'Open the door',
  back: 'Back to the doors',
  builtWith: 'Built with these',
  storyTitle: 'Let’s go back in time.',
  storyProgress: 'Entry',
  aboutLink: 'My story',
  skip: 'Skip to content',
  navigation: 'Main navigation',
  menu: 'Menu',
  close: 'Close',
  talk: 'Let’s talk',
  projects: 'View Projects',
  resume: 'Download Resume',
  scroll: 'Scroll to explore',
  about: 'About me',
  highlights: 'Achievements',
  skills: 'Technical skills',
  work: 'Selected projects',
  details: 'View project',
  moreWork: 'More from GitHub',
  moreNote: 'Side projects and experiments from my public repositories. Each one opens with its source.',
  earlier: 'Earlier builds',
  allRepos: 'All repositories on GitHub',
  role: 'My role',
  stack: 'Tech stack',
  live: 'Live site',
  repo: 'GitHub',
  paper: 'Research paper',
  copy: 'Copy email address',
  copied: 'Email copied',
  copyFailed: 'Select the email address to copy it.',
  contact: 'Let’s talk',
  contactTitle: ['Got a project?', 'Let’s build it together.'],
  contactNote: 'Email is the quickest way to reach me. The résumé has the full details of my work and education.',
  emailMe: 'Email me',
  explore: 'Explore',
  connect: 'Connect',
  reach: 'Contact',
  top: 'Back to top',
}

export const achievements = [
  { text: 'Solved 400+ LeetCode problems across arrays, trees, graphs, and dynamic programming.', url: profile.socials[2].url },
  { text: 'Published a research paper on multi-agent LLM orchestration for Smart App Builder.', url: null }, // Add the direct paper URL here.
  { text: 'Independently built and deployed Sophix Success Institute for students and teachers in Classes 5–12.', url: 'https://sophixsuccessinstitute.in/' },
]

export const skills = [
  ['Languages', ['C++', 'JavaScript (ES6+)', 'TypeScript', 'SQL']],
  ['Frontend', ['React.js', 'Next.js', 'Tailwind CSS', 'Redux', 'HTML5', 'CSS3']],
  ['Backend', ['Node.js', 'Express.js', 'REST API', 'MVC Architecture']],
  ['Databases', ['MongoDB', 'PostgreSQL', 'MySQL', 'Prisma ORM', 'Redis']],
  ['AI & tools', ['Gemini AI', 'Groq AI', 'Claude AI', 'ChatGPT', 'Git', 'Docker', 'Postman', 'GitHub Actions', 'CI/CD']],
  ['Cloud (AWS)', ['EC2', 'S3', 'RDS', 'IAM', 'VPC', 'Security Groups', 'Elastic IP']],
  ['Deployment', ['Cloudflare Pages', 'Render', 'Vercel', 'MongoDB Atlas']],
  ['CS fundamentals', ['OOP', 'DBMS', 'OS', 'Computer Networks', 'DSA', 'System Design']],
]

// The résumé describes the work without assigning formal titles to every project.
// Add a title in roleTitle if needed. The detail view always shows the actual work.
export const projects = [
  {
    title: 'Smart App Builder',
    dates: 'Jun 2026 – Dec 2026',
    image: '/images/builder.webp',
    alt: 'Smart App Builder sign-in screen with the AI agent workflow',
    description: 'An AI platform that turns a plain-English prompt into a full-stack application.',
    roleTitle: null,
    work: [
      'Built a four-stage pipeline with an architect, coder, validator, and fixer. It uses Gemini AI with Groq as a fallback.',
      'Used retrieval-augmented generation over curated documentation and ran generated apps in isolated Docker sandboxes with up to three automatic fixes.',
      'Deployed on AWS EC2 with NGINX and an Elastic IP. GitHub Actions builds and deploys every push.',
    ],
    stack: ['Gemini AI', 'Groq AI', 'Docker', 'AWS EC2', 'RAG', 'NGINX', 'GitHub Actions'],
    repo: 'https://github.com/abhicse12/Smart-App-Builder',
    live: 'https://abhiappbuilder.duckdns.org/',
  },
  {
    title: 'Sophix Success Institute',
    dates: 'Nov 2026 – Dec 2026',
    image: '/images/sophix.webp',
    alt: 'Sophix Success Institute homepage with courses and student login',
    description: 'A coaching institute website and portal for students, teachers, and administrators.',
    roleTitle: 'Independent developer',
    work: [
      'Built and deployed the website and role-based portal with JWT and Google OAuth. The portal tracks attendance, marks, and fees and generates PDF report cards.',
      'Integrated a Gemini AI chatbot for student questions and automated deployments and nightly encrypted backups of MongoDB Atlas with GitHub Actions.',
    ],
    stack: ['React', 'Node.js', 'MongoDB Atlas', 'Gemini AI', 'Express.js', 'Google OAuth', 'Cloudflare Pages', 'Render', 'GitHub Actions'],
    repo: null, // Add the Sophix GitHub URL if the repository is public.
    live: 'https://sophixsuccessinstitute.in/',
  },
  {
    title: 'CloudDrive',
    dates: 'Nov 2026 – Present',
    image: '/images/cloud.webp',
    alt: 'CloudDrive homepage and file dashboard preview',
    description: 'A cloud storage service with streaming uploads, per-user quotas, folders, and secure share links.',
    roleTitle: null,
    work: [
      'Built the storage platform and admin panel with React, Node.js, Express, PostgreSQL, and Prisma.',
      'Deployed on AWS using ECS, RDS, S3, CloudFront, and SES. Managed infrastructure with Terraform, monitoring with CloudWatch, and Docker builds with GitHub Actions.',
      'Added 500+ automated tests with about 97% server and 93% client coverage. Implemented rotating refresh tokens, CSRF protection, and rate limiting, and checked endpoints for access-control issues.',
    ],
    stack: ['React', 'PostgreSQL', 'AWS', 'Terraform', 'Node.js', 'Express.js', 'Prisma ORM', 'Docker', 'GitHub Actions'],
    repo: 'https://github.com/abhicse12/CloudDrive',
    live: 'https://d1hny9mjg573c.cloudfront.net/',
  },
  // From public GitHub repositories. Descriptions restate each README; dates follow repository activity.
  // featured: false places a project on the "More from GitHub" shelf instead of the main stack.
  {
    title: 'Clear Air Window',
    featured: false,
    dates: 'Dec 2026',
    image: '/images/clearair.webp',
    alt: 'Clear Air Window practice planner comparing air quality across three Pune cricket grounds',
    description: 'A practice planner that helps a cricket captain pick a Pune ground and time slot by forecast air quality, with the uncertainty shown.',
    roleTitle: null,
    work: [
      'Compares grounds and time windows on an hourly AQI range. Each estimate opens to show station distances, report ages, weights and exclusions.',
      'Starts in a local replay with no AWS account. The live path runs on AWS Amplify Gen 2 in Mumbai with sign-in and scheduled data ingestion.',
      'Share plan creates a read-only link that leaves out private notes, ground coordinates and squad settings.',
    ],
    stack: ['React', 'TypeScript', 'AWS Amplify', 'Leaflet', 'Vite'],
    repo: 'https://github.com/abhicse12/AQ-APP',
    live: 'https://main.d41me18oxlh9m.amplifyapp.com/',
  },
  {
    title: 'Sword Swarm',
    featured: false,
    dates: 'Dec 2026',
    image: null, // No screenshot in the repository. Add /images/sword-swarm.webp here to replace the lettered cover.
    alt: '',
    tagline: '5,000 swords · hand tracking',
    description: 'Control a swarm of 5,000 glowing 3D swords with your hand through the webcam, entirely in the browser.',
    roleTitle: null,
    work: [
      'Hand gestures switch formations: a fist makes a vortex, an open palm a halo, a point a lance, and a peace sign a wave you shape by pinching and turning.',
      'MediaPipe hand tracking runs in the browser, so webcam frames never leave the machine. Without a webcam it falls back to the mouse.',
      'All 5,000 swords draw in a single call through a Three.js InstancedMesh, with bloom from postprocessing. Zustand carries hand data outside React so the scene never re-renders.',
    ],
    stack: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'MediaPipe', 'Zustand'],
    repo: 'https://github.com/abhicse12/sword-swarm',
    live: null,
  },
  {
    title: 'Transcripto',
    featured: false,
    dates: 'May 2026 – Oct 2026',
    image: '/images/transcripto.webp',
    alt: 'Transcripto landing page: Say it once. Keep it in writing.',
    description: 'A speech-to-text app. Upload audio or record in the browser, then search a private transcript history.',
    roleTitle: null,
    work: [
      'Takes audio files up to 100 MB or records from the browser, with playback, discard and reset.',
      'Transcribes through AssemblyAI with automatic language detection and keeps each user’s history in MongoDB Atlas behind Clerk authentication, verified on the backend.',
      'React and Vite front end on Vercel, Express API on Render.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Clerk', 'AssemblyAI', 'Tailwind CSS'],
    repo: 'https://github.com/abhicse12/Transcripto',
    live: 'https://transcripto-silk.vercel.app/',
  },
  {
    title: 'EchoVerse',
    featured: false,
    dates: 'May 2026',
    image: '/images/echoverse.webp',
    alt: 'EchoVerse communities list with search and a create community button',
    description: 'A community discussion platform with posts, votes and comments, plus AI-written titles and summaries.',
    roleTitle: null,
    work: [
      'Communities, image posts, Reddit-style voting, comments, community search and an infinite feed.',
      'Generates post titles and summaries with Groq AI.',
      'Next.js 15 and TypeScript, Prisma over PostgreSQL on Supabase, Clerk for sign-in and UploadThing for images. Deployed on Vercel.',
    ],
    stack: ['Next.js', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'Clerk', 'Groq AI', 'UploadThing'],
    repo: 'https://github.com/abhicse12/EchoVerse',
    live: 'https://echo-verse-eight-peach.vercel.app/',
  },
  {
    title: 'MeterFlow',
    featured: false,
    dates: 'Apr 2026',
    image: '/images/meterflow.webp',
    alt: 'MeterFlow dashboard with total requests, billing amount and a usage chart',
    description: 'An API management platform. Issue keys, route requests through a gateway, rate-limit them, and bill for usage.',
    roleTitle: null,
    work: [
      'JWT sign-in, API key generation and a gateway that validates each key before forwarding the request.',
      'Rate limiting with Upstash Redis, per-key usage logs and a Recharts dashboard.',
      'Usage-based billing with a free tier and Razorpay checkout in test mode.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'Razorpay', 'Recharts'],
    repo: 'https://github.com/abhicse12/MeterFlow',
    live: 'https://meter-flow-omega.vercel.app/',
  },
]

// Smaller learning repositories, listed as links under the GitHub shelf.
export const earlier = [
  { title: 'Weather App', text: 'Dockerized Node.js weather search that keeps the API key on the server.', url: 'https://github.com/abhicse12/Weather-App' },
  { title: 'Mess Management', text: 'Express and EJS app in an MVC layout for mess listings, favourites and feedback.', url: 'https://github.com/abhicse12/Mess-management-project' },
  { title: 'Amazing Cart', text: 'Express and EJS site for exam study material with user and host management.', url: 'https://github.com/abhicse12/AmazingCart-project' },
  { title: 'DSA in C++', text: 'Data structures and algorithms practice.', url: 'https://github.com/abhicse12/DSA-CPP' },
]

export const experience = [{
  company: 'Labmentix',
  role: 'Software Developer Intern',
  dates: 'Apr 2026 – Jul 2026',
  location: 'Bangalore, India',
  work: [
    'Built and maintained MERN features for live client projects and designed REST APIs using MVC architecture.',
    'Integrated third-party APIs and optimized MongoDB queries to reduce response times.',
    'Participated in code reviews, sprint planning, and reviews using an agile Git workflow.',
  ],
}]

export const education = {
  school: 'G.H. Raisoni College of Engineering and Management, Pune',
  program: 'B.Tech in Computer Science Engineering (AI-ML)',
  dates: 'Aug 2023 – Present',
  grade: 'CGPA 7.56',
}
