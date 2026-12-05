export type Language = 'en' | 'id';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  gpa?: string;
  period: string;
  location: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  category: 'fullstack' | 'creative-ai' | 'devops';
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: string;
  description: string;
  image: string;
  githubUrl: string;
  techStack: string[];
}

export interface TechItem {
  name: string;
  category: 'technical' | 'tools';
  accent: string;
}

export interface CertificateItem {
  id: string;
  issuer: string;
  date: string;
  title: string;
  subtitle: string;
  credentialCode: string;
  category: string;
  image: string;
}

export interface PortfolioContent {
  navItems: NavItem[];
  hero: {
    name: string;
    role: string;
    location: string;
    tagline: string;
    viewProjectsCta: string;
    contactCta: string;
    modernPrefix: string;
    kineticRoles: { ghost: string; main: string }[];
    statsHeading: string;
    statsDegree: string;
    statsRolesLabel: string;
    statsProjectsLabel: string;
    aboutLabel: string;
    aboutHeading: string;
    aboutText: string;
    aboutPillars: string[];
    educationSubtitle: string;
    educationHeading: string;
    education: EducationItem[];
  };
  experienceSection: {
    kicker: string;
    heading: string;
    subtitle: string;
    showDetails: string;
    hideDetails: string;
    items: ExperienceItem[];
  };
  projectsSection: {
    kicker: string;
    heading: string;
    subtitle: string;
    expandPreview: string;
    detailsBtn: string;
    githubBtn: string;
    items: ProjectItem[];
  };
  skillsSection: {
    kicker: string;
    heading: string;
    techTitle: string;
    techSubtitle: string;
    toolsTitle: string;
    toolsSubtitle: string;
    certsTitle: string;
    certsSubtitle: string;
    certsCountSuffix: string;
    certBadgeLabel: string;
    certPreviewBtn: string;
    certificates: CertificateItem[];
  };
  contactSection: {
    kicker: string;
    heading: string;
    descriptionPrefix: string;
    roleOne: string;
    roleTwo: string;
    descriptionMiddle: string;
    descriptionSuffix: string;
    emailLabel: string;
    copyEmailBtn: string;
    copiedBtn: string;
    copiedToast: string;
    phoneLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    location: string;
    copyrightSuffix: string;
    backToTop: string;
  };
  modal: {
    closeLabel: string;
    closeBtn: string;
    githubRepoBtn: string;
    certHeader: string;
    awardedTo: string;
  };
}

export const HERO_IMAGE_PATH = '/src/assets/images/profile-picture/me.png';

export const TECHNICAL_SKILLS: TechItem[] = [
  { name: 'Next.js', category: 'technical', accent: '#c084fc' },
  { name: 'Laravel', category: 'technical', accent: '#a855f7' },
  { name: 'PostgreSQL', category: 'technical', accent: '#818cf8' },
  { name: 'MySQL', category: 'technical', accent: '#a855f7' },
  { name: 'JavaScript', category: 'technical', accent: '#c084fc' },
  { name: 'PHP', category: 'technical', accent: '#818cf8' },
  { name: 'Python', category: 'technical', accent: '#c084fc' },
];

export const TOOL_PLATFORMS: TechItem[] = [
  { name: 'Visual Studio Code', category: 'tools', accent: '#a855f7' },
  { name: 'Git', category: 'tools', accent: '#c084fc' },
  { name: 'Docker', category: 'tools', accent: '#818cf8' },
  { name: 'Figma', category: 'tools', accent: '#c084fc' },
  { name: 'Supabase', category: 'tools', accent: '#a855f7' },
  { name: 'Adobe Premiere', category: 'tools', accent: '#c084fc' },
  { name: 'CapCut', category: 'tools', accent: '#818cf8' },
];

export const CONTACT_DATA = {
  email: 'syahfrianarrafi@gmail.com',
  phoneDisplay: '081282644995',
  linkedinLabel: 'Syahfrian Arrafi',
  linkedinUrl: 'https://linkedin.com/in/syahfrian-arrafi',
  githubLabel: 'Syahfrianss',
  githubUrl: 'https://github.com/Syahfrianss',
};

