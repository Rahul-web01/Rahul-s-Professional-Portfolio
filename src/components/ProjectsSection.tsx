import { Section, SectionHeading } from './ui';

interface Project {
  title: string;
  category: string;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  tech: string[];
  metrics: [label: string, value: string][];
}

const projects: Project[] = [
  {
    title: 'JobPilot',
    category: 'Backend / AI job-search assistant',
    description:
      'Private job-search assistant built with Java 21 and Spring Boot. Pulls openings from 18+ sources (Greenhouse, Lever, Ashby, Workday, SmartRecruiters, YC) in parallel on virtual threads, with per-source timeouts and retries with exponential backoff. A pluggable RankingStrategy (keyword, embedding, hybrid) is scored by precision@10 on hand-labelled jobs, and a local LLM (Ollama) tailors a resume summary and cover letter per job without inventing experience. 115 tests run in GitHub Actions CI, with Testcontainers PostgreSQL, Flyway migrations and Micrometer metrics.',
    githubUrl: 'https://github.com/Rahul-web01/job-pilot',
    tech: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Flyway', 'Playwright', 'Ollama (local LLM)', 'Docker', 'GitHub Actions'],
    metrics: [
      ['Job sources', '18+, fetched in parallel'],
      ['One search', '507 jobs found'],
      ['Tests', '115 in CI'],
    ],
  },
  {
    title: 'Order Saga',
    category: 'Backend / Distributed systems',
    description:
      'Four Spring Boot microservices (Order, Inventory, Payment, Notification) that process orders over Apache Kafka using an orchestrated Saga with compensation and the Transactional Outbox pattern. Idempotent consumers, retries with exponential backoff and dead-letter topics keep it correct when things fail, and one OpenTelemetry trace follows each order across all 4 services. In a 10,000-order chaos run (20% declined payments, 10% gateway timeouts, 5% duplicate deliveries and the payment service killed mid-run) an invariant checker found zero lost and zero duplicated orders. 14 Testcontainers integration tests (real Kafka + PostgreSQL) run in GitHub Actions CI.',
    githubUrl: 'https://github.com/Rahul-web01/order-saga',
    tech: ['Java 21', 'Spring Boot', 'Apache Kafka', 'PostgreSQL', 'Testcontainers', 'OpenTelemetry', 'Prometheus', 'Grafana', 'Docker'],
    metrics: [
      ['Chaos run', '10,000 orders'],
      ['Lost / duplicated', '0 / 0'],
      ['Services', '4 over Kafka'],
    ],
  },
  {
    title: 'Cloud Drive',
    category: 'Cloud / Serverless AWS',
    description:
      'Google-Drive-style file storage running fully serverless on AWS. Files go straight from the browser to a private S3 bucket through 5-minute presigned URLs, so the API never carries file bytes, and a pending → ready commit checked with HeadObject keeps half-finished uploads hidden. Folders, rename and move, trash and restore, and search are metadata in DynamoDB (userId / fileId keys), with Cognito JWT auth isolating every user\'s data. The same Express 5 app first ran on EC2 and was moved to AWS Lambda with a thin adapter and no logic changes, cutting hosting from about $12 to about $0 a month with multi-AZ availability built in.',
    githubUrl: 'https://github.com/Rahul-web01/cloud-drive',
    liveUrl: 'https://so7jp4r4ecuegwircd3ryyz5te0ivbfk.lambda-url.ap-south-1.on.aws/',
    tech: ['Node.js', 'Express 5', 'AWS Lambda', 'Amazon S3', 'DynamoDB', 'Cognito', 'IAM', 'CloudWatch'],
    metrics: [
      ['Hosting cost', '~$12 → ~$0 / month'],
      ['Uploads', 'Direct to S3 (presigned)'],
      ['Availability', 'Multi-AZ, serverless'],
    ],
  },
  {
    title: 'YT Clipper',
    category: 'Automation / AI video pipeline',
    description:
      'Pipeline that turns long podcasts and concerts into ready-to-post YouTube Shorts. It transcribes with Whisper, picks highlights with LLMs (Groq with Gemini fallback), cuts captioned 9:16 clips with FFmpeg and schedules uploads with the YouTube Data API. A job database tracks every stage with retries, a nightly run sends Telegram alerts, and a views dashboard compares highlight strategies by retention. 22 pytest tests run in CI.',
    githubUrl: 'https://github.com/Rahul-web01/yt-clipper',
    tech: ['Python', 'faster-whisper', 'FFmpeg', 'LLM APIs', 'YouTube Data API', 'SQLite', 'Docker'],
    metrics: [
      ['Output', '89+ Shorts · 4 channels'],
      ['Rendering', '2.1x faster (parallel)'],
      ['Disk use', '98% less (24 GB → 0.5 GB)'],
    ],
  },
  {
    title: 'ScholarSpace',
    category: 'Search / RAG / Ed-tech',
    description:
      'Free study-material hub for university students, organised by college, course and year. A nightly GitHub Actions pipeline reads every new file, including 13,800+ scanned and handwritten pages with offline OCR, and rebuilds the index. Search is hybrid (BM25 + bge-small embeddings, reciprocal rank fusion) with cited LLM answers and an extractive fallback, measured on a 50-question evaluation set. Includes a Spring Boot + PostgreSQL/pgvector search API, moderated uploads and an SGPA calculator.',
    githubUrl: 'https://github.com/Rahul-web01/Scholarspace-main',
    liveUrl: 'https://scholarspace-main.vercel.app/',
    tech: ['Python', 'Java 21', 'Spring Boot', 'PostgreSQL + pgvector', 'SQLite FTS5', 'GitHub Actions', 'Vercel'],
    metrics: [
      ['Library', '800+ files · 130+ subjects'],
      ['Top-5 accuracy', '94% → 100%'],
      ['OCR', '13,800+ pages read'],
    ],
  },
  {
    title: 'Midas Core',
    category: 'Microservices / Fintech',
    description:
      'Kafka-based transaction-processing microservice built during the JPMorgan Chase Software Engineering Job Simulation (Forage). Consumes and deserializes high-volume transaction messages, models relational entities for validation and balance updates, and exposes a JSON balance-query endpoint via a REST controller.',
    githubUrl: 'https://github.com/Rahul-web01/midas-core',
    tech: ['Java', 'Spring Boot', 'Apache Kafka', 'Spring Data JPA', 'H2', 'RestTemplate', 'JUnit'],
    metrics: [
      ['Messaging', 'Apache Kafka'],
      ['Persistence', 'Spring Data JPA / H2'],
      ['Integration', 'REST incentive API'],
    ],
  },
  {
    title: 'Employee Management System',
    category: 'Full-stack / Secured CRUD',
    description:
      'Employee and department management app built during a Java Full Stack internship at Adyapan, with a layered Controller → Service → Repository design. Spring Security login with Admin, HR and Viewer roles, BCrypt passwords, CSRF protection, bean validation and a global exception handler. Tested with JUnit 5, Mockito and MockMvc, and deployed as a Docker image on Render with a TiDB Cloud (MySQL) database.',
    githubUrl: 'https://github.com/Rahul-web01/Employee-Management-System',
    liveUrl: 'https://employee-management-system-yuzi.onrender.com/',
    tech: ['Java 17', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Thymeleaf', 'MySQL', 'Docker'],
    metrics: [
      ['Access control', '3 roles (Admin · HR · Viewer)'],
      ['Testing', 'JUnit 5 · Mockito · MockMvc'],
      ['Deployment', 'Docker on Render + TiDB'],
    ],
  },
  {
    title: 'Live Currency Converter',
    category: 'Frontend / API integration',
    description:
      'Currency converter for 160+ currencies at live market rates that refresh every 60 seconds, with a 30-day trend chart (percent change, low and high) from ECB data. Cancels stale requests, retries automatically on failure, remembers your last pair, and is built to be accessible with labelled inputs, live-region announcements and reduced-motion support.',
    githubUrl: 'https://github.com/Rahul-web01/Currency-Exchange-App',
    liveUrl: 'https://currency-exchange-app-rahuls-projects-98687e81.vercel.app/',
    tech: ['React', 'Vite', 'Tailwind CSS', 'REST APIs', 'SVG charts'],
    metrics: [
      ['Coverage', '160+ currencies'],
      ['Freshness', 'Live, every 60 s'],
      ['History', '30-day trend chart'],
    ],
  },
];

export function ProjectsSection() {
  return (
    <Section id="work">
      <SectionHeading eyebrow="02 / Featured work" title="Selected works." accent="Engineered value.">
        Products I've designed and shipped, from Kafka microservices and secured Spring apps to hybrid-search RAG and AI pipelines, with tests, CI and measured results.
      </SectionHeading>

      {/* On large screens the cards stick and stack on top of each other as you scroll (pure CSS). */}
      <div className="space-y-8">
        {projects.map((p, i) => (
          <article
            key={p.title}
            style={{ top: `calc(6rem + ${i * 1.5}rem)` }}
            className="card group overflow-hidden p-8 shadow-[0_-20px_60px_rgba(0,0,0,0.9)] sm:p-12 lg:sticky"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent" />
            <span className="pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-9xl leading-none text-[#ead8c7]/5">
              0{i + 1}
            </span>

            <div className="relative grid gap-8 lg:grid-cols-12">
              <div className="flex flex-col lg:col-span-7">
                <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.25em] text-muted">
                  <span className="font-bold text-gold">0{i + 1} //</span> {p.category}
                </p>
                <h3 className="mb-4 font-display text-4xl uppercase leading-[0.9] text-white transition-colors group-hover:text-cream sm:text-5xl lg:text-6xl">
                  {p.title}
                </h3>
                <p className="mb-8 max-w-2xl text-sm font-light leading-[1.85] text-[#bdb0a4]">{p.description}</p>
                <div className="mt-auto flex flex-wrap gap-2 border-t border-bronze/25 pt-6">
                  {p.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5 lg:border-l lg:border-bronze/25 lg:pl-8">
                <span className="label mb-1 font-mono">// Key metrics</span>
                {p.metrics.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 border border-bronze/25 bg-[#050403] p-3.5 font-mono">
                    <span className="text-[10px] uppercase text-muted">{label}</span>
                    <span className="text-right text-[11px] font-medium text-cream">{value}</span>
                  </div>
                ))}
                <div className="mt-auto grid gap-3 pt-4 sm:grid-cols-2 lg:grid-cols-1">
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn">
                    View on GitHub ↗
                  </a>
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                      {p.liveLabel ?? 'Live demo'} ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
