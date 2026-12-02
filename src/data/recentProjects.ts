import type { Project } from '../types/portfolio';

const recentProjects: Project[] = [
  {
    id: 'catsoopv2', title: 'CatsoopV2', category: 'Systems & AI',
    tagline: 'Final-year capstone for real-time quizzes and course-grounded hints.',
    description: 'I extended CATSOOP with browser-side identity verification, WebSocket engagement monitoring, and progressive hints for university quizzes.',
    longDescription: 'FastAPI and SQLAlchemy support the assessment backend. The hint pipeline uses ChromaDB and Ollama to find course material and offer a cue.',
    technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'ChromaDB', 'Ollama', 'WebSockets'],
    tags: ['CATSOOP', 'RAG'], metrics: [{ label: 'Project', value: 'Capstone', detail: 'Final-year project' }],
    githubUrl: 'https://github.com/kenechukwuosele/catsoopv2',
    featured: true, year: '2026', status: 'Open Source',
    glassHue: 'from-violet-500/20 to-purple-500/20', accentColor: '#7c3aed',
  },
  {
    id: 'chatgpt-from-scratch', title: 'GPT-2 from Scratch', category: 'Machine Learning',
    tagline: 'Rebuilding a language model with Python and PyTorch.',
    description: 'A notebook-based GPT-2 implementation that explores how attention and transformer blocks support next-token prediction.',
    longDescription: 'I used PyTorch and Jupyter to learn how the parts of a language model fit together by building them directly.',
    technologies: ['Python', 'PyTorch', 'Jupyter'], tags: ['Transformers'], metrics: [],
    githubUrl: 'https://github.com/kenechukwuosele/chatgpt-from-scratch',
    featured: true, year: '2026', status: 'Open Source',
    glassHue: 'from-sky-500/20 to-indigo-500/20', accentColor: '#38bdf8',
  },
  {
    id: 'siwes-', title: 'SIWES+', category: 'Full-Stack',
    tagline: 'A shared industrial placement workflow.',
    description: 'I co-built a platform that helps students, supervisors, and host organizations coordinate placements, documents, and progress.',
    longDescription: 'SIWES+ gives the three groups a shared view of the handoffs that happen during industrial training.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Python'], tags: ['Education', 'Full-Stack'], metrics: [],
    githubUrl: 'https://github.com/kenechukwuosele/siwes-', liveUrl: 'https://siwes-three.vercel.app/',
    featured: true, year: '2026', status: 'Open Source',
    glassHue: 'from-cyan-500/20 to-blue-500/20', accentColor: '#06b6d4',
  },
];

export function refreshProjectCatalog(projects: Project[]) {
  const ids = new Set([...recentProjects.map(project => project.id), 'siwes-platform']);
  return [...recentProjects, ...projects.filter(project => !ids.has(project.id))];
}