export const PORTFOLIO_CONTENT: Record<Language, PortfolioContent> = {
  en: {
    navItems: [
      { id: 'profile', label: 'Profile', href: '#profile' },
      { id: 'experience', label: 'Experience', href: '#experience' },
      { id: 'projects', label: 'Projects', href: '#projects' },
      { id: 'skills-achievements', label: 'Skills & Achievements', href: '#skills-achievements' },
      { id: 'collaborate', label: "Let's Collaborate", href: '#collaborate' },
    ],
    hero: {
      name: 'Achmad Syahfrian Arrafi',
      role: 'Fullstack Developer & Informatic Systems',
      location: 'Malang Regency, East Java',
      tagline:
        'Combining modern web architecture, precision database engineering, and intelligent AI-powered digital solutions.',
      viewProjectsCta: 'View Projects',
      contactCta: 'Contact Me',
      modernPrefix: 'A Modern',
      kineticRoles: [
        { ghost: 'AI ENGINEER', main: 'FULLSTACK DEV' },
        { ghost: 'NEXT.JS & LARAVEL', main: 'WEB ARCHITECT' },
        { ghost: 'INFORMATIC SYSTEMS', main: 'RAG AI BUILDER' },
      ],
      statsHeading: 'Academic & Engineering',
      statsDegree: 'B.Sc. Information Systems · UNMER Malang',
      statsRolesLabel: 'Industry Roles',
      statsProjectsLabel: 'Key Projects',
      aboutLabel: 'About Me',
      aboutHeading: 'Building Scalable & Precision Fullstack Web Solutions',
      aboutText:
        'Information Systems Bachelor graduate from Universitas Merdeka Malang (GPA 3.74/4.00). Experienced in web application development, database management, and end-to-end software engineering processes, along with additional expertise in AI and digital content. Adaptable, detail-oriented, creative, analytical, and ready to contribute professionally.',
      aboutPillars: ['Adaptable & Analytical', 'Web & Database Engineering', 'AI & Digital Content'],
      educationSubtitle: 'Academic Background',
      educationHeading: 'Education',
      education: [
        {
          id: 'unmer',
          institution: 'Universitas Merdeka Malang',
          degree: 'B.Sc. in Information Systems',
          gpa: 'GPA: 3.74/4.00',
          period: '2022 – 2026',
          location: 'Malang, East Java',
        },
        {
          id: 'smkn5',
          institution: 'SMK Negeri 5 Malang',
          degree: 'Software Engineering',
          period: '2019 – 2022',
          location: 'Malang, East Java',
        },
        {
          id: 'smpbss',
          institution: 'SMP Brawijaya Smart School',
          degree: '',
          period: '2016 – 2019',
          location: 'Malang, East Java',
        },
        {
          id: 'sdbani',
          institution: 'SD Islam Bani Hasyim',
          degree: '',
          period: '2010 – 2016',
          location: 'Malang, East Java',
        },
      ],
    },
    experienceSection: {
      kicker: '',
      heading: 'Experience',
      subtitle:
        '',
      showDetails: 'View Details',
      hideDetails: 'Hide Details',
      items: [
        {
          id: 'karya-babatan',
          company: 'CV Karya Babatan',
          role: 'Freelance Fullstack Developer',
          period: 'April 2026 – July 2026',
          location: 'Malang, East Java',
          category: 'fullstack',
          highlights: [
            'Designed and developed a corporate web application using Next.js, Supabase, and PostgreSQL to elevate the company’s digital presence.',
            'Implemented a real-time AI chatbot feature as a digital assistant for website visitors.',
            'Built a Custom CMS (Content Management System) for streamlined internal content administration.',
            'Integrated the chatbot with Retrieval-Augmented Generation (RAG) so AI responses remain grounded in official company documents and minimize hallucination.',
          ],
          tags: ['Next.js', 'Supabase', 'PostgreSQL', 'Custom CMS', 'Chatbot'],
        },
        {
          id: 'avatara',
          company: 'PT. Avatara Generasi Istimewa',
          role: 'Creative Content & Livestreaming Assistant Intern',
          period: 'May 2025 – Dec 2025',
          location: 'Malang, East Java',
          category: 'creative-ai',
          highlights: [
            'Operated and managed AI-powered faceswap and rotator livestream sessions on TikTok across multiple affiliate accounts (F&B, beauty, electronics) using AvataraLabs, including real-time performance monitoring and camera setup.',
            'Drafted content scripts and AI storytelling flows with AvataraLabs while producing video and audio assets for TikTok affiliate channels.',
            'Created AI-driven visual content from image assets using Symphony AI, generated voiceovers with AI audio tools, and edited videos in CapCut.',
            'Conducted content ideation and strategy research tailored for affiliate niches (3C & Electronics, Food & Beverage, Fashion).',
          ],
          tags: ['AvataraLabs', 'Symphony AI', 'CapCut', 'AI Livestream', 'Content Strategy'],
        },
        {
          id: 'ptim-unmer',
          company: 'Center for Information Technology & Multimedia UNMER',
          role: 'Web Development Intern',
          period: 'Oct 2024 – Jan 2025',
          location: 'Malang, East Java',
          category: 'devops',
          highlights: [
            'Built a full-stack CRUD web application using Laravel 11 and PostgreSQL with Ajax and DataTables integration inside a Dockerized environment.',
            'Migrated local XAMPP applications to Docker-based infrastructure to improve development efficiency and environment consistency.',
            'Implemented role-based authentication via Laravel Breeze with separate login and registration flows for administrators and general users.',
            'Configured automated CI/CD deployment pipelines using GitLab and practiced core DevOps & DevSecOps workflows.',
          ],
          tags: ['Laravel 11', 'PostgreSQL', 'Docker', 'Ajax & DataTables', 'GitLab CI/CD'],
        },
        {
          id: 'fti-unmer',
          company: 'Faculty of Information Technology UNMER',
          role: 'Web Development Intern',
          period: 'March 2024 – August 2024',
          location: 'Malang, East Java',
          category: 'fullstack',
          highlights: [
            'Migrated the official Faculty of Information Technology website from WordPress to modern Next.js as part of the frontend engineering team to improve speed and scalability.',
            'Developed and styled core UI components (Navbar, Header, Footer, and Homepage sections) using Next.js and CSS.',
            'Collaborated closely with frontend and backend engineers using Git for task distribution and code reviews.',
          ],
          tags: ['Next.js', 'CSS', 'UI Redesign', 'Git Collaboration','Frontend Development'],
        },
      ],
    },
    projectsSection: {
      kicker: '',
      heading: 'Projects',
      subtitle:
        '',
      expandPreview: 'Expand Preview',
      detailsBtn: 'Details',
      githubBtn: 'GitHub',
      items: [
        {
          id: 'proj-karya-babatan',
          title: 'Company Profile, Custom CMS & Chatbot',
          client: 'CV Karya Babatan',
          category: 'Fullstack Web',
          description:
            'A digital corporate information platform equipped with a Custom CMS for autonomous content management and a RAG-based AI virtual assistant that answers visitor questions in real time grounded in official company documents.',
          image: '/src/assets/images/mockupkyb.png',
          githubUrl: 'https://github.com/Syahfrianss/kyb-company-profile',
          techStack: ['Next.js', 'Supabase', 'PostgreSQL', 'Chatbot'],
        },
        {
          id: 'proj-sistem-manajemen',
          title: 'Integrated Data Management System',
          client: '',
          category: 'Backend Web',
          description:
            'A full-stack CRUD web application featuring real-time data operations via Ajax & DataTables, multi-role authentication (Admin & User), Docker containerization, and automated CI/CD pipelines through GitLab.',
          image: '/src/assets/images/mockupcrud.png',
          githubUrl: 'https://github.com/Syahfrianss/project-crud',
          techStack: ['Laravel 11', 'PostgreSQL', 'Docker', 'GitLab CI/CD', 'Ajax'],
        },
        {
          id: 'proj-penggajian-web',
          title: 'Employee Payroll Website',
          client: '',
          category: 'Fullstack Web',
          description:
            'web-based payroll management system designed to streamline employee salary processing, featuring secure authentication, role-based access, and comprehensive reporting tools.',
          image: '/src/assets/images/mockuppenggajian.png',
          githubUrl: 'https://github.com/Syahfrianss/ci-penggajian-web',
          techStack: ['Codeigniter 3', 'PHP', 'MySQL'],
        },
        {
          id: 'proj-pengaduan-web',
          title: 'Public Complaint Website',
          client: '',
          category: 'Fullstack Web',
          description:
            'web-based public complaint management system that allows citizens to submit grievances, track their status, and receive timely responses from relevant authorities, enhancing transparency and civic engagement.',
          image: '/src/assets/images/mockuppengaduan.png',
          githubUrl: 'https://github.com/Syahfrianss/ci-pengaduan-masyarakat',
          techStack: ['Codeigniter 3', 'PHP', 'MySQL'],
        },
      ],
    },
    skillsSection: {
      kicker: '',
      heading: 'Skills & Achievements',
      techTitle: 'Technical Skills',
      techSubtitle: 'Programming languages, frameworks, and database systems',
      toolsTitle: 'Tools & Platforms',
      toolsSubtitle: 'Development tooling, UI design, and media editing suite',
      certsTitle: 'Certifications & Achievements',
      certsSubtitle: 'Click any certificate card to view its full-size preview.',
      certsCountSuffix: 'Certificates & Seminars',
      certBadgeLabel: 'Official Certificate',
      certPreviewBtn: 'Preview',
      certificates: [
        {
          id: 'sertif-senasif-10',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/senasif10.jpg',
        },
        {
          id: 'sertif-cyber-academy',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/cyberacademy.jpg',
        },
        {
          id: 'sertif-dicoding1',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/dicoding1.jpg',
        },
        {
          id: 'sertif-dicoding2',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/dicoding2.jpg',
        },
        {
          id: 'sertif-dicoding3',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/dicoding3.jpg',
        },
        {
          id: 'sertif-dicoding4',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/dicoding4.jpg',
        },
        {
          id: 'sertif-dicoding5',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/dicoding5.jpg',
        },
        {
          id: 'sertif-huawei',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/huawei.jpg',
        },
        {
          id: 'sertif-panitia-pkkmb',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/panitiapkkmb.jpg',
        },
        {
          id: 'sertif-panitia-webinar',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/panitiawebinar.jpg',
        },
        {
          id: 'sertif-seminar-pelatihan',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/seminar-pelatihan.jpg',
        },
        {
          id: 'sertif-senasif9',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/senasif-9.jpg',
        },
        {
          id: 'sertif-senasif6',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/senasif6.jpg',
        },
        {
          id: 'sertif-bem',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/sertif-bem.jpg',
        },
        {
          id: 'sertif-magang-avatara',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/sertif-magang-avatara.jpg',
        },
        {
          id: 'sertif-magang-fti',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/sertif-magang-fti.jpg',
        },
        {
          id: 'sertif-magang-pusim',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/sertif-magang-pusim.jpg',
        },
        {
          id: 'sertif-panitia-ftifest',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/sertif-panitia-ftifest.jpg',
        },
        {
          id: 'sertif-pelatihan',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/sertif-pelatihan.jpg',
        },
        {
          id: 'sertif-visiting-lecture',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/visiting-lecture.jpg',
        },
      ],
    },
    contactSection: {
      kicker: "",
      heading: 'Build Your Next Digital Product With Me',
      descriptionPrefix: 'Open to professional opportunities as a ',
      roleOne: 'Fullstack Developer',
      roleTwo: 'Frontend / Backend Web Developer',
      descriptionMiddle: ', and ',
      descriptionSuffix: 'freelance web application projects.',
      emailLabel: 'Email',
      copyEmailBtn: 'Copy Email',
      copiedBtn: 'Copied',
      copiedToast: 'Email copied!',
      phoneLabel: '',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      location: 'Malang Regency, East Java, Indonesia',
      copyrightSuffix: 'All rights reserved.',
      backToTop: 'Back to Top',
    },
    modal: {
      closeLabel: 'Close preview',
      closeBtn: 'Close Preview',
      githubRepoBtn: 'GitHub Repository',
      certHeader: 'Certificate & Recognition',
      awardedTo: 'Awarded to',
    },
  },
  id: {
    navItems: [
      { id: 'profile', label: 'Profil', href: '#profile' },
      { id: 'experience', label: 'Pengalaman', href: '#experience' },
      { id: 'projects', label: 'Project', href: '#projects' },
      { id: 'skills-achievements', label: 'Keahlian & Prestasi', href: '#skills-achievements' },
      { id: 'collaborate', label: 'Mari Berkolaborasi', href: '#collaborate' },
    ],
    hero: {
      name: 'Achmad Syahfrian Arrafi',
      role: 'Fullstack Developer & Informatic Systems',
      location: 'Kab. Malang, Jawa Timur',
      tagline:
        'Menggabungkan arsitektur web modern, pengelolaan basis data yang presisi, serta integrasi sistem cerdas berbasis AI.',
      viewProjectsCta: 'Lihat Project',
      contactCta: 'Hubungi Saya',
      modernPrefix: 'A Modern',
      kineticRoles: [
        { ghost: 'AI ENGINEER', main: 'FULLSTACK DEV' },
        { ghost: 'NEXT.JS & LARAVEL', main: 'WEB ARCHITECT' },
        { ghost: 'INFORMATIC SYSTEMS', main: 'RAG AI BUILDER' },
      ],
      statsHeading: 'Akademik & Rekayasa',
      statsDegree: 'S1 Sistem Informasi · UNMER Malang',
      statsRolesLabel: 'Pengalaman Industri',
      statsProjectsLabel: 'Project Utama',
      aboutLabel: 'Tentang Saya',
      aboutHeading: 'Membangun Solusi Web Fullstack yang Skalabel & Presisi',
      aboutText:
        'Fresh graduate lulusan S1 Sistem Informasi Universitas Merdeka Malang (IPK 3.74/4.00). Memiliki pengalaman dalam pengembangan aplikasi berbasis web, pengelolaan basis data, dan proses pengembangan perangkat lunak, serta wawasan tambahan tentang AI dan konten digital. Adaptif, teliti, kreatif, memiliki kemampuan berpikir analitis, dan siap berkontribusi secara profesional.',
      aboutPillars: ['Adaptif & Analitis', 'Pengembangan Web & Basis Data', 'AI & Konten Digital'],
      educationSubtitle: 'Latar Belakang Akademik',
      educationHeading: 'Pendidikan',
      education: [
        {
          id: 'unmer',
          institution: 'Universitas Merdeka Malang',
          degree: 'S1 Sistem Informasi',
          gpa: 'IPK: 3.74/4.00',
          period: '2022 – 2026',
          location: 'Malang, Jawa Timur',
        },
        {
          id: 'smkn5',
          institution: 'SMK Negeri 5 Malang',
          degree: 'Jurusan Rekayasa Perangkat Lunak',
          period: '2019 – 2022',
          location: 'Malang, Jawa Timur',
        },
        {
          id: 'smpbss',
          institution: 'SMP Brawijaya Smart School',
          degree: '',
          period: '2016 – 2019',
          location: 'Malang, Jawa Timur',
        },
        {
          id: 'sdbani',
          institution: 'SD Islam Bani Hasyim',
          degree: '',
          period: '2010 – 2016',
          location: 'Malang, Jawa Timur',
        },
      ],
    },
    experienceSection: {
      kicker: ' ',
      heading: 'Pengalaman',
      subtitle:
        '',
      showDetails: 'Lihat Detail',
      hideDetails: 'Sembunyikan Detail',
      items: [
        {
          id: 'karya-babatan',
          company: 'CV Karya Babatan',
          role: 'Freelance Fullstack Developer',
          period: 'April 2026 – Juli 2026',
          location: 'Malang, Jawa Timur',
          category: 'fullstack',
          highlights: [
            'Merancang dan mengembangkan aplikasi website menggunakan Next.js, Supabase, dan PostgreSQL untuk meningkatkan media informasi digital perusahaan.',
            'Menerapkan fitur chatbot sebagai asisten digital real-time bagi pengunjung website.',
            'Membuat Custom CMS (Content Management System) untuk pengelolaan konten website.',
            'Mengintegrasikan sistem chatbot menggunakan metode RAG (Retrieval-Augmented Generation) agar jawaban AI relevan berdasarkan dokumen perusahaan serta mengurangi risiko halusinasi.',
          ],
          tags: ['Next.js', 'Supabase', 'PostgreSQL', 'Custom CMS', 'Chatbot'],
        },
        {
          id: 'avatara',
          company: 'PT. Avatara Generasi Istimewa',
          role: 'Magang Konten Kreatif & Livestreaming Assistant',
          period: 'Mei 2025 – Des 2025',
          location: 'Malang, Jawa Timur',
          category: 'creative-ai',
          highlights: [
            'Mengoperasikan dan mengelola sesi livestream faceswap & rotator berbasis AI di TikTok pada berbagai akun afiliasi (F&B, kecantikan, elektronik) menggunakan AvataraLabs, termasuk pemantauan performa real-time dan pengaturan kamera.',
            'Menyusun naskah konten dan alur cerita AI menggunakan AvataraLabs serta menghasilkan aset video dan audio untuk akun afiliasi TikTok.',
            'Membuat konten AI dari aset gambar menggunakan Symphony AI, mengisi suara naskah dengan AI audio generator, dan mengedit video di CapCut.',
            'Melakukan riset ide dan strategi konten untuk akun afiliasi (3C & Elektronik, Makanan & Minuman, Fashion).',
          ],
          tags: ['AvataraLabs', 'Symphony AI', 'CapCut', 'AI Livestream', 'Content Strategy'],
        },
        {
          id: 'ptim-unmer',
          company: 'Pusat Teknologi Informasi dan Multimedia UNMER',
          role: 'Magang Pengembangan Web',
          period: 'Okt 2024 – Jan 2025',
          location: 'Malang, Jawa Timur',
          category: 'devops',
          highlights: [
            'Membangun aplikasi web CRUD full-stack menggunakan Laravel 11 dan PostgreSQL dengan integrasi Ajax dan DataTables dalam lingkungan Docker.',
            'Memigrasikan aplikasi XAMPP lokal ke infrastruktur berbasis Docker untuk meningkatkan efisiensi pengembangan dan konsistensi lingkungan.',
            'Mengimplementasikan autentikasi berbasis peran (role-based) menggunakan Laravel Breeze dengan alur login/registrasi terpisah untuk admin dan pengguna umum.',
            'Mengonfigurasi pipeline deployment CI/CD menggunakan GitLab serta mempelajari alur kerja dasar DevOps & DevSecOps.',
          ],
          tags: ['Laravel 11', 'PostgreSQL', 'Docker', 'Ajax & DataTables', 'GitLab CI/CD'],
        },
        {
          id: 'fti-unmer',
          company: 'Fakultas Teknologi Informasi UNMER',
          role: 'Magang Pengembangan Web',
          period: 'Maret 2024 – Agustus 2024',
          location: 'Malang, Jawa Timur',
          category: 'fullstack',
          highlights: [
            'Memigrasikan situs web resmi Fakultas Teknologi Informasi dari WordPress ke Next.js modern sebagai anggota tim frontend untuk meningkatkan performa dan skalabilitas.',
            'Mengembangkan dan menata komponen UI utama (Navbar, Header, Footer, dan bagian beranda) menggunakan Next.js dan CSS.',
            'Berkolaborasi dengan tim frontend dan backend menggunakan Git untuk pembagian tugas dan code review.',
          ],
          tags: ['Next.js', 'CSS', 'UI Redesign', 'Git Collaboration','Frontend Development'],
        },
      ],
    },
    projectsSection: {
      kicker: '',
      heading: 'Project',
      subtitle:
        '',
      expandPreview: 'Perbesar Preview',
      detailsBtn: 'Detail',
      githubBtn: 'GitHub',
      items: [
        {
          id: 'proj-karya-babatan',
          title: 'Company Profile, Custom CMS & Chatbot',
          client: 'CV Karya Babatan',
          category: 'Fullstack Web',
          description:
            'Platform informasi digital perusahaan yang dilengkapi Custom CMS untuk manajemen konten mandiri serta asisten virtual AI berbasis metode RAG yang menjawab pertanyaan pengunjung secara real-time berdasarkan dokumen resmi perusahaan.',
          image: '/src/assets/images/mockupkyb.png',
          githubUrl: 'https://github.com/Syahfrianss/kyb-company-profile',
          techStack: ['Next.js', 'Supabase', 'PostgreSQL', 'Chatbot'],
        },
        {
          id: 'proj-sistem-manajemen',
          title: 'Sistem Manajemen Data Terpadu',
          client: '',
          category: 'Backend Web',
          description:
            'Aplikasi web CRUD full-stack dengan manajemen data real-time menggunakan Ajax & DataTables, sistem autentikasi multi-role (Admin & User), kontainerisasi Docker, serta otomasi CI/CD melalui GitLab.',
          image: '/src/assets/images/mockupcrud.png',
          githubUrl: 'https://github.com/Syahfrianss/project-crud',
          techStack: ['Laravel 11', 'PostgreSQL', 'Docker', 'GitLab CI/CD', 'Ajax'],
        },
        {
          id: 'proj-penggajian-web',
          title: 'Sistem Informasi Penggajian Karyawan',
          client: '',
          category: 'Fullstack Web',
          description:
            'Aplikasi penggjaian berbasis web untuk manajemen data karyawan, perhitungan gaji, dan laporan penggajian secara real-time.',
          image: '/src/assets/images/mockuppenggajian.png',
          githubUrl: 'https://github.com/Syahfrianss/ci-penggajian-web',
          techStack: ['Codeigniter 3', 'PHP', 'MySQL'],
        },
        {
          id: 'proj-pengaduan-web',
          title: 'Sistem Informasi Pengaduan Masyarakat',
          client: '',
          category: 'Fullstack Web',
          description:
            'Aplikasi pengaduan berbasis web untuk manajemen data pengaduan masyarakat, pelacakan status pengaduan, dan laporan pengaduan secara real-time.',
          image: '/src/assets/images/mockuppengaduan.png',
          githubUrl: 'https://github.com/Syahfrianss/ci-pengaduan-masyarakat',
          techStack: ['Codeigniter 3', 'PHP', 'MySQL'],
        },
      ],
    },
    skillsSection: {
      kicker: '',
      heading: 'Keahlian & Prestasi',
      techTitle: 'Keahlian Teknis',
      techSubtitle: 'Bahasa pemrograman, framework, dan sistem basis data',
      toolsTitle: 'Tools & Platform',
      toolsSubtitle: 'Perangkat pengembangan, desain antarmuka, dan produksi media',
      certsTitle: 'Sertifikasi & Prestasi',
      certsSubtitle: 'Klik kartu sertifikat untuk melihat pratinjau ukuran penuh.',
      certsCountSuffix: 'Sertifikat & Seminar',
      certBadgeLabel: 'Sertifikat Resmi',
      certPreviewBtn: 'Preview',
      certificates: [
        {
          id: 'sertif-senasif-10',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/senasif10.jpg',
        },
        {
          id: 'sertif-cyber-academy',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/cyberacademy.jpg',
        },
        {
          id: 'sertif-dicoding1',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/dicoding1.jpg',
        },
        {
          id: 'sertif-dicoding2',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/dicoding2.jpg',
        },
        {
          id: 'sertif-dicoding3',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/dicoding3.jpg',
        },
        {
          id: 'sertif-dicoding4',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/dicoding4.jpg',
        },
        {
          id: 'sertif-dicoding5',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/dicoding5.jpg',
        },
        {
          id: 'sertif-huawei',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/huawei.jpg',
        },
        {
          id: 'sertif-panitia-pkkmb',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/panitiapkkmb.jpg',
        },
        {
          id: 'sertif-panitia-webinar',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/panitiawebinar.jpg',
        },
        {
          id: 'sertif-seminar-pelatihan',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/seminar-pelatihan.jpg',
        },
        {
          id: 'sertif-senasif9',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/senasif-9.jpg',
        },
        {
          id: 'sertif-senasif6',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/senasif6.jpg',
        },
        {
          id: 'sertif-bem',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/sertif-bem.jpg',
        },
        {
          id: 'sertif-magang-avatara',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/sertif-magang-avatara.jpg',
        },
        {
          id: 'sertif-magang-fti',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/sertif-magang-fti.jpg',
        },
        {
          id: 'sertif-magang-pusim',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/sertif-magang-pusim.jpg',
        },
        {
          id: 'sertif-panitia-ftifest',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/sertif-panitia-ftifest.jpg',
        },
        {
          id: 'sertif-pelatihan',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/sertif-pelatihan.jpg',
        },
        {
          id: 'sertif-visiting-lecture',
          issuer: '',
          date: '',
          title: '',
          subtitle:
            '',
          credentialCode: '',
          category: '',
          image: '/src/assets/images/certificate/visiting-lecture.jpg',
        },
      ],
    },
    contactSection: {
      kicker: '',
      heading: 'Bangun Produk Digital Bersama Saya',
      descriptionPrefix: 'Terbuka untuk peluang kerja profesional sebagai ',
      roleOne: 'Fullstack Developer',
      roleTwo: 'Frontend / Backend Web Developer',
      descriptionMiddle: ', maupun kolaborasi ',
      descriptionSuffix: 'proyek freelance pengembangan aplikasi web.',
      emailLabel: 'Email',
      copyEmailBtn: 'Copy Email',
      copiedBtn: 'Disalin',
      copiedToast: 'Email disalin!',
      phoneLabel: '',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      location: 'Kab. Malang, Jawa Timur',
      copyrightSuffix: 'Seluruh hak cipta dilindungi.',
      backToTop: 'Kembali ke Atas',
    },
    modal: {
      closeLabel: 'Tutup preview',
      closeBtn: 'Tutup Preview',
      githubRepoBtn: 'Repositori GitHub',
      certHeader: 'Sertifikat & Penghargaan',
      awardedTo: 'Diberikan kepada',
    },
  },
};
