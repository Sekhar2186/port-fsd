const skills = [
  {
    title: "Frontend Engineering",
    level: "Advanced",
    stack: ["Next.js", "React", "TypeScript", "Motion", "Design Systems"],
  },
  {
    title: "Backend Systems",
    level: "Advanced",
    stack: ["Node.js", "Express", "PostgreSQL", "REST APIs", "WebSockets"],
  },
  {
    title: "DevOps & Delivery",
    level: "Intermediate+",
    stack: ["Vercel", "Docker", "GitHub Actions", "Prisma", "CI/CD"],
  },
  {
    title: "CS Foundations",
    level: "Strong",
    stack: ["DSA", "DBMS", "OS", "CN", "Object-Oriented Design"],
  },
];

const projects = [
  {
    name: "CampusConnect",
    period: "Jan 2026 - Present",
    description:
      "A student networking platform with real-time announcements, role-based dashboards, and smart attendance flows.",
    impact: "600+ student pilot, 38% lift in event engagement.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "Socket.IO"],
  },
  {
    name: "HireFlow AI",
    period: "Aug 2025 - Dec 2025",
    description:
      "ATS-style application suite with AI resume scoring, recruiter pipelines, and auto interview scheduling.",
    impact: "42% faster resume screening for partner startup.",
    tech: ["React", "Express", "OpenAI API", "MongoDB"],
  },
  {
    name: "AgroPulse",
    period: "May 2025 - Jul 2025",
    description:
      "Multilingual crop advisory app combining weather signals, fertilizer plans, and market trend snapshots.",
    impact: "Validated by 120+ farmers in nearby districts.",
    tech: ["Next.js", "Python API", "Chart.js", "Firebase"],
  },
];

const experience = [
  {
    role: "Full Stack Developer Intern",
    org: "TechNova Labs",
    time: "Summer 2025",
    points: [
      "Reduced duplicate backend modules by ~30% through reusable API services.",
      "Built accessible UI components and standardized design tokens.",
      "Shipped analytics dashboards consumed in weekly leadership reviews.",
    ],
  },
  {
    role: "Open Source Contributor",
    org: "JavaScript Community Projects",
    time: "2024 - Present",
    points: [
      "Contributed bug fixes and documentation improvements across OSS repos.",
      "Triaged issues and improved contributor onboarding guides.",
      "Worked through code reviews and CI-based quality gates.",
    ],
  },
];

const metrics = [
  { label: "Projects Shipped", value: "12+" },
  { label: "Team Collaborations", value: "8" },
  { label: "Hackathons", value: "6" },
  { label: "Open Source PRs", value: "40+" },
];

export default function Home() {
  return (
    <main className="portfolio">
      <div className="ambient ambient-top" />
      <div className="ambient ambient-bottom" />

      <header className="topbar reveal">
        <p className="brand">
          <span className="dot" />
          IIITR / FSD
        </p>
        <nav>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
        </nav>
      </header>

      <section className="hero reveal delay-1">
        <div className="hero-copy">
          <p className="kicker">Portfolio 2026</p>
          <h1>
            Full Stack Developer
            <span>IIIT Raichur · CSE · 3rd Year</span>
          </h1>
          <p>
            I design and ship web products that blend robust architecture, expressive interfaces, and
            production-grade performance.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn-solid">
              Explore Projects
            </a>
            <a href="#experience" className="btn-outline">
              View Experience
            </a>
          </div>
        </div>

        <aside className="hero-terminal">
          <p className="terminal-head">live_profile.ts</p>
          <code>
            <span>name: &quot;Student Developer&quot;</span>
            <span>focus: [&quot;frontend&quot;, &quot;backend&quot;, &quot;design&quot;]</span>
            <span>college: &quot;IIIT Raichur&quot;</span>
            <span>status: &quot;building meaningful products&quot;</span>
          </code>
        </aside>
      </section>

      <section className="metrics reveal delay-2" aria-label="Highlights">
        {metrics.map((metric) => (
          <article key={metric.label}>
            <h2>{metric.value}</h2>
            <p>{metric.label}</p>
          </article>
        ))}
      </section>

      <section id="skills" className="block reveal delay-3">
        <div className="section-title">
          <p>Capabilities</p>
          <h2>Skill Matrix</h2>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.title}>
              <div>
                <h3>{skill.title}</h3>
                <small>{skill.level}</small>
              </div>
              <ul>
                {skill.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="block reveal">
        <div className="section-title">
          <p>Selected Work</p>
          <h2>Projects</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project" key={project.name}>
              <div className="project-top">
                <h3>{project.name}</h3>
                <span>{project.period}</span>
              </div>
              <p>{project.description}</p>
              <p className="impact">{project.impact}</p>
              <div className="tags">
                {project.tech.map((tag) => (
                  <small key={tag}>{tag}</small>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="block reveal">
        <div className="section-title">
          <p>Journey</p>
          <h2>Experience</h2>
        </div>
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-card" key={item.role}>
              <div className="experience-top">
                <h3>{item.role}</h3>
                <span>{item.time}</span>
              </div>
              <p>{item.org}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
