/* ============================================================
   EDIT YOUR CONTENT HERE. You never need to touch the other
   files to update text, add a job, a skill, an award, etc.
   ============================================================ */
const SITE = {
  name: "Rithik S",
  title: "DevOps Engineer",
  tagline: "",
  rotating: [
    "secure infrastructure.",
    "systems that scale.",
    "pipelines that ship reliably.",
    "terraform modules."
  
  ],
  location: "Coimbatore, India",
  email: "rithikr082@gmail.com",
  phone: "+91 73396 56790",
  linkedin: "https://linkedin.com/in/rithiks26",
  github: "https://github.com/Rithik-26",              // add e.g. "https://github.com/yourname" to show a GitHub link
  resumeFile: "",          // drop your PDF in /assets and put e.g. "assets/Resume.pdf" to show a download button

  about: [
    "I build systems that don't just work, but work securely, stay observable, and scale with confidence.",
    "I have 3 years of experience on AWS, Terraform and Jenkins across fintech and enterprise teams, with hands-on production support, security remediation, and PCI-DSS and SOC 2 audit work."
  ],

  // value = number to count up to; prefix/suffix are optional decorations
  stats: [
    { value: 5000, prefix: "$", suffix: "+", label: "Saved for clients through automation" },
    { text: "1d → 1h", label: "Alert setup time for new environments" },
    { value: 800, suffix: "+", label: "AWS accounts getting weekly savings reports" },
    { value: 500, suffix: "+", label: "Support tickets resolved" },
    { value: 20,  suffix: "+", label: "Pipelines & modules I maintain" },
    { value: 3,   suffix: "",  label: "Years in DevOps" }
  ],

  experience: [
    {
      role: "DevOps Engineer",
      company: "Lantrasoft",
      period: "Nov 2026 — Present",
      points: [
        "Manage Jenkins CI/CD pipelines and releases across development, testing and production, including pipeline changes and deployment failure resolution.",
        "Administer HashiCorp Vault secrets, access control, role mapping and certificate rotation to support security compliance.",
        "Maintain Redis through server patching and troubleshooting, and monitor applications and APIs using Apigee.",
        "Handle incidents, changes and application migrations, including post-deployment validation and RCA."
      ]
    },
    {
      role: "Engineer, Cloud & Infra Management",
      company: "LTM",
      period: "Aug 2025 — Nov 2026",
      points: [
        "Cut new-environment alert provisioning from 1 day to 1 hour by building reusable Terraform modules for CloudWatch across EC2, RDS, EBS, ECS and load balancers.",
        "Contributed to $5,000+ in client savings with Python automation that flags unused EBS volumes, obsolete snapshots and legacy gp2 volumes, and analyzes Compute Optimizer recommendations.",
        "Enabled weekly cost-savings reporting across 800+ AWS accounts.",
        "Standardized alerting across AWS accounts and teams by automating deployments with GitHub Actions and a central Terraform module repository.",
        "Prepared on-premises applications for AWS migration by establishing logging, monitoring, patching, CI/CD, backup and AMI lifecycle processes.",
        "Provided 30-day post-migration support, troubleshooting infrastructure issues and transferring knowledge to client teams."
      ]
    },
    {
      role: "Junior Cloud Engineer",
      company: "ShellKode",
      period: "Feb 2024 — Jul 2025",
      points: [
        "Served as primary client-facing contact for three fintech clients, leading delivery coordination and high-priority escalations.",
        "Resolved 500+ L0–L2 tickets across Linux and AWS, covering availability, networking, RDS and application connectivity issues.",
        "Designed and provisioned a fintech client's AWS network, compute, storage and database infrastructure with Terraform.",
        "Automated Jenkins pipelines that build Docker images, run SonarQube analysis and Trivy scans, publish to Amazon ECR, and deploy applications to servers.",
        "Strengthened security by remediating GuardDuty, Security Hub and CloudTrail findings, managing IAM and encryption, and patching servers quarterly with SSM.",
        "Supported PCI-DSS and SOC 2 audits by preparing infrastructure documentation, explaining security controls, and implementing remediation measures.",
        "Designed and ran annual disaster recovery drills using AWS Backup and Multi-AZ configurations."
      ]
    }
  ],

  skills: [
    "AWS", "Terraform", "Jenkins", "Docker", "Kubernetes", "GitHub Actions",
    "Python", "HashiCorp Vault", "Linux", "Networking"
  ],

  projects: [
    {
      name: "Self-Service Alerting Platform",
      duration: "3 months",
      description: "Reusable Service Catalog products that create alarms and SNS notifications from user-defined thresholds, data points and evaluation periods.",
      points: [
        "Let application owners, including non-technical users, launch, update and delete alerts without an engineer.",
        "Mentored two junior team members during implementation."
      ],
      tags: ["AWS Service Catalog", "CloudWatch", "SNS", "Terraform"]
    }
  ],

  awards: [
    { title: "Super Crew Award", date: "Sep 2026", text: "Team award for developing the self-service alerting platform." },
    { title: "Problem Solver Award", date: "Dec 2025", text: "Recognized for AWS cost-optimization automation contributing to $5,000+ in cumulative savings." },
    { title: "Team Player Award", date: "Dec 2025", text: "Recognized for collaboration, knowledge sharing, and support for team operational goals." }
  ],

  education: [
    { degree: "B.Tech / B.E.", school: "Sri Ramakrishna Engineering College, Coimbatore", year: "2023" }
  ],

  languages: ["English", "Tamil"]
};
