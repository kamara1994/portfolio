export interface Cert {
  name: string
  issuer: string
  date?: string
  certNum?: string
  status: 'earned' | 'progress'
  credlyUrl?: string
  expires?: string
  stackable?: boolean
}

export const certs: Cert[] = [
  {
    name: 'Security+',
    issuer: 'CompTIA',
    status: 'earned',
    credlyUrl: 'https://www.credly.com/badges/030d88e9-50df-4054-8d99-6a06286f6e51/public_url',
    date: 'March 2025',
    expires: 'March 2029',
  },
  {
    name: 'CCNA',
    issuer: 'Cisco',
    status: 'earned',
  },
  {
    name: 'Practical SOC Analyst Associate (PSAA)',
    issuer: 'TCM Security',
    date: 'March 26, 2026',
    certNum: '178154778',
    status: 'earned',
  },
  {
    name: 'PenTest+',
    issuer: 'CompTIA',
    status: 'earned',
    credlyUrl: 'https://www.credly.com/badges/97145db7-4c96-468c-ac8d-9382f432f731/public_url',
    date: 'March 2026',
    expires: 'March 2029',
  },
  {
    name: 'Network Vulnerability Assessment Professional (CNVP)',
    issuer: 'CompTIA',
    status: 'earned',
    stackable: true,
    credlyUrl: 'https://www.credly.com/badges/a2442824-312d-400c-8ae4-a4a843125025/public_url',
    date: 'March 2026',
    expires: 'March 2029',
  },
  {
    name: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    status: 'earned',
    date: 'December 2, 2026',
    credlyUrl: 'https://www.credly.com/badges/96bf2848-ad28-4122-a6c7-86a8a698cf6b/public_url',
    expires: 'December 2029',
  },
  {
    name: 'AWS Academy Graduate – Cloud Foundations',
    issuer: 'Amazon Web Services',
    status: 'earned',
    date: 'March 1, 2025',
    credlyUrl: 'https://www.credly.com/badges/dc685948-b584-4701-8738-8f12ca19c017/public_url',
  },
  {
    name: 'AWS Certified Security – Specialty',
    issuer: 'Amazon Web Services',
    status: 'earned',
    date: 'December 13, 2026',
    expires: 'December 13, 2029',
    credlyUrl: 'https://www.credly.com/badges/2e53bd8a-d83a-4380-95b9-a4c9f070846f',
  },
  {
    name: 'CompTIA Linux+',
    issuer: 'CompTIA',
    status: 'earned',
    date: 'December 12, 2026',
    expires: 'December 12, 2029',
    credlyUrl: 'https://www.credly.com/badges/1be97a6f-2cae-441a-b2d9-290cd746a338/public_url',
  },
  {
    name: "IS-100.c: Introduction to the Incident Command System, ICS-100",
    issuer: "FEMA",
    status: 'earned',
    date: "October 2026",
  },
  {
    name: "IS-700.b: An Introduction to the National Incident Management System (NIMS)",
    issuer: "FEMA",
    status: 'earned',
    date: "October 2026",
  },
  {
    name: "Career Success Certificate – Bronze",
    issuer: "BYU–Idaho Career Center",
    status: 'earned',
    date: "February 2025",
    expires: "February 2030",
  },
  {
    name: "Career Success Certificate – Silver",
    issuer: "BYU–Idaho Career Center",
    status: 'earned',
  },
  {
    name: "Career Success Certificate – Gold",
    issuer: "BYU–Idaho Career Center",
    status: 'earned',
    date: "December 11, 2026",
  },
]

