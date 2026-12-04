export const person = {
  name: "Pranav Rana",
  initial: "P",
  role: "Software engineer",
  status: "Open to SWE and FDE roles",
  // TODO(pranav): confirm location wording
  location: "New Jersey, open to NYC area or remote",
  github: "https://github.com/Pranav-27",
  linkedin: "https://www.linkedin.com/in/pranav-rana0/",
};

export const tags = ["Backend and APIs", "Cloud migrations", "Shipping AI tools to users"];

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Resume", href: "#resume" },
];

export const deployLog = {
  title: "git log --oneline prod",
  entries: [
    { hash: "a3f9c21", type: "feat", msg: "migrate first batch app from Oracle to MS SQL Server", metric: "live", head: true },
    { hash: "7be0d44", type: "feat", msg: "ship first cloud feed migration, same output", metric: "lower cost" },
    { hash: "c18a5e9", type: "fix", msg: "harden payments API authentication under incident deadline" },
    { hash: "5d2f7b0", type: "sec", msg: "clear 200+ vulnerabilities across 11 repos", metric: "0 blockers" },
    { hash: "e904a16", type: "perf", msg: "move data agents from EC2 to ECS Fargate", metric: "−70% provisioning" },
    { hash: "12bc8f3", type: "ci", msg: "Jenkins build, scan and deploy pipeline", metric: "−80% turnaround" },
  ],
};

export type Project = {
  id: string;
  title: string;
  role: "SWE" | "FDE" | "AI";
  summary: string;
  problem: string;
  approach: string[];
  steps: string[];
  results: { value: string; label: string }[];
  stack: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "instaposter",
    title: "InstaPoster",
    role: "AI",
    summary: "A serverless pipeline that turns camera-roll photos into Instagram posts.",
    problem:
      "Posting trip photos meant sorting hundreds of iPhone shots by hand, weeding out duplicates and then writing captions.",
    approach: [
      "Built an event-driven pipeline on AWS (Lambda, S3, DynamoDB, EventBridge) that groups photos into trips and events by time and location, and removes duplicates.",
      "Used Claude through AWS Bedrock: Haiku tags the images and Opus curates the set and drafts the post.",
      "Added a secure Telegram bot so I approve each post from my phone before it goes out.",
    ],
    steps: ["iPhone photos", "S3", "Lambda + EventBridge", "DynamoDB", "Bedrock", "Telegram"],
    // TODO(pranav): swap in a real metric (photos processed, time saved) if you have one
    results: [
      { value: "2", label: "Claude models, each used where it fits: Haiku to tag, Opus to curate" },
      { value: "0", label: "manual photo sorting or caption writing" },
      { value: "1 tap", label: "to approve a post in Telegram" },
    ],
    stack: ["AWS Lambda", "S3", "DynamoDB", "EventBridge", "Bedrock", "Python", "Telegram"],
    // TODO(pranav): add the public repo link if there is one
    links: [],
  },
  {
    id: "options-heatmaps",
    title: "Live Options Heatmaps",
    role: "SWE",
    summary: "A scheduled data job that posts dealer-exposure heatmaps to Discord.",
    problem:
      "Dealer exposure across an options chain is hard to read from raw numbers, and the data changes all day.",
    approach: [
      "Wrote a Python pipeline that pulls live options data from the Tradier API and computes dealer exposure across 1000+ contracts with NumPy and Pandas.",
      "Rendered annotated Plotly heatmaps and delivered them through a Discord webhook.",
      "Containerized it with Docker and deployed on GCP Cloud Run, with Cloud Scheduler starting the job at market open.",
    ],
    steps: ["Tradier API", "NumPy + Pandas", "Plotly", "Discord webhook"],
    results: [
      { value: "1000+", label: "contracts processed per run" },
      { value: "Auto", label: "runs at market open via Cloud Scheduler" },
      { value: "Docker", label: "container deployed on GCP Cloud Run" },
    ],
    stack: ["Python", "NumPy", "Pandas", "Plotly", "Docker", "GCP Cloud Run"],
    // TODO(pranav): add the public repo link if there is one
    links: [],
  },
  {
    id: "prulingo",
    title: "PruLingo",
    role: "FDE",
    summary: "A gamified prompt-writing platform, built after surveying 200+ colleagues.",
    problem:
      "People across the company were unsure how to prompt LLMs well, and good prompts were not being shared.",
    approach: [
      "Surveyed 200+ employees to learn where prompting went wrong, then built the product around those answers.",
      "Built a React, TypeScript and Tailwind frontend on a FastAPI backend with MongoDB and the Gemini API.",
      "Added an in-house prompt library and a leaderboard to drive knowledge sharing and a bit of friendly competition.",
    ],
    steps: [],
    results: [
      { value: "1st", label: "place and fan favorite at the Prudential Hackathon" },
      { value: "−25%", label: "re-prompting time, from the survey" },
      { value: "+30%", label: "AI confidence, from the survey" },
    ],
    stack: ["Vite", "React", "shadcn/ui", "Tailwind CSS", "Python", "FastAPI", "Pydantic", "MongoDB", "Gemini 2.0 Flash"],
    // TODO(pranav): add the public repo link if there is one
    links: [],
  },
];

