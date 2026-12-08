export const profile = {
  name: 'Dhineshkumar M',
  initials: 'DM',
  headline: 'Temenos T24 Environment Management & Support',
  role: 'Technical Consultant – T24 Environment Management & Support',
  organization: 'Orion Innovation (Formerly Banktech Software Services)',
  tenure: 'Feb 2022 – Apr 2026',
  experienceYears: '4.3+',
  implementationsCount: '6+',
  email: 'dhineshkumar281199@gmail.com',
  phone: '8608657302',
  linkedin: 'https://www.linkedin.com/in/dhineshkum',
  github: 'https://github.com/Dhin1esh',
  location: 'Chennai, India',
  summary:
    'Dedicated and results-driven IT Professional with over 4.3 years of experience specializing in Temenos T24/Transact administration, environment management, and deployment across non-cloud, hybrid, and containerized infrastructures. Proven track record leading 6+ major client banking implementations across Africa and the Middle East. Collaborated with Temenos and vendor-managed teams to align deployment practices with IT standards, while driving DevOps adoption to enhance scalability and performance.',
};

export const highlights = [
  { label: 'Experience', value: '4.3+ Years', detail: 'Temenos T24 / Transact' },
  { label: 'Client Rollouts', value: '6+ Banks', detail: 'Africa, Middle East & Asia' },
  { label: 'T24 Releases', value: 'R17 – R25', detail: 'TAFC & TAFJ Environments' },
  { label: 'Infrastructure', value: 'Cloud & Hybrid', detail: 'AWS · OpenShift · K8s' },
];

export const competencies = [
  {
    category: 'Core Banking (Temenos T24)',
    description:
      'End-to-end Transact environment administration, release upgrades, and batch operations.',
    items: [
      'Temenos T24 Releases (TAFJ)',
      'Package Management (BCON, DSF, DL.DEFINE)',
      'Open Financial Services (OFS)',
      'Transact Architecture Setup & Config',
      'JBoss Implementation & Configuration',
      'T24 Front-end (Enquiries, Versions, Menus)',
      'Close of Business (COB) Operations',
      'T24 Core Updates & Product Installation',
    ],
  },
  {
    category: 'Cloud & Containers',
    description:
      'Deploying and scaling containerized banking workloads across managed cloud and enterprise PaaS.',
    items: [
      'AWS Cloud (EC2, RDS, ECR, EKS)',
      'RedHat OpenShift',
      'Docker',
      'Kubernetes',
    ],
  },
  {
    category: 'CI/CD & Version Control',
    description:
      'Automating package delivery pipelines and maintaining clean source synchronization.',
    items: ['Git & GitHub', 'GitLab CI/CD', 'Jenkins'],
  },
  {
    category: 'Systems & Scripting',
    description:
      'Reliable server administration and Bash automation to minimize maintenance downtime.',
    items: ['Linux / Unix Administration', 'Shell & Bash Scripting'],
  },
];

