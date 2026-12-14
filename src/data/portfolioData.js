// Verified portfolio information for Chitturi Harish Babu.
// Only confirmed facts, links, and assets are included.

export const PORTFOLIO_DATA = {
  personal: {
    fullName: 'CHITTURI HARISH BABU',
    displayName: 'Chitturi Harish Babu',
    title: 'ML ENGINEER',
    roleSubtitle: 'ML ENGINEER | CSE STUDENT',
    educationShort: 'B.Tech – Computer Science and Engineering (CSE)',
    college: 'KIET, Kakinada',
    academicYear: '2nd Year',
    location: 'Kakinada, Andhra Pradesh, India',
    experienceStatus: 'Fresher',
    email: 'harishbabuchitturi4@gmail.com',
    phone: '+91 8688395822',
    phoneHref: 'tel:+918688395822',
    githubUrl: 'https://github.com/harishbabuchitturi4-maker',
    linkedinUrl: 'https://www.linkedin.com/in/harish-babu-chitturi-3383a438b/',
    // Direct Google Drive image endpoint verified to serve HTTP 200 image/png
    profilePhotoUrl:
      'https://drive.google.com/thumbnail?id=1ONY-I4OKSVa2Wmm3_lo86mMVxqflLLSG&sz=w1000',
    profilePhotoDriveViewUrl:
      'https://drive.google.com/file/d/1ONY-I4OKSVa2Wmm3_lo86mMVxqflLLSG/view?usp=drivesdk',
    // Confirmed that the supplied Drive link is an image/png (profile photo), not a resume PDF.
    // Set VITE_RESUME_URL or place a verified PDF at /resume.pdf when available.
    resumePdfUrl: import.meta.env.VITE_RESUME_URL || null,
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    greeting: "Hello, I'm",
    intro:
      'Exploring Artificial Intelligence, Machine Learning and building technology-driven solutions.',
  },

  about: {
    paragraphs: [
      "I'm a Computer Science and Engineering (CSE) student passionate about Artificial Intelligence and emerging technologies. I enjoy exploring AI-powered tools, building innovative projects, and using technology to solve real-world problems.",
      "I'm continuously learning and developing my skills in AI Engineering, Machine Learning, and Full-Stack Development, with a strong interest in creating intelligent and impactful solutions.",
    ],
    highlights: [
      {
        title: 'Computer Science Engineering Student',
        detail: 'B.Tech CSE (2nd Year) at KIET, Kakinada',
      },
      {
        title: 'AI & Machine Learning Enthusiast',
        detail: 'Focused on intelligent, technology-driven problem solving',
      },
      {
        title: 'Aspiring Technology Professional',
        detail: 'Continuously building practical engineering foundations',
      },
    ],
  },

  skills: {
    coreCategories: [
      {
        category: 'Programming',
        items: ['Python'],
      },
      {
        category: 'Frontend',
        items: ['HTML', 'CSS'],
      },
    ],
    exploring: [
      'Artificial Intelligence',
      'Machine Learning',
      'Full-Stack Development',
    ],
  },

  projects: [
    {
      id: 'smart-waste-collection-router',
      title: 'SMART WASTE COLLECTION ROUTER',
      description:
        'A technology-oriented project focused on improving waste collection planning and route organization through a smart routing approach.',
      // Keep unverified fields empty/null so nothing fabricated is rendered.
      technologies: [],
      githubUrl: null,
      demoUrl: null,
    },
  ],

  education: [
    {
      degree: 'B.Tech – Computer Science and Engineering',
      institution: 'KIET, Kakinada',
      status: 'Currently Pursuing – 2nd Year',
      location: 'Kakinada, Andhra Pradesh.',
    },
  ],

  experience: {
    headline: 'Currently a Fresher.',
    description:
      'Actively learning, building projects, and developing technical skills in Artificial Intelligence, Machine Learning and Web Development.',
  },

  academicHighlights: {
    statement:
      'Focused on academic learning and continuously improving technical knowledge.',
  },

  contact: {
    heading: "Let's Connect",
    description:
      'Have an opportunity, project idea, or collaboration in mind? Feel free to connect with me.',
    // Optional real form endpoint (e.g., Formspree / Web3Forms). When unset, form clearly reports
    // that backend integration is required and provides a pre-filled email fallback.
    endpoint: import.meta.env.VITE_CONTACT_ENDPOINT || null,
  },

  footer: {
    tagline: 'Building skills. Exploring possibilities. Creating impact.',
  },
};
