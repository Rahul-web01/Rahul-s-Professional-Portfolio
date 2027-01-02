import { motion } from 'framer-motion';
import { fadeUp, stagger } from './motion';
import { Section, SectionHeading } from './ui';

const categories = [
  {
    title: 'Backend & frameworks',
    badge: 'Core pillar',
    stat: 'REST API focus',
    span: 'lg:col-span-7',
    items: ['Java', 'SQL', 'JavaScript', 'Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'JDBC'],
    description:
      'Building resilient RESTful APIs and backend services in Java on the Spring ecosystem, with ORM-based persistence via Hibernate and JDBC.',
  },
  {
    title: 'Messaging & architecture',
    badge: 'Event-driven',
    stat: 'Kafka-powered',
    span: 'lg:col-span-5',
    items: ['Apache Kafka', 'Microservices', 'Event-driven architecture', 'System design'],
    description: 'Designing event-driven microservices with Apache Kafka for high-throughput, decoupled transaction processing.',
  },
  {
    title: 'Data platforms',
    badge: 'Persistence',
    stat: 'SQL certified',
    span: 'lg:col-span-5',
    items: ['PostgreSQL', 'pgvector', 'MySQL', 'TiDB Cloud', 'SQLite FTS5', 'Flyway', 'Hybrid search'],
    description: 'Relational schemas with JPA and Flyway migrations, PostgreSQL with pgvector, and hybrid BM25 + embedding search measured by MRR.',
  },
  {
    title: 'Cloud, DevOps & tooling',
    badge: 'Delivery',
    stat: 'AWS serverless',
    span: 'lg:col-span-7',
    items: ['AWS Lambda', 'Amazon S3', 'DynamoDB', 'Cognito', 'IAM', 'EC2', 'GitHub Actions', 'Docker', 'Docker Compose', 'Testcontainers', 'JUnit', 'pytest', 'Micrometer', 'Maven', 'Linux'],
    description: 'Serverless apps on AWS (Lambda, S3 presigned URLs, DynamoDB, Cognito) with least-privilege IAM, GitHub Actions CI on every push, Docker Compose environments, integration tests with Testcontainers, and metrics with Micrometer.',
  },
];

export function SkillsSection() {
  return (
    <Section id="skills">
      <SectionHeading eyebrow="03 / Tech stack" title="Skills &" accent="toolkit." />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid gap-6 lg:grid-cols-12"
      >
        {categories.map((c) => (
          <motion.div key={c.title} variants={fadeUp} className={`card p-8 sm:p-9 ${c.span}`}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold">{c.badge}</span>
              <span className="border border-bronze/40 bg-[#17130f] px-2.5 py-0.5 font-mono text-[10px] uppercase text-[#c4b5a5]">
                {c.stat}
              </span>
            </div>
            <h3 className="mb-3 font-display text-3xl uppercase tracking-wide text-white sm:text-4xl">{c.title}</h3>
            <p className="mb-7 max-w-xl text-sm font-light leading-relaxed text-muted">{c.description}</p>
            <div className="flex flex-wrap gap-2 border-t border-bronze/20 pt-4">
              {c.items.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