export const projects = [
  {
    id: 'nouvobanq',
    client: 'Nouvobanq',
    region: 'Seychelles',
    role: 'T24 Environment Management & Support',
    period: 'Dec 2025 – Apr 2026',
    category: 'OpenShift & CI/CD',
    technologies: ['R25 TAFJ', 'GitLab CI/CD', 'Temenos PACS', 'OpenShift'],
    summary:
      'Led R25 TAFJ environment management and automated GitLab CI/CD delivery pipelines on OpenShift.',
    responsibilities: [
      'Performed COB operations, environment restarts, package deployments, and service restarts across multiple environments based on operational requirements.',
      'Streamlined application delivery by executing automated CI/CD pipelines with GitLab, minimizing manual deployment errors.',
      'Managed environments, including troubleshooting and analysis of system issues, and provided first-level support to Transact, DM, Interface, and Infrastructure teams.',
      'Prepared deployment documentation and proof-of-concept (POC) documents for implementation activities.',
      'Coordinated with the Temenos PACS team to implement solutions and fixes in the environment.',
      'Supported the infrastructure team in the setup and preparation of new environments.',
      'Installed product updates and upgrades for Temenos T24 systems.',
    ],
  },
  {
    id: 'vista-mozambique',
    client: 'Vista Bank',
    region: 'Mozambique',
    role: 'T24 Environment Management & Support',
    period: 'Jun 2025 – Jan 2026',
    category: 'JBoss & Core T24',
    technologies: ['R17 TAFC to R24 TAFJ', 'JBoss', 'Bash Scripting'],
    summary:
      'Directed TAFC-to-TAFJ environment upgrades, JBoss Transact Browser setup, and Bash restart automation.',
    responsibilities: [
      'Installed and configured Temenos T24 Transact Browser using JBoss across test and production environments.',
      'Executed and monitored COB (Close of Business) processes, troubleshooting performance and batch issues to maintain system stability.',
      'Managed backup, restoration, and area creation for T24 TAFJ databases.',
      'Monitored and tracked daily issues through the TCSP support portal.',
      'Optimized operational efficiency by developing custom Bash scripts to automate JBoss restart procedures, reducing system maintenance downtime.',
    ],
  },
  {
    id: 'boubyan-kuwait',
    client: 'Boubyan Bank',
    region: 'Kuwait',
    role: 'T24 Environment Management & Support',
    period: 'Dec 2024 – Jul 2025',
    category: 'OpenShift & CI/CD',
    technologies: ['R24 TAFJ', 'OpenShift', 'GitHub'],
    summary:
      'Managed DSF package deployments, JAR/WAR image builds, and OpenShift environment operations.',
    responsibilities: [
      'Managed DSF package deployments for Temenos T24 across multiple environments, troubleshooting deployment issues.',
      'Built and configured JAR/WAR deployment images and implemented required configuration changes.',
      'Supported the team in working with OpenShift environments and deployment procedures.',
      'Assisted with manual cloud deployments and environment setup for client systems.',
      'Initiated and monitored COB processes for testing and reporting activities.',
      'Prepared and maintained technical documentation, including installation guides and deployment procedures.',
      'Troubleshot T24 Transact browser issues and performance problems.',
      'Maintained project artifacts and documentation in GitHub repositories.',
      'Configured and optimized local VDI environments to accelerate developer debugging cycles.',
    ],
  },
  {
    id: 'agb-gulf-africa',
    client: 'AGB Bank',
    region: 'Gulf Africa',
    role: 'T24 Environment Management & Support',
    period: 'Apr 2024 – Dec 2024',
    category: 'AWS & Containers',
    technologies: ['R23 TAFJ', 'AWS EC2', 'AWS RDS', 'Amazon ECR', 'Amazon EKS', 'Docker'],
    summary:
      'Containerized T24 application and web workloads with Docker and deployed to Amazon EKS.',
    responsibilities: [
      'Built T24 application and web container images using Docker and stored them in Amazon ECR, deploying them to Amazon Elastic Kubernetes Service (EKS) clusters.',
      'Assisted in provisioning EC2 and RDS resources in Amazon Web Services for database backup and scalable infrastructure setup.',
      'Supported installation of T24 microservices, DSF Package Manager, and Temenos Workbench in cloud environments.',
      'Delivered live support during T24 implementations, assisting the environment management team and ensuring system stability.',
      'Provided L1 support for deployment issues, troubleshooting configuration errors, deployment failures, and integration problems.',
      'Executed and monitored COB processes, identifying and resolving batch and performance issues.',
      'Prepared and deployed DSF packages and maintained technical documentation for deployment procedures and troubleshooting.',
    ],
  },
  {
    id: 'msb-vietnam',
    client: 'MSB Bank',
    region: 'Vietnam',
    role: 'T24 Environment Management & Support',
    period: 'Jun 2023 – May 2024',
    category: 'JBoss & Core T24',
    technologies: ['R22 TAFJ', 'JBoss'],
    summary:
      'Oversaw COB job performance reporting, holiday table updates, and JBoss JAR/WAR deployments.',
    responsibilities: [
      'Initiated and monitored COB (Close of Business) processes in Temenos T24 environments, analyzing and resolving COB errors.',
      'Prepared COB performance reports based on job timings and updated T24 HOLIDAY tables to support COB processing.',
      'Managed deployment packages from development teams, ensuring proper packaging and applying required manual updates.',
      'Handled JAR/WAR deployments and log analysis in JBoss to troubleshoot configuration and deployment issues.',
      'Maintained source control synchronization and deployed patches in testing environments while preventing version conflicts.',
      'Provided live support during T24 implementations and assisted project teams with technical troubleshooting and solution design.',
    ],
  },
  {
    id: 'vista-burkina-guinea',
    client: 'Vista Bank',
    region: 'Burkina & Guinea',
    role: 'Deployment & Technical Support',
    period: 'Feb 2022 – Jun 2023',
    category: 'JBoss & Core T24',
    technologies: ['R21 TAFJ', 'DSF / BCON', 'DL.DEFINE', 'JBoss', 'IRIS'],
    summary:
      'Delivered DSF/BCON/DL.DEFINE package deployments and T24/IRIS updates across Test, UAT, and Pre-Prod.',
    responsibilities: [
      'Managed DSF/BCON package deployments and DL.DEFINE setup in Temenos T24 (R19+), ensuring smooth deployments across test and production environments.',
      'Handled JAR/WAR deployments and configuration in JBoss, including log analysis and troubleshooting of deployment issues.',
      'Installed T24 and IRIS updates and supported deployments across Test, UAT, and Pre-Prod environments.',
      'Executed and monitored COB (Close of Business) processes, identifying and resolving performance and batch failures.',
      'Configured T24 holiday calendars and environment settings to support smooth transaction processing.',
      'Maintained deployment documentation and delivery standards, while supporting project teams with technical guidance and issue resolution.',
    ],
  },
];

export const education = {
  degree: 'Bachelor of Commerce (B.Com) in Computer Applications',
  institution: 'JayaGovind Harigopal Agarwal Agarsen College',
  graduationYear: '2020',
};
