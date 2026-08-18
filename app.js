document.addEventListener("DOMContentLoaded", () => {
  mountLetsScroll(document.getElementById('world'), {
    brand: { name: 'Tarun', href: '#top' },
    cta: { label: 'Hire Me', href: '#finale' },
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
      },
      {
        id: 'finale', label: 'Contact',
        still: 'assets/videos/seen1_img.png', // Fallback static image
        accent: '#ffffff',
        eyebrow: 'Open for Opportunities',
        title: 'Let\'s Build the Future.',
        body: 'I am a passionate AI Agent Orchestrator & Full-Stack Developer dedicated to building highly scalable, intelligent, and visually stunning web applications. Let\'s collaborate to turn visionary ideas into reality.',
        tags: ['Hire Me', 'Innovate', 'Scale'],
      }
    ],
    connectors: [] 
  });

  // Inject clickable social links into the Finale section safely
  setTimeout(() => {
    const copies = document.querySelectorAll('.sw-copy');
    if (copies.length >= 10) {
      const finaleCopy = copies[9]; // 10th section
      
      const linksContainer = document.createElement('div');
      linksContainer.style.marginTop = '2rem';
      linksContainer.style.display = 'flex';
      linksContainer.style.flexDirection = 'column';
      linksContainer.style.gap = '1rem';
      
      const createLink = (name, url) => {
        return `<a href="${url}" target="_blank" style="color: #fff; text-decoration: none; font-family: var(--sw-font-body); font-size: 1rem; opacity: 0.8; transition: opacity 0.3s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.8'">↗ ${name}</a>`;
      };

      linksContainer.innerHTML = `
        ${createLink('Email: engr.tarundilwal@gmail.com', 'mailto:engr.tarundilwal@gmail.com')}
        ${createLink('LinkedIn: engrtarundilwal', 'https://www.linkedin.com/company/engrtarundilwal/')}
        ${createLink('X (Twitter): @engrtarundilwal', 'https://twitter.com/engrtarundilwal')}
        ${createLink('Instagram: @engrtarundilwal', 'https://instagram.com/engrtarundilwal')}
        ${createLink('WhatsApp Channel', 'https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i')}
      `;
      
      finaleCopy.appendChild(linksContainer);
    }
  }, 100);
});
