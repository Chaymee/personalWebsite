export interface NavItem {
  label: string;
  href: string;
}

export interface Pillar {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  href: string;
}

export interface Pursuit {
  id: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  status: 'published' | 'under-construction';
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  highlights: string[];
}

export const SITE = {
  title: 'Jamieson Walker',
  domain: 'jamiesonwalker.com',
  description:
    'Senior Developer Advocate at Solace in Chicago. Former z/OS mainframe security engineer and big data researcher; CAD maker, 3D printer, woodworker, and homelab builder.',
  author: 'Jamieson Walker',
  location: 'Chicago, IL',
  email: 'engineering@jamiesonwalker.com',
  // Under construction — add your GitHub URL here when ready to link it publicly:
  githubUrl: '',
  linkedinUrl: 'https://www.linkedin.com/in/walkerjamieson',
  // Phone intentionally omitted from public web pages by default for privacy.
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Links', href: '/links' },
];

export const HOME_PILLARS: Pillar[] = [
  {
    id: 'systems',
    title: 'z/OS & Database Security',
    description:
      'Maintained z/OS software keeping the world’s and U.S.’s largest database systems safe, and built secure third-party web service login with z/OS credentials.',
    image: '/images/spot-systems.png',
    imageAlt: 'Retro cartoon gloved hand turning a 3D brushed-brass mainframe dial',
    tags: ['z/OS Security', 'C / Assembly'],
    href: '/projects?category=Systems+%26+Mainframe',
  },
  {
    id: 'bigdata',
    title: 'Big Data Research',
    description:
      'Researched how social media interactions around academic work can model the effectiveness and impact of research at Northern Illinois University.',
    image: '/images/spot-bigdata.png',
    imageAlt: 'Miniature cartoon magnetic tape reel next to a glowing 3D glass data cube',
    tags: ['Big Data', 'ACM/IEEE JCDL'],
    href: '/projects?category=Distributed+Systems+%26+AI',
  },
  {
    id: 'gtm',
    title: 'Sales Eng & Dev Advocacy',
    description:
      'Helped close complex Fortune 500 deals at Solace; now partnering with field, product, and leadership teams on developer content, conferences, and open source.',
    image: '/images/spot-gtm.png',
    imageAlt: 'Retro cartoon hand holding an orange megaphone beside a 3D brass terminal',
    tags: ['Fortune 500 GTM', 'Open Source'],
    href: '/projects?category=Content+%26+GTM',
  },
];

export const PERSONAL_PURSUITS: Pursuit[] = [
  {
    id: 'making',
    title: 'CAD, 3D Printing & Woodworking',
    description:
      'Designing useful tools, household item repairs, and toys or games in CAD—and bringing them to life with 3D printing and woodworking.',
    tags: ['CAD', '3D Printing', 'Woodworking'],
    href: '/blog/designing-in-cad-3d-printing-and-woodworking',
    status: 'under-construction',
  },
  {
    id: 'homelab',
    title: 'Family Homelab',
    description:
      'Running a homelab with applications that keep everyday life running smoothly for me and my family.',
    tags: ['Homelab', 'Self-Hosting'],
    href: '/blog/running-a-family-homelab',
    status: 'under-construction',
  },
];

export const RESUME = {
  name: 'Jamieson Walker',
  location: 'Chicago, IL',
  email: 'engineering@jamiesonwalker.com',
  linkedinLabel: 'linkedin.com/in/walkerjamieson',
  linkedinUrl: 'https://www.linkedin.com/in/walkerjamieson',
  experience: [
    {
      company: 'Solace',
      role: 'Senior Developer Advocate, Office of the CTO',
      period: 'August 2025 – Present',
      highlights: [
        'Increased adoption and expansion across $5M+ ARR accounts through technical workshops and demos connecting customer objectives to Solace capabilities.',
        'Expanded Solace’s technical influence globally by leading webinars, hackathons, workshops, and conference sessions on EDA, agentic AI, and distributed systems architecture.',
        'Made complex architecture topics accessible to developers through technical blogs, videos, demos, and community content.',
        'Influenced product and technical strategy by translating field, customer, and developer feedback into architecture requirements, product pilots, and engineering guidance.',
      ],
    },
    {
      company: 'Solace',
      role: 'Sales Engineer',
      period: 'June 2021 – August 2025',
      highlights: [
        'Drove technical wins across 3–5 $1M+ enterprise deals per quarter by removing technical objections, validating measurable outcomes, and aligning technical and business stakeholders.',
        'Proved technical and business value through customer-specific POCs and production architectures addressing performance, resiliency, integration, and modernization requirements.',
        'Enabled expansion within strategic accounts by building trusted relationships across developers, architects, and executives and identifying new technical use cases.',
        'Accelerated field technical engagements by creating reusable demos, reference architectures, and sizing tools for retail, airlines, and manufacturing, enabling Sales Engineers to rapidly prove customer use cases.',
      ],
    },
    {
      company: 'Broadcom Inc',
      role: 'Software Engineer',
      period: 'May 2018 – June 2021',
      highlights: [
        'Improved secure integration between mainframe and distributed applications by developing JWT-based authentication, privileged-access capabilities, and REST APIs for enterprise z/OS environments.',
        'Protected mission-critical Fortune 500 customers through level 1 and level 3 support, root-cause analysis, issue remediation, and rapid production fixes.',
        'Expanded Broadcom’s technical credibility by delivering industry conference sessions on TLS, PKI, digital certificates, and encryption leveraging hardware crypto co-processors.',
      ],
    },
  ] as ExperienceItem[],
  education: {
    school: 'Northern Illinois University, DeKalb, IL',
    degree: 'B.S. Computer Science, Summa Cum Laude, 2018',
    detail: 'Research Assistant: ACM/IEEE JCDL publication; Python-based large-scale data analysis lab.',
  },
  skills: [
    {
      group: 'Distributed Systems & Observability',
      items: [
        'OpenTelemetry',
        'Distributed Tracing',
        'Solace',
        'Kafka',
        'Datadog',
        'Databricks',
        'Event-Driven Architecture',
      ],
    },
    {
      group: 'Development & Cloud',
      items: [
        'Python',
        'Java',
        'Go',
        'C / Assembly',
        'z/OS Mainframe',
        'REST APIs',
        'Docker',
        'Kubernetes',
        'Terraform',
        'AWS',
        'LangChain',
        'Solace Agent Mesh',
      ],
    },
  ],
  awards: [
    'Solace Rookie Sales Engineer of the Year, 2022',
    'Eagle Scout, 2014',
  ],
};