export const experience = [
  {
    company: "Prudential Financial",
    title: "Software engineer, Life Product Platform",
    dates: "Jul 2026 to now",
    bullets: [
      "Owned the fix for a business-critical Spring Boot payments API during a security incident, hardening authentication and restoring service under deadline.",
      "Migrating 6 production batch apps from Oracle Data Hub to MS SQL Server, rewriting SQL and checking output parity. The first app is live in production.",
      "Led the team's first cloud feed migration end to end, shipping to production with matching output at lower runtime and cost than on-prem.",
      "Resolved 200+ vulnerabilities across 11 repos and reached 0 deployment-blocking findings ahead of the enterprise deadline.",
      "Built a Claude Code skill that automates our vulnerability remediation workflow, saving about 1 hour per application per cycle.",
    ],
  },
  {
    company: "Prudential Financial",
    title: "Software engineer intern, Data Platforms",
    dates: "May to Aug 2025",
    bullets: [
      "Moved data integration agents from EC2 to containers on AWS ECS Fargate with CloudFormation, cutting provisioning time by 70%.",
      "Set up Jenkins CI/CD to build, scan and deploy to AWS ECR and JFrog Artifactory, cutting turnaround by 80%.",
      "Built a Python pipeline that processes 1M+ daily UiPath JSON records for downstream analytics.",
    ],
  },
  {
    company: "LightRiver Software",
    title: "Associate software developer",
    dates: "May to Aug 2024",
    bullets: [
      "Fixed client-reported web app performance problems by debugging C and JavaScript code.",
      "Wrote a bash install script that every developer and support engineer used daily, cutting batch install time by over 80% and reducing release errors.",
      "Used SQL to automate tracking and deletion of network elements in a relational database.",
    ],
  },
];

export const skills = [
  { id: 1, title: "Languages", content: "Python, Java, TypeScript, SQL, C and C++." },
  { id: 2, title: "Backend and frontend", content: "Spring Boot, FastAPI and Node.js on the server. React and Tailwind on the client side." },
  { id: 3, title: "Cloud and delivery", content: "AWS (ECS Fargate, Lambda, S3, DynamoDB, EventBridge, Bedrock, CloudFormation), GCP (Cloud Run, BigQuery), Docker and Jenkins." },
  { id: 4, title: "Data and tools", content: "MS SQL Server, Oracle, MongoDB, Linux, Bash, Git and Claude Code." },
];

export const resume = {
  summary: "Software engineer at Prudential shipping payments, data and cloud migrations, plus AI tools people actually use.",
  education: "B.S. Computer Science and Information Technology Web Science, Rensselaer Polytechnic Institute, Dec 2025",
};
