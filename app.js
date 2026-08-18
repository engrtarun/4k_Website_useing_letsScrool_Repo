document.addEventListener("DOMContentLoaded", () => {
  mountLetsScroll(document.getElementById('world'), {
    brand: { name: 'Tarun', href: '#top' },
    cta: { label: 'Connect', href: '#finale' },
    hint: 'scroll to explore',
    diveScroll: 1.5,
    connScroll: 0, 
    crossfade: 0.25,
    sections: [
      {
        id: 'scene1', label: 'Intro',
        clip: 'assets/videos/scene1.mp4',
        accent: '#00ffcc',
        eyebrow: 'Full Stack Developer',
        title: 'Tarun.',
        body: 'AI Agent Orchestrator & Engineer.',
        tags: ['Problem Solver', 'Builder', 'Innovator'],
      },
      {
        id: 'scene2', label: 'Education',
        clip: 'assets/videos/scene2.mp4',
        accent: '#9B7EBD',
        eyebrow: 'Foundation',
        title: 'BCA & CGPA 8.',
        body: '300+ Leetcode challenges solved.',
        tags: ['BCA', 'Algorithms', 'Data Structures'],
      },
      {
        id: 'scene3', label: 'Languages',
        clip: 'assets/videos/scene3.mp4',
        accent: '#F3E579',
        eyebrow: 'Core Syntax',
        title: 'JS, TS, Python.',
        body: 'Advanced TypeScript and modern HTML/CSS.',
        tags: ['TypeScript', 'Python', 'HTML/CSS'],
      },
      {
        id: 'scene4', label: 'Frameworks',
        clip: 'assets/videos/scene4.mp4',
        accent: '#38bdf8',
        eyebrow: 'The Stack',
        title: 'React & Next.js.',
        body: 'Building fast, scalable modern web applications.',
        tags: ['React', 'Next.js', 'Node.js'],
      },
      {
        id: 'scene5', label: 'Databases',
        clip: 'assets/videos/scene5.mp4',
        accent: '#4ade80',
        eyebrow: 'Data Layer',
        title: 'MongoDB & Vector Search.',
        body: 'PostgreSQL, Prisma ORM, and scalable RAG systems.',
        tags: ['MongoDB', 'PostgreSQL', 'Prisma'],
      },
      {
        id: 'scene5_spacer', label: 'Growth',
        clip: 'assets/videos/scene5.mp4', // Holds scene 5 video
        accent: '#00ffcc',
        eyebrow: 'Evolution',
        title: 'Growing Roots.',
        body: 'Scaling infrastructure from the ground up.',
        tags: ['Scaling', 'Performance'],
      },
      {
        id: 'scene6', label: 'DevOps',
        clip: 'assets/videos/scene6.mp4',
        accent: '#f97316',
        eyebrow: 'Deployment',
        title: 'AWS & Docker.',
        body: 'CI/CD with GitHub Actions. Valkey/Redis caching.',
        tags: ['AWS', 'Docker', 'GitHub Actions'],
      },
      {
        id: 'scene7', label: 'AI',
        clip: 'assets/videos/scene7.mp4',
        accent: '#ec4899',
        eyebrow: 'Intelligence',
        title: 'Agentic Engineering.',
        body: 'LangChain, LLM API Integration, Vercel AI SDK.',
        tags: ['OpenAI', 'Gemini', 'LangChain'],
      },
      {
        id: 'scene8', label: 'Security',
        clip: 'assets/videos/scene8.mp4',
        accent: '#ef4444',
        eyebrow: 'Protection',
        title: 'OAuth & JWT.',
        body: 'Enterprise-grade authentication and route protection.',
        tags: ['Auth.js', 'NextAuth', 'JWT'],
      },
      {
        id: 'scene9', label: 'AI Roles',
        clip: 'assets/videos/scene9.mp4',
        accent: '#8b5cf6',
        eyebrow: 'Specialization',
        title: 'Prompt Engineering.',
        body: 'Orchestrating multi-agent systems for complex workflows.',
        tags: ['Agents', 'Automation', 'Workflows'],
      }
    ],
    connectors: [] 
  });

  // Custom Scroll Logic for the Growing Tree
  const treeSvg = document.getElementById('magic-tree');
  
  window.addEventListener('scroll', () => {
    // diveScroll is 1.5vh per section. 
    // Scene 5 (index 4) starts at 4 * 1.5 = 6.0vh.
    // The spacer (index 5) starts at 5 * 1.5 = 7.5vh and ends at 6 * 1.5 = 9.0vh.
    // We want the tree to grow between 7.5vh and 9.0vh.
    
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    
    const treeStart = 7.5 * vh;
    const treeEnd = 9.0 * vh;
    
    if (scrollY < treeStart) {
      treeSvg.style.transform = 'scale(0)';
      treeSvg.style.opacity = '0';
    } else if (scrollY > treeEnd) {
      treeSvg.style.transform = 'scale(1)';
      treeSvg.style.opacity = '1';
    } else {
      // Calculate progress between 0 and 1
      const progress = (scrollY - treeStart) / (treeEnd - treeStart);
      
      // Easing for smoother growth
      const easeProgress = progress * progress * (3 - 2 * progress);
      
      treeSvg.style.transform = `scale(${easeProgress})`;
      treeSvg.style.opacity = easeProgress;
    }
  });
});
