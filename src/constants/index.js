const navLinks = [
  { name: "Capabilities", link: "#capabilities" },
  { name: "Delivery", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Education", link: "#education" },
  { name: "Stack", link: "#skills" },
  { name: "Contact", link: "#contact" },
];

const words = [
  { text: "Automate", imgPath: "/images/cloud.png" },
  { text: "Observe", imgPath: "/images/time.png" },
  { text: "Recover", imgPath: "/images/seo.png" },
  { text: "Scale", imgPath: "/images/concepts.svg" },
];

const counterItems = [
  { value: 3, suffix: " ", label: "Cloud platforms studied" },
  { value: 4, suffix: " ", label: "Certifications and study tracks" },
  { value: 2, suffix: " ", label: "Cloud case studies shipped" },
  { value: 24, suffix: "/7 ", label: "Operations mindset" },
];

const abilities = [
  {
    imgPath: "/images/cloud.png",
    title: "Reliability first",
    desc: "Incident response, root cause analysis, alert triage, and capacity thinking for always-on systems.",
  },
  {
    imgPath: "/images/time.png",
    title: "Automation minded",
    desc: "Terraform, Jenkins, Git, and scripting workflows that remove repetitive manual steps from delivery.",
  },
  {
    imgPath: "/images/seo.png",
    title: "Observability and diagnostics",
    desc: "Prometheus, Grafana, network troubleshooting, and log-driven analysis to find issues before users do.",
  },
];

const projectCards = [
  {
    eyebrow: "Platform delivery",
    title: "Eventbrite-style event platform on Azure",
    summary:
      "Automated the deployment workflow with Jenkins, provisioned scalable infrastructure with Terraform, and added Blob Storage plus observability for traffic spikes.",
    tags: ["Azure", "Jenkins", "Terraform", "Prometheus", "Grafana"],
    bullets: [
      "Reduced manual deployment work through repeatable CI/CD delivery.",
      "Set up infrastructure as code for safer and more predictable environment builds.",
      "Monitored transactional health and service performance during simulated load.",
    ],
  },
  {
    eyebrow: "Research",
    title: "Cloud computing impact on startup scalability",
    summary:
      "Analysed AWS and Azure trade-offs across cost, security, and agility, with hybrid cloud recommendations for early-stage businesses.",
    tags: ["AWS", "Azure", "Cost optimisation", "Hybrid cloud"],
    bullets: [
      "Compared service models to understand how cloud choices influence delivery speed.",
      "Examined the balance between operational flexibility and budget control.",
      "Produced practical guidance for startups scaling infrastructure responsibly.",
    ],
  },
  {
    eyebrow: "Operations quality",
    title: "AI data quality and RCA workflows",
    summary:
      "Reviewing model outputs and rater submissions sharpened my ability to spot anomalies, document failures, and improve consistency under tight SLAs.",
    tags: ["RCA", "SLA", "Quality auditing", "Pattern analysis"],
    bullets: [
      "Evaluated data quality across audio, video, text, and source code inputs.",
      "Flagged bias, hallucinations, and logic flaws with evidence-backed notes.",
      "Worked as a quality auditor to improve consistency across distributed teams.",
    ],
  },
];

const expCards = [
  {
    review:
      "Large-scale operations need disciplined quality control. This role strengthened my RCA habits, SLA awareness, and ability to find repeatable failure patterns.",
    logoPath: "/images/rws-group.svg",
    title: "Data Service Specialist",
    date: "RWS Group | Feb 2025 – Present",
    responsibilities: [
      "Evaluated AI training datasets for accuracy, integrity, and guideline compliance.",
      "Performed RCA on model outputs to isolate hallucinations, logic flaws, and biases.",
      "Reviewed peer submissions as a quality auditor to reduce inconsistencies and model noise.",
    ],
  },
  {
    review:
      "Working across multilingual data workflows reinforced precision, turnaround discipline, and clear communication with distributed teams.",
    logoPath: "/images/cloud.png",
    title: "Linguistic AI Trainer & Data Annotator",
    date: "MLG International | Jan 2024 – Present",
    responsibilities: [
      "Annotated multilingual content for NLP training and model evaluation.",
      "Handled ambiguous edge cases and cultural nuance with strong quality control.",
      "Maintained consistency while working under strict turnaround times.",
    ],
  },
  {
    review:
      "Front-line customer support sharpened my incident communication and cross-functional coordination skills in a high-pressure environment.",
    logoPath: "/images/time.png",
    title: "Customer Service & Support Assistant",
    date: "Intercontinental Dublin | Feb 2025 – Present",
    responsibilities: [
      "Resolved guest issues quickly while collaborating with internal teams.",
      "Operated in a high-pressure environment where clarity and prioritization mattered.",
      "Strengthened calm communication and service recovery habits.",
    ],
  },
];

const educationCards = [
  {
    review:
      "This degree gave me the cloud architecture foundation I now use to talk about availability, scalability, cost, and operational risk with confidence.",
    logoPath: "/images/cloud.png",
    title: "MBA in Cloud Computing",
    date: "Dublin Business School | Jan 2024 – Feb 2025",
    responsibilities: [
      "Studied cloud architecture, security, and scaling strategies.",
      "Completed dissertation work on startup cloud adoption and agility.",
      "Built a stronger business lens for technical decision making.",
    ],
  },
  {
    review:
      "This certification reinforces the mix of cloud architecture, automation, and practical AWS knowledge that supports my move into cloud operations roles.",
    logoPath: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
    title: "AWS Certified Solutions Architect - Associate",
    date: "Certification",
    responsibilities: [
      "Built cloud vocabulary around AWS services, security, and architecture patterns.",
      "Applied infrastructure thinking across resilience, cost, and scalability trade-offs.",
      "Used structured learning to keep technical skills moving in the right direction.",
    ],
  },
  {
    review:
      "Supplementary analytics certifications strengthened the scripting and data handling side of my operations toolkit.",
    logoPath: "/images/datacamp.svg",
    title: "Python, SQL, and Data Analytics certificates",
    date: "DataCamp",
    responsibilities: [
      "Strengthened Python and SQL capabilities for automation and data analysis.",
      "Practiced working with structured data and repeatable workflows.",
      "Expanded the technical range behind support and diagnostics work.",
    ],
  },
];

const stackGroups = [
  {
    title: "Cloud platforms",
    icon: "/images/cloud.png",
    items: ["AWS EC2", "VPC", "CloudWatch", "Azure", "GCP"],
  },
  {
    title: "Automation and delivery",
    icon: "/images/logos/git.svg",
    items: ["Terraform", "Jenkins", "Ansible", "Git", "CI/CD"],
  },
  {
    title: "Operations and systems",
    icon: "/images/time.png",
    items: ["Linux", "Windows Server", "VMware", "Networking", "SLA management"],
  },
  {
    title: "Observability and diagnostics",
    icon: "/images/seo.png",
    items: ["Prometheus", "Grafana", "Wireshark", "tcpdump", "Jira", "Slack"],
  },
  {
    title: "Scripting and analysis",
    icon: "/images/logos/python.svg",
    items: ["Python", "Bash", "PowerShell", "SQL"],
  },
];

const socialImgs = [
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
    imgLink: "https://www.linkedin.com/in/neshan-parvej/",
  },
  {
    name: "x",
    imgPath: "/images/x.png",
    imgLink: "https://x.com/NeshanParvej",
  },
];

export {
  abilities,
  counterItems,
  expCards,
  educationCards,
  navLinks,
  projectCards,
  socialImgs,
  stackGroups,
  words,
};
