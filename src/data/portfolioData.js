export const PROFILE = {
  brand: 'GURUTEJA',
  fullName: 'Vedulla Guruteja',
  location: 'Vijayawada, Andhra Pradesh, India',
  phone: '+91-8688846631',
  phoneHref: 'tel:+918688846631',
  whatsappUrl: 'https://wa.me/918688846631',
  email: 'vedullaguruteja@gmail.com',
  emailHref: 'mailto:vedullaguruteja@gmail.com',
  githubUrl: 'https://github.com/guruteja03',
  githubLabel: 'github.com/guruteja03',
  linkedinUrl: 'https://linkedin.com/in/vedulla-guruteja',
  linkedinLabel: 'linkedin.com/in/vedulla-guruteja',
  instagramUrl: 'https://www.instagram.com/ft.guruuuh/',
  resumeUrl: '/Vedulla_Guruteja_Resume.pdf',
  availability: 'Open to Internships & Placement Opportunities',
  summary:
    'Computer Science undergraduate specializing in AI and Autonomous Systems, with a strong foundation in Python, data structures and algorithms (DSA), SQL, DBMS, and OOP. Experienced through academic and personal projects in AI-powered semantic search, backend microservices, and computer vision.',
}

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science',
    detail: 'Specialization: AI and Autonomous Systems',
    institution: 'Koneru Lakshmaiah Foundation, Guntur',
    period: '2024 – 2028',
    score: 'CGPA: 8.84 / 10',
  },
  {
    degree: 'Intermediate, MPC',
    detail: 'Board of Intermediate Education',
    institution: 'Narayana Junior College, Visakhapatnam',
    period: '2022 – 2024',
    score: '96.4%',
  },
  {
    degree: 'Class X, CBSE',
    detail: 'Secondary School Education',
    institution: 'Sri Prakash Vidyaniketan',
    period: '2021 – 2022',
    score: '75%',
  },
]

export const CERTIFICATIONS = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: '2026',
  },
  {
    title: 'Oracle Certified Professional, Generative AI',
    issuer: 'Oracle University',
    date: 'Oct 2025 – Oct 2027',
  },
  {
    title: 'GitHub Copilot Certification',
    issuer: 'GitHub',
    date: 'Certified',
  },
  {
    title: 'Linguaskill English Test, CEFR B1',
    issuer: 'Cambridge English',
    date: 'Mar 2025',
  },
]

export const PROJECT_FILTERS = ['All', 'AI & Computer Vision', 'Backend & Full Stack']

