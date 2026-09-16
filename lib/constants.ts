export const PORTFOLIO_DATA = {
  name: 'MOSAB Zerrad',
  title: 'Software Engineering Student @ ESISA',
  bio: 'Building intelligent systems & crafting digital experiences',
  location: 'Fez, Morocco',
  openToWork: true,

  hero: {
    tagline: "Hi, I'm",
    mainText: 'MOSAB Zerrad',
    subtitle: 'Software Engineering Student @ ESISA',
    description: 'Building intelligent systems & crafting digital experiences',
    cta: {
      primary: 'View Projects',
      secondary: 'Contact Me',
    },
    status: '🟢 Open to internships & exciting opportunities',
  },

  about: {
    title: 'About Me',
    paragraphs: [
      'I\'m a Software Engineering student at ESISA in Fez, Morocco, focused on building reliable digital products and secure systems. I combine a practical full-stack foundation with a disciplined approach to problem-solving, usability, and continuous improvement.',
      'I\'m especially passionate about cybersecurity: understanding how systems are attacked, identifying weaknesses, and designing stronger defenses. Alongside web development and AI, I enjoy exploring network security, ethical hacking, and security awareness.',
      'My goal is to grow into an engineer who creates technology people can trust. I stay curious, learn by building, and look for opportunities to turn complex security and software challenges into clear, useful solutions.',
    ],
    stats: [
      { label: 'Projects Built', value: '15+', icon: '📦' },
      { label: 'Technologies', value: '20+', icon: '⚙️' },
      { label: 'GitHub Contributions', value: '500+', icon: '📊' },
    ],
    tags: ['Cybersecurity', 'Ethical Hacking', 'Secure Development', 'Problem Solver', 'Continuous Learner'],
  },

  certificates: {
    title: 'Certificates & Credentials',
    subtitle: 'A collection of cybersecurity learning milestones. Browse the credentials and open the originals.',
    credentials: [
      { title: 'Ethical Hacker', issuer: 'Cisco Networking Academy', image: '/certificates/ethical-hacker-certificate.png', accent: 'cyan', category: 'Ethical Hacking' },
      { title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', image: '/certificates/introduction-to-cybersecurity-full.png', accent: 'lime', category: 'Cybersecurity Foundations' },
      { title: 'Cyber 101', issuer: 'Cybersecurity Training', image: '/certificates/cyber101.png', accent: 'purple', category: 'Foundations' },
      { title: 'Cyberini', issuer: 'Cyberini', image: '/certificates/cyberini.png', accent: 'blue', category: 'Cybersecurity' },
      { title: 'Comment se fait pirater', issuer: 'Cyberini', image: '/certificates/cyberini-comment-se-fait-pirater.png', accent: 'pink', category: 'Security Awareness' },
      { title: 'Ethical Hacker — Update', issuer: 'Cisco Networking Academy', image: '/certificates/ethical-hacker-update.png', accent: 'cyan', category: 'Ethical Hacking' },
      { title: 'Introduction to Cybersecurity — Update', issuer: 'Cisco Networking Academy', image: '/certificates/introduction-to-cybersecurity-certificate.png', accent: 'lime', category: 'Cybersecurity Foundations' },
      { title: 'Sensibilisation à la cybersécurité', issuer: 'Cybersecurity Training', image: '/certificates/introduction-sensibilisation-cybersecurite.png', accent: 'blue', category: 'Security Awareness' },
    ],
  },

  skills: {
    title: 'Skills & Technologies',
    categories: [
      {
        name: 'Languages',
        skills: [
          { name: 'Python', level: 90, icon: '🐍' },
          { name: 'JavaScript', level: 85, icon: '⚡' },
          { name: 'TypeScript', level: 85, icon: '📘' },
          { name: 'Java', level: 80, icon: '☕' },
          { name: 'C++', level: 75, icon: '⚙️' },
        ],
      },
      {
        name: 'Frontend',
        skills: [
          { name: 'React', level: 90, icon: '⚛️' },
          { name: 'Next.js', level: 88, icon: '▲' },
          { name: 'Tailwind CSS', level: 90, icon: '🎨' },
          { name: 'Framer Motion', level: 85, icon: '✨' },
          { name: 'HTML/CSS', level: 95, icon: '🌐' },
        ],
      },
      {
        name: 'Backend',
        skills: [
          { name: 'Node.js', level: 85, icon: '🟩' },
          { name: 'Express.js', level: 85, icon: '🚚' },
          { name: 'REST APIs', level: 90, icon: '🔌' },
          { name: 'PostgreSQL', level: 80, icon: '🗄️' },
          { name: 'MongoDB', level: 80, icon: '🍃' },
        ],
      },
      {
        name: 'AI/ML',
        skills: [
          { name: 'TensorFlow', level: 75, icon: '🧠' },
          { name: 'PyTorch', level: 75, icon: '🔥' },
          { name: 'Scikit-learn', level: 80, icon: '📈' },
          { name: 'NumPy/Pandas', level: 85, icon: '📊' },
          { name: 'Data Science', level: 80, icon: '🔬' },
        ],
      },
      {
        name: 'Tools & DevOps',
        skills: [
          { name: 'Git & GitHub', level: 90, icon: '🐙' },
          { name: 'Docker', level: 80, icon: '🐳' },
          { name: 'VS Code', level: 95, icon: '💻' },
          { name: 'Linux', level: 85, icon: '🐧' },
          { name: 'Figma', level: 85, icon: '🎭' },
        ],
      },
    ],
  },

  education: {
    title: 'Education',
    entries: [
      {
        degree: 'Bachelor of Science in Software Engineering',
        school: 'ESISA (École Supérieure d\'Ingénierie en Sciences Appliquées)',
        location: 'Fez, Morocco',
        period: '2022 - 2025',
        description: 'Core studies in software engineering, including algorithms, databases, web development, AI/ML, and system design. Active participant in technical clubs and projects.',
        highlights: ['Algorithm Analysis & Design', 'Database Management', 'Web Development', 'AI & Machine Learning', 'Software Architecture'],
        logo: '🏫',
      },
    ],
  },

  experience: {
    title: 'Experience & Projects',
    projects: [
      {
        id: 1,
        title: 'Portfolio Website',
        category: 'Web Development',
        description: 'A stunning, dark-themed personal portfolio with 3D animations, smooth scroll effects, and modern UI components. Built with Next.js, React Three Fiber, GSAP, and Tailwind CSS.',
        technologies: ['Next.js 14', 'TypeScript', 'React Three Fiber', 'GSAP', 'Framer Motion', 'Tailwind CSS'],
        github: 'https://github.com/mosabzerrad/portfolio',
        demo: '#',
        featured: true,
        role: 'Solo Developer',
      },
      {
        id: 2,
        title: 'AI Chat Application',
        category: 'AI/ML',
        description: 'An intelligent chatbot powered by NLP models. Features real-time conversation, context awareness, and multi-language support. Built with FastAPI backend and modern React frontend.',
        technologies: ['Python', 'FastAPI', 'React', 'TensorFlow', 'OpenAI API', 'PostgreSQL'],
        github: 'https://github.com/mosabzerrad/ai-chat',
        demo: '#',
        featured: false,
        role: 'Full Stack Developer',
      },
      {
        id: 3,
        title: 'E-commerce Platform',
        category: 'Web Development',
        description: 'A full-featured e-commerce platform with product catalog, shopping cart, payment integration, and admin dashboard. Deployed on production with Stripe integration.',
        technologies: ['Next.js', 'Prisma', 'Stripe API', 'PostgreSQL', 'Tailwind CSS', 'NextAuth'],
        github: 'https://github.com/mosabzerrad/ecommerce',
        demo: '#',
        featured: false,
        role: 'Full Stack Developer',
      },
      {
        id: 7,
        title: 'ChessM - Professional Chess (Raylib)',
        category: 'Desktop Game Development',
        description: 'A modular chess desktop game built in C with raylib, featuring Player vs Player, Player vs AI (Easy/Medium/Hard), and training mode with hints. Includes full chess rules, save/load, profile stats, settings, and smooth animations.',
        technologies: ['C', 'Raylib', 'CMake', 'MinGW', 'Batch Scripts'],
        github: 'https://github.com/Mosaab-ze/chessM',
        download: 'https://raw.githubusercontent.com/Mosaab-ze/chessM/main/build-mingw/professional_chess.exe',
        featured: true,
        role: 'Game Developer',
      },
      {
        id: 8,
        title: 'AI CyberShield Enterprise',
        category: 'Cybersecurity Operations Platform',
        description: 'A premium, enterprise-grade Security Operations Center (SOC) dashboard. Features AI-assisted threat analysis, operational monitoring modules (URL, Email, Log, and Command analysis), and live alert feeds.',
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Python', 'Mermaid.js'],
        github: 'https://github.com/Mosaab-ze/CyberShield',
        demo: 'https://cyber-shield-iota-eight.vercel.app',
        featured: true,
        role: 'Lead Developer',
      },
      {
        id: 4,
        title: 'Algorithm Visualizer',
        category: 'Educational Tools',
        description: 'Interactive visualization tool for sorting and pathfinding algorithms. Includes step-by-step execution, algorithm complexity analysis, and animations.',
        technologies: ['React', 'D3.js', 'TypeScript', 'Tailwind CSS'],
        github: 'https://github.com/mosabzerrad/algo-visualizer',
        demo: '#',
        featured: false,
        role: 'Solo Developer',
      },
      {
        id: 5,
        title: 'Machine Learning Model Deployment',
        category: 'AI/ML',
        description: 'Trained and deployed a deep learning model for image classification with 95% accuracy. Created REST API for inference and Web UI for testing.',
        technologies: ['TensorFlow', 'Python', 'Flask', 'Docker', 'AWS'],
        github: 'https://github.com/mosabzerrad/ml-deployment',
        demo: '#',
        featured: false,
        role: 'ML Engineer',
      },
      {
        id: 6,
        title: 'Task Management System',
        category: 'Web Development',
        description: 'Collaborative task management tool with real-time updates, team collaboration features, and advanced filtering. Built with reactive architecture.',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
        github: 'https://github.com/mosabzerrad/task-manager',
        demo: '#',
        featured: false,
        role: 'Full Stack Developer',
      },
    ],
  },

  contact: {
    title: "Let's Build Something Together",
    subtitle: "I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to get in touch!",
    email: 'zerradmosab@gmail.com',
    github: 'https://github.com/Mosaab-ze',
    linkedin: 'https://www.linkedin.com/in/mosaab-zerrad-63899538',
    twitter: 'https://twitter.com/mosabzerrad',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    url: 'https://github.com/Mosaab-ze',
    icon: 'Github',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/mosaab-zerrad-63899538',
    icon: 'Linkedin',
  },
  {
    name: 'Email',
    url: 'mailto:zerradmosab@gmail.com',
    icon: 'Mail',
  },
];