export interface SkillGroup {
  title: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Security Operations',
    skills: [
      'Splunk SIEM',
      'Security Onion',
      'Incident Response',
      'Threat Hunting',
      'Alert Triage',
      'Log Analysis',
      'SIEM Rule Writing',
      'Packet Analysis',
      'Network Forensics',
      'Malware Triage',
      'Threat Intelligence',
    ],
  },
  {
    title: 'Cloud Security',
    skills: [
      'CloudWatch Logs and Alarms',
      'Amazon SNS',
      'AWS CLI',
      'IAM Policy Design',
      'S3 Security',
      'CloudWatch Alarms',
      'Terraform IaC',
      'CIS Benchmarks',
      'VPC Security',
    ],
  },
  {
    title: 'Penetration Testing',
    skills: [
      'Kali Linux',
      'Metasploit',
      'Burp Suite',
      'Nmap',
      'Nessus',
      'John the Ripper',
      'Hashcat',
      'Wireshark',
      'OSINT Techniques',
      'Vulnerability Assessment',
      'Exploit Development',
    ],
  },
  {
    title: 'Network Security',
    skills: [
      'Palo Alto NGFW',
      'FortiGate Firewall',
      'Zeek',
      'Suricata',
      'Scapy',
      'TCP/IP Protocols',
      'IDS/IPS Systems',
      'VPN Configuration',
      'Cisco IOS',
      'Packet Capture',
      'Traffic Analysis',
    ],
  },
  {
    title: 'Enterprise Networking',
    skills: [
      'Cisco CCNA',
      'OSPF Routing',
      'VRRP',
      'LACP EtherChannel',
      'VLAN Segmentation',
      'VTP',
      'SSH Hardening',
      'ACL Design',
      'DHCP Configuration',
      'NAT/PAT',
      'STP',
    ],
  },
  {
    title: 'AI & Automation',
    skills: [
      'Claude LLM API',
      'n8n Multi-Agent',
      'PyTorch',
      'Prompt Engineering',
      'AI Workflow Design',
      'Pinecone Vector DB',
      'Gemini Flash',
      'AI Security Automation',
      'Autonomous Agents',
      'RAG Pipelines',
    ],
  },
  {
    title: 'Scripting & Dev',
    skills: [
      'Python',
      'Bash / PowerShell',
      'REST APIs',
      'Next.js / React',
      'TypeScript',
      'Linux Admin',
      'Flask',
      'Docker',
      'Git / GitHub',
      'Terraform',
      'AWS CLI',
    ],
  },
  {
    title: 'Frameworks',
    skills: [
      'MITRE ATT&CK',
      'OWASP Top 10',
      'NIST CSF',
      'Kill Chain',
      'Diamond Model',
      'Zero Trust',
      'GRC Fundamentals',
      'CIS Benchmarks',
      'ISO 27001 Basics',
    ],
  },
]

export interface Experience {
  company: string
  role: string
  dates: string
  bullets: string[]
  current?: boolean
}

export const experiences: Experience[] = [
  {
    company: 'BYU-Idaho Online Learning',
    role: 'Online Teaching Assistant',
    dates: 'Current',
    current: true,
    bullets: [
      'Teaching assistant for ITM 375 (Security Assessments & DevOps) and ITM 350 (IT Management)',
    ],
  },
  {
    company: 'BYU-Idaho IT Help Desk',
    role: 'IT Support Technician',
    dates: '2025 — Present',
    current: true,
    bullets: [
      'Administered endpoint systems across enterprise Windows 10 environment supporting 10,000+ users',
      'Resolved 20+ technical support tickets weekly with 95%+ first-contact resolution rate',
      'Identified and escalated security-adjacent incidents including unauthorized access attempts and endpoint anomalies',
      'Maintained technical documentation and generated incident reports aligned with IT compliance requirements',
    ],
  },
  {
    company: 'ELITECOM Engineers Sierra Leone',
    role: 'Web Security Developer & Technology Lead',
    dates: '2024 — Present',
    current: true,
    bullets: [
      'Designed and developed the full company web platform using Next.js and Tailwind CSS with security-first architecture',
      'Defined cybersecurity guidelines and security controls for the organization\'s digital operations',
      'Managed secure deployment practices and ongoing web infrastructure for a multi-sector engineering firm',
    ],
  },
  {
    company: 'Heber J. Grant Peer Mentoring Program — BYU-Idaho',
    role: 'Project Coordinator',
    dates: '2024 — 2025',
    bullets: [
      'Coordinated program operations, scheduling, and compliance documentation across a campus-wide initiative',
      'Maintained data integrity and cross-team communication across mentoring program workflows',
    ],
  },
]