export const PROJECTS = [
  {
    id: 'campusguru',
    index: '01',
    title: 'CampusGURU',
    subtitle: 'AI-Powered College Knowledge Assistant',
    category: 'AI & Computer Vision',
    githubUrl: 'https://github.com/guruteja03/CampusGURU',
    liveUrl: 'https://guruteja03-campusguru-app-q65ytv.streamlit.app/',
    summary:
      'A Python Retrieval-Augmented Generation (RAG) assistant that answers natural-language questions grounded in uploaded college PDF documents.',
    highlights: [
      'Built a Python RAG application that answers natural-language questions about uploaded college PDF documents.',
      'Implemented PDF text extraction, chunking, and sentence-transformer embeddings; stored vectors in Supabase using pgvector.',
      'Developed semantic retrieval with a PostgreSQL similarity-search function and HNSW index.',
      'Integrated the Gemini API to generate answers grounded in retrieved document context.',
    ],
    tech: [
      'Python',
      'Streamlit',
      'PostgreSQL',
      'Supabase',
      'pgvector',
      'sentence-transformers',
      'Gemini API',
    ],
  },
  {
    id: 'driveease',
    index: '02',
    title: 'DriveEase',
    subtitle: 'Fleet Lifecycle & Rental Asset Management Platform',
    category: 'Backend & Full Stack',
    githubUrl: 'https://github.com/guruteja03',
    summary:
      'A Spring Boot microservices platform handling fleet listings, vehicle availability, reservation workflows, and rental return processing.',
    highlights: [
      'Developed a Spring Boot microservices platform for fleet listing, vehicle availability, and reservation management.',
      'Implemented booking lifecycle tracking, rental return processing, and validation to prevent overlapping reservations.',
      'Secured business APIs with JWT; routed requests through an API Gateway with Eureka service discovery.',
      'Managed user, vehicle, and booking data in PostgreSQL.',
    ],
    tech: [
      'Java',
      'Spring Boot',
      'REST APIs',
      'PostgreSQL',
      'JWT',
      'API Gateway',
      'Eureka',
    ],
  },
  {
    id: 'traffic-management',
    index: '03',
    title: 'AI-Based Traffic Management System',
    subtitle: 'Computer Vision Density Estimation & Adaptive Signals',
    category: 'AI & Computer Vision',
    githubUrl: 'https://github.com/guruteja03/AI-BASED-TRAFFIC-MANAGEMENT-SYSTEM-',
    summary:
      'A real-time computer vision pipeline using Python and OpenCV to detect vehicles, estimate lane density, and adapt intersection signal timing.',
    highlights: [
      'Developed a Python and OpenCV pipeline to detect vehicles and estimate traffic density from video feeds.',
      'Designed adaptive signal-timing logic that adjusts intersection signal durations based on traffic density.',
    ],
    tech: ['Python', 'OpenCV', 'NumPy', 'Computer Vision'],
  },
  {
    id: 'tribal-connect',
    index: '04',
    title: 'Tribal Connect',
    subtitle: 'Handicraft Marketplace Platform',
    category: 'Backend & Full Stack',
    githubUrl: 'https://github.com/guruteja03/Tribal-Connect',
    summary:
      'A full-stack marketplace enabling tribal artisans to list, showcase, and sell handcrafted products online.',
    highlights: [
      'Built a full-stack marketplace for tribal artisans to showcase and sell handcrafted products.',
      'Designed REST API workflows for product management, authentication, and user interactions.',
      'Developed a responsive React.js frontend and deployed the application on Vercel.',
    ],
    tech: ['React.js', 'Node.js', 'JavaScript', 'REST APIs', 'Vercel'],
  },
]

export const SKILL_GROUPS = [
  {
    index: '01',
    title: 'Programming Languages',
    items: ['Python (Python3)', 'SQL', 'Java (Basic)', 'C (Basic)'],
  },
  {
    index: '02',
    title: 'Core Computer Science',
    items: [
      'Data Structures & Algorithms (DSA)',
      'Object-Oriented Programming (OOP)',
      'Database Management Systems (DBMS)',
      'Problem Solving',
      'Logical Approach',
      'Operating Systems',
      'Computer Networks',
    ],
  },
  {
    index: '03',
    title: 'Database Technologies',
    items: ['SQL Database', 'SQL Programming', 'PostgreSQL', 'Supabase', 'pgvector'],
  },
  {
    index: '04',
    title: 'Backend & Software Development',
    items: [
      'Python Programming',
      'Software Development',
      'REST APIs',
      'Spring Boot',
      'HTML',
      'CSS',
      'AWS',
    ],
  },
  {
    index: '05',
    title: 'AI & Machine Learning',
    items: [
      'Machine Learning Fundamentals',
      'Large Language Models (LLMs)',
      'Generative AI Fundamentals',
      'Retrieval-Augmented Generation (RAG)',
      'Computer Vision (YOLO, OpenCV)',
    ],
  },
  {
    index: '06',
    title: 'Developer Tools',
    items: [
      'Git',
      'GitHub',
      'GitHub Copilot',
      'VS Code',
      'Jupyter Notebook',
      'Google Colab',
    ],
  },
  {
    index: '07',
    title: 'Data Analysis',
    items: ['Pandas', 'NumPy', 'Seaborn', 'Exploratory Data Analysis (EDA)'],
  },
]
