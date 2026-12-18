export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'Applied AI & RAG' },
  { id: 'fullstack', label: 'Full-Stack & DevOps' },
];

export const projects = [
  {
    id: 'cts-semantic-search',
    title: 'AI Candidate Tracking & Semantic Search',
    category: 'ai',
    impact: '~70% faster candidate screening with hybrid SQL + Vector search',
    description:
      'End-to-end resume intelligence backend combining Gemini structured parsing, a Python 384-dim embedding service, Qdrant metadata-filtered vector search, MySQL filtering, Excel export, and Nginx deployment scripts.',
    stack: ['Node.js', 'FastAPI', 'Qdrant Vector DB', 'Gemini API', 'MySQL', 'Nginx'],
    githubUrl: 'https://github.com/AbhishekGopale/candidates-resume-tracker',
    image: null,
  },
  {
    id: 'ocr-kyc-engine',
    title: 'Aadhaar OCR & KYC Data Extraction Engine',
    category: 'ai',
    impact: 'Sub-2s structured KYC field extraction from images & PDFs',
    description:
      'Document extraction platform pairing Python FastAPI and EasyOCR image preprocessing with regex validation, AI-assisted parsing, and MongoDB/SQL audit storage.',
    stack: ['Python', 'FastAPI', 'EasyOCR', 'Vector Search', 'MongoDB', 'SQL'],
    githubUrl: 'https://github.com/AbhishekGopale/ocr',
    image: null,
  },
  {
    id: 'ecommerce-marketplace',
    title: 'Full-Stack Digital E-Commerce Marketplace',
    category: 'fullstack',
    impact: 'Stateless JWT auth, dynamic filtering & multi-step checkout',
    description:
      'Responsive full-stack marketplace featuring product search, category filters, persistent shopping cart, inventory APIs, and protected customer routes.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/AbhishekGopale/Ecommers-website',
    image: `${import.meta.env.BASE_URL}images/eCommerce.jpg`,
  },
  {
    id: 'nlp-whatsapp-automation',
    title: 'Conversational NLP & Workflow Automation Bot',
    category: 'ai',
    impact: '40%+ repetitive customer inquiries automated via webhooks',
    description:
      'Event-driven customer assistant built with Python, Hugging Face Transformers, prompt optimization, and automated WhatsApp webhook pipelines with relational log persistence.',
    stack: ['Python', 'Hugging Face', 'NLP', 'Webhooks', 'REST APIs', 'SQL'],
    githubUrl: null,
    image: null,
  },
];
