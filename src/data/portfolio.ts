export const portfolio = {
  name: "Vaishnavi Lande",
  title: "Site Reliability Engineer",
  subtitle:
    "Building resilient systems through automation, observability and incident response.",
  summary:
    "Site Reliability Engineer at Morgan Stanley with experience in production support, incident management, infrastructure monitoring and operational automation. Skilled in Linux, Python scripting, MySQL and troubleshooting production issues, with a foundation in Django, Flask and the MERN stack.",
  tools: ["Linux", "Python", "MySQL", "Prometheus", "Grafana"],
  current: "Currently SRE at Morgan Stanley, Mumbai.",
  linkedin: "https://www.linkedin.com/in/vaishnavi-lande-0349aa250/",
  github: "https://github.com/NAVILANDE" as string | null,
  email: "vaishnavilande342@gmail.com" as string | null,
  phone: "+91-9699531382" as string | null,
  resume: "/resume.pdf" as string | null,
  work: [
    {
      title: "Reliability & Incident Response",
      description:
        "Monitoring production systems, investigating alerts, coordinating incident resolution and prioritizing tickets by severity, business impact and SLA.",
      icon: "reliability",
    },
    {
      title: "Observability",
      description:
        "Using infrastructure monitoring and performance signals to troubleshoot production issues and identify areas for reliability improvement.",
      icon: "observability",
    },
    {
      title: "Automation & Backend",
      description:
        "Building operational automation with Python and Linux tools, and practical backend applications with Django, Flask and REST APIs.",
      icon: "automation",
    },
  ],
  projects: [
    {
      id: "tracechain",
      title: "TraceChain",
      problem: "Protecting vaccine shipments from counterfeiting and environmental mishandling.",
      tags: ["ESP32", "IoT", "Hyperledger Fabric", "Golang"],
      status: "Completed",
      context: "An IoT and blockchain pharmaceutical supply-chain project",
      architecture:
        "ESP32-based trackers collect temperature, humidity, motion and GPS data. The data is transmitted over WiFi to a backend and validated against shipment-specific thresholds stored in a permissioned Hyperledger Fabric network with Golang smart contracts.",
      challenges:
        "Handled secure shipment initialization, offline flash storage with LittleFS, retry-based transmission, device restarts, route validation and delivery certificates. Missing or incomplete logs can reveal device or connectivity failures.",
      tradeoffs:
        "The permissioned blockchain provides an immutable audit trail for verified participants, while offline buffering preserves transit evidence during network loss. The hospital performs final validation against the company-defined certificate conditions.",
      diagram: "tracechain",
      galleryTitle: "ESP32 hardware connections and pharmaceutical delivery workflow",
      images: [
        {
          src: "/tracechain/hardware-block-diagram.svg",
          alt: "TraceChain ESP32 hardware connections block diagram",
          caption: "ESP32 hardware connections",
        },
        {
          src: "/tracechain/delivery-workflow.svg",
          alt: "TraceChain pharmaceutical delivery and validation workflow",
          caption: "Pharmaceutical delivery workflow",
        },
        {
          src: "/tracechain/supply-chain-benefits.svg",
          alt: "TraceChain supply chain components and benefits",
          caption: "Supply chain benefits",
        },
      ],
      github: null as string | null,
    },
    {
      id: "cli-alert",
      title: "Command Alert System",
      problem: "Detecting failed commands and reducing shell mistakes before they become operational problems.",
      tags: ["Bash", "AWK", "sed", "Regex", "Linux CLI", "Git"],
      status: "Completed",
      context: "A modular internship project for command-line troubleshooting",
      architecture:
        "A Bash-based CLI detects failed shell commands, records timestamps and exit codes, and uses persistent logs for troubleshooting and statistics. Damerau-Levenshtein matching in AWK suggests command and Git subcommand corrections.",
      challenges:
        "Combined fuzzy command matching, regex-based option correction, stderr-aware hints and confirmation safeguards for destructive actions. Added automated tests and an installer for reliable setup.",
      tradeoffs:
        "Local persistent logging keeps troubleshooting data available without external infrastructure. Fuzzy matching improves typo recovery while confirmation rules and exact option checks prevent unsafe or unintended corrections.",
      diagram: "terminal",
      galleryTitle: "Command detection, correction and logging workflow",
      images: [
        {
          src: "/command-alert/command-alert-workflow.svg",
          alt: "Command Alert System failure detection and correction workflow",
          caption: "Command lifecycle and persistent error reporting",
        },
      ],
      github: null as string | null,
    },
    {
      id: "consultswasthya",
      title: "ConsultSwasthya",
      problem: "Assessing depression and anxiety risk and directing users toward appropriate support.",
      tags: ["Python", "Machine Learning", "Flask", "React.js", "MongoDB"],
      status: "Completed",
      context: "2023 · Mental health risk assessment application",
      architecture:
        "A React.js interface collects structured questionnaire responses and sends them to a Flask backend. Python machine-learning models assess depression and anxiety risk and return risk-linked resources and support recommendations.",
      challenges:
        "Designed an assessment workflow that separates screening from diagnosis, stores questionnaire and result data appropriately, and presents personalized resources in a clear and supportive interface.",
      tradeoffs:
        "MongoDB supports flexible application records, while ML-based screening remains a decision-support feature rather than a clinical diagnosis. The interface emphasizes accessible guidance and responsible next steps.",
      diagram: "health",
      galleryTitle: "Mental health risk assessment and support workflow",
      images: [
        {
          src: "/consultswasthya/mental-health-workflow.svg",
          alt: "ConsultSwasthya questionnaire, machine learning and support workflow",
          caption: "Assessment, risk screening and support recommendation flow",
        },
      ],
      github: null as string | null,
    },
  ],
  experience: [
    {
      company: "Morgan Stanley",
      role: "Site Reliability Engineer",
      date: "Jul 2025 — Present",
      location: "Mumbai, Maharashtra, India",
      description:
        "Support and maintain critical production infrastructure, monitor systems and alerts, troubleshoot issues, coordinate incident resolution and develop automation to reduce manual operational work.",
      current: true,
    },
    {
      company: "mthree",
      role: "Site Reliability Engineer Intern — Production Support",
      date: "Jun — Jul 2025",
      location: "",
      description:
        "Built hands-on Linux, MySQL and Python skills. Developed a Linux Command Alert System with Bash, AWK and Regex, and Issuesence, a Python, Flask and MySQL GitHub issue classifier and tracker.",
      current: false,
    },
    {
      company: "Salesforce · SmartInternz",
      role: "Salesforce Developer — Virtual Internship",
      date: "Jul — Aug 2024",
      location: "",
      description:
        "Completed work across Apex, Lightning Web Components, automation flows, platform security, testing, debugging, APIs and Salesforce development with VS Code and Salesforce CLI.",
      current: false,
    },
  ],
  education: {
    degree: "B.Tech · Information Technology",
    school: "Government College of Engineering, Amravati",
    date: "Dec 2021 — Jun 2025",
    detail: "CGPA: 8.86/10",
    coursework:
      "Operating Systems, Machine Learning, Web Technologies, Data Mining, Cloud Computing and Internet of Things.",
  },
  higherSecondary: {
    degree: "HSC",
    school: "R. R. Lahoti Science College, Morshi",
    score: "95%",
    coursework: "Physics, Chemistry, Biology and Mathematics.",
  },
  leadership:
    "Convenor — Prajwalan 2024, leading departmental coordination and execution of technical events. Recognized in national-level technical competitions.",
  certifications: [
    {
      title: "Introduction to Snowflake",
      issuer: "Datacamp",
      date: "Issued Mar 2026",
      credentialUrl:
        "https://www.linkedin.com/in/vaishnavi-lande-0349aa250/overlay/Certifications/1907818137/treasury/?profileId=ACoAAD4VWagBO_64pwzynlHox9q767mdV9HwUiQ",
    },
    {
      title: "Learning Linux Shell Scripting",
      issuer: "LinkedIn",
      date: "Issued Jan 2026",
      credentialUrl:
        "https://www.linkedin.com/learning/certificates/8b5031144d01a1007600ecc7b2cc3e50a091d4f21664742c74cfb77f3d9133d1/",
    },
    {
      title: "Python",
      issuer: "mthree",
      date: "Issued Aug 2025",
      credentialUrl:
        "https://www.linkedin.com/in/vaishnavi-lande-0349aa250/overlay/Certifications/292020794/treasury/?profileId=ACoAAD4VWagBO_64pwzynlHox9q767mdV9HwUiQ",
    },
    {
      title: "Foundations of SRE",
      issuer: "mthree",
      date: "Issued Aug 2025",
      credentialUrl:
        "https://www.linkedin.com/in/vaishnavi-lande-0349aa250/overlay/Certifications/291967125/treasury/?profileId=ACoAAD4VWagBO_64pwzynlHox9q767mdV9HwUiQ",
    },
    {
      title: "AI and Data Scientist Certification",
      issuer: "OneRoadmap",
      date: "Issued Apr 2025",
      credentialUrl:
        "https://oneroadmap.io/skills/ai-ds/certificate/CERT-B2BA701C",
    },
    {
      title: "Cloud computing using Microsoft Azure",
      issuer: "Infosys Springboard",
      date: "Issued Aug 2024",
      credentialUrl:
        "https://drive.google.com/file/d/1extSvO6pd3G8V-wHF3nBrw5HrPidsi6o/view?usp=sharing",
    },
    {
      title: "AWS Cloud Practitioner Essentials",
      issuer: "Amazon Web Services (AWS)",
      date: "Issued Aug 2024",
      credentialUrl:
        "https://drive.google.com/file/d/1uxmv8SLhkXsjwHEiMrvMgxKxU9cfXsjg/view?usp=sharing",
    },
    {
      title: "AWS APAC - Solutions Architecture Job Simulation",
      issuer: "Forage",
      date: "Issued Nov 2024",
      credentialUrl:
        "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_JJDcJ8RYFTJPxbb39_1732267804021_completion_certificate.pdf",
      credentialId: "WxZZA2bEix4SJqjFZ",
    },
    {
      title: "Tata Group - Cybersecurity Analyst Job Simulation",
      issuer: "Forage",
      date: "Issued Nov 2024",
      credentialUrl:
        "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_JJDcJ8RYFTJPxbb39_1732101913508_completion_certificate.pdf",
      credentialId: "PQbEmzLG2LvBjKaNt",
    },
  ],
  notes: [
    {
      id: "signals",
      title: "Dashboards show the “what”. Observability explains the “why”.",
      summary: "Connecting metrics, logs and traces to a useful next action.",
      text: [
        "Exploring observability shifted my view of monitoring from isolated dashboards to a connected system of signals. Metrics help detect and narrow a problem, logs provide event-level detail, and traces show how a request moves through services and where time is spent.",
        "Instrumentation creates the raw data through applications, exporters and telemetry libraries. Collectors and monitoring platforms then process and store it, Grafana can turn it into dashboards, and alerting routes important failures to teams. My mental model is signal → context → insight → action.",
        "A dashboard is a starting point rather than a conclusion. Correlation is useful evidence, but it is not proof of cause. I am learning to connect the three pillars around the same event and keep asking what additional evidence is needed before changing a system.",
      ],
      exploring: "Connecting traces with metrics and logs using OpenTelemetry.",
      snippet: "signal → context → insight → action",
    },
    {
      id: "docker",
      title: "Docker made the application boundary easier to understand.",
      summary: "Packaging an application, dependencies and runtime into a portable unit.",
      text: [
        "While learning Kubernetes and observability, I found Docker useful for understanding how an application becomes portable across environments. Docker packages the application with its dependencies, runtime, libraries and configuration into a container.",
        "A Dockerfile defines the image recipe, an image is the read-only template, and a container is a running instance. The Docker client sends requests, the daemon builds images and manages containers, networks and volumes, and a registry distributes images.",
        "The lifecycle became more practical: docker build converts a Dockerfile into an image, docker run creates and starts a container, and docker push shares the image through a registry. This changed infrastructure from a collection of commands into a clear build and execution flow.",
      ],
      exploring: "Docker networking, volumes and container-to-Kubernetes deployment patterns.",
      snippet: "Dockerfile → Image → Container",
    },
    {
      id: "red-use",
      title: "RED + USE. Two perspectives, one system.",
      summary: "Start with the user experience, then examine resource health.",
      text: [
        "I use RED and USE as complementary lenses. RED—Rate, Errors and Duration—helps describe what users are experiencing. USE—Utilization, Saturation and Errors—helps describe how underlying resources are behaving.",
        "High duration in RED is an entry point, not a diagnosis. I would then check CPU utilization, memory pressure, queue depth or other workload-specific saturation indicators. A rising metric is a reason to narrow the investigation and test a hypothesis.",
        "Using both perspectives avoids treating infrastructure health as the whole problem or request-level symptoms as a dead end. The most useful alerts identify a symptom clearly and point toward the next meaningful system check.",
      ],
      exploring:
        "Choosing thresholds and meaningful saturation indicators for different workloads.",
      snippet: "RED: high duration → USE: resource saturation?",
    },
    {
      id: "prometheus",
      title: "Prometheus makes the collection model visible.",
      summary: "A pull-based model for metrics, service discovery and alerts.",
      text: [
        "Prometheus uses a pull-based model: applications expose a /metrics endpoint and Prometheus scrapes it at configured intervals. Exporters translate systems that do not expose Prometheus-native metrics, while service discovery keeps target lists current in environments where targets change frequently.",
        "Each sample is stored as a metric name and labels with a timestamp and value. PromQL queries that time-series data; for example, rate(http_requests_total[5m]) calculates a recent per-second request rate. Label cardinality is an important design concern because excessive unique values create more time series.",
        "Prometheus evaluates alert rules, Alertmanager routes and groups notifications, and Grafana visualizes PromQL results. Pushgateway exists for short-lived jobs that may finish before a scrape, not as a general replacement for the pull model.",
      ],
      exploring: "Alertmanager routing, service discovery and label cardinality.",
      snippet: "pull → store → PromQL → alert → visualize",
    },
    {
      id: "loki",
      title: "From “something failed” to “here’s why”.",
      summary: "Centralized logs connected to metrics during an investigation.",
      text: [
        "A local log is useful, but less effective when events are spread across containers or machines. Centralized logging creates one place to search a time window and compare activity across parts of a system.",
        "My learning pipeline is Flask → Docker → Promtail → Loki → Grafana. Promtail collects logs and attaches labels, Loki stores them, and Grafana provides an exploration layer. Loki indexes labels rather than every word in every log line, so stable service and environment labels matter more than unique request identifiers.",
        "I use a metric spike as an entry point and inspect logs from the same period to form a testable hypothesis. This is an in-progress learning setup, and I am evaluating Grafana Alloy as a newer collection path rather than treating Promtail as a new production recommendation.",
      ],
      exploring: "Log-and-metric correlation and a migration path to Grafana Alloy.",
      snippet: "collect → label → store → explore",
    },
    {
      id: "snowflake",
      title: "Snowflake separates the work of services, compute and storage.",
      summary: "A cloud data platform whose architecture and observability affect cost and performance.",
      text: [
        "Exploring Snowflake helped me understand a different side of reliability: performance, concurrency and cost in a managed data platform. I connected its Cloud Services layer, independent virtual warehouses and cloud object-storage data layer.",
        "The services layer coordinates authentication, metadata and query planning. Virtual warehouses provide isolated compute for query processing. Data remains in cloud object storage and is organized into immutable micro-partitions, supporting compression, query pruning, Time Travel and zero-copy cloning.",
        "Snowflake also offers native observability concepts including logs, traces and metrics. The value is not just knowing that a query was slow, but identifying its query path, execution cost and resource usage. I am still developing depth in query telemetry and data-platform troubleshooting.",
      ],
      exploring: "Snowflake Trail, query performance, cost monitoring and native telemetry.",
      snippet: "logs + traces + metrics → query insight",
    },
  ],
  stack: [
    {
      layer: "Operating Systems & Automation",
      working: ["Linux", "Shell Scripting", "Bash", "Python Automation", "AWK", "sed", "Regex", "Git", "GitHub"],
      exploring: ["Kubernetes", "Grafana Alloy"],
    },
    {
      layer: "SRE & Monitoring",
      working: ["Incident Response", "Troubleshooting", "Infrastructure Monitoring", "Alerting", "Performance Monitoring", "Root Cause Analysis", "Prometheus", "Grafana", "Loki"],
      exploring: ["OpenTelemetry", "Alertmanager", "Snowflake"],
    },
    {
      layer: "Programming & Data",
      working: ["Python", "JavaScript", "C", "C++", "MySQL", "RDBMS", "MongoDB", "MySQL Workbench"],
      exploring: [],
    },
    {
      layer: "Backend & Cloud",
      working: ["Django", "Flask", "REST APIs", "Node.js", "Express.js", "Docker", "Apex"],
      exploring: ["Kubernetes", "AWS"],
    },
    {
      layer: "Frontend & Design",
      working: ["React.js", "Redux.js", "HTML", "CSS", "Lightning Web Components", "Canva", "Figma"],
      exploring: [],
    },
  ],
};
export type Project = (typeof portfolio.projects)[number];
