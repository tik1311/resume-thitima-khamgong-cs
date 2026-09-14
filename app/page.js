import { FaGithub } from 'react-icons/fa';
import {
  LuArrowRight,
  LuArrowUp,
  LuBrain,
  LuCode,
  LuGraduationCap,
  LuLayers,
  LuMail,
  LuShieldCheck,
  LuTrophy,
} from 'react-icons/lu';
import Image from 'next/image';
import Counter from './components/Counter';
import nlpImg from './components/nlp.png';
import pmsImg from './components/pms.png';
import Nav from './components/Nav';
import ScrollReveal from './components/ScrollReveal';
import TechTag from './components/TechTag';

export default function Home() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <header className="hero" id="home">
        <div className="reveal show">
          <span className="hero-eyebrow">
            Computer Science Graduate · 3 Years Experience
          </span>
          <h1>
            Hi, I&apos;m Thitima —<br />
            <span className="grad-text">IT Solutions Developer</span>
          </h1>
          <p className="lead">
            I build things across two worlds: award-winning NLP /
            machine-learning research and production-grade full-stack systems
            used by real organizations.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#projects">
              View My Work <LuArrowRight aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in Touch
            </a>
          </div>
          <div className="stats">
            <div className="stat">
              <b>
                <Counter to={3} suffix="+" />
              </b>
              <small>Years Experience</small>
            </div>
            <div className="stat">
              <b>
                <Counter to={2} delay={480} />
              </b>
              <small>Flagship Projects</small>
            </div>
          </div>
        </div>

        <div className="hero-visual reveal show">
          <div className="portrait">
            <div className="initials">TK</div>
            <div className="badge-float">
              <LuTrophy aria-hidden="true" /> Best Paper
            </div>
            <div className="glass">
              <b>Thitima Khamgong</b>
              <span>IT Solutions Developer</span>
            </div>
          </div>
        </div>
      </header>

      {/* EDUCATION */}
      <section id="education">
        <div className="sec-head reveal">
          <span className="kicker">Background</span>
          <h2>Education</h2>
        </div>
        <div className="edu-wrap">
          <div className="edu-item reveal">
            <div className="dot">
              <LuGraduationCap aria-hidden="true" />
            </div>
            <div>
              <h3>
                Bachelor of Science in Computer Science
                <span className="edu-year">2022</span>
              </h3>
              <div className="place">
                Kasetsart University, Sriracha Campus · Faculty of Science,
                Dept. of Computer Science
              </div>
            </div>
          </div>
          <div className="edu-item reveal">
            <div className="dot">
              <LuGraduationCap aria-hidden="true" />
            </div>
            <div>
              <h3>
                Master of Science in Computer Science — Independent Research
                Track
                <span className="edu-year">2026</span>
              </h3>
              <div className="place">
                Kasetsart University · Faculty of Science, Dept. of Computer
                Science
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="sec-head reveal">
          <span className="kicker">About Me</span>
          <h2>Research rigor meets real-world engineering</h2>
        </div>
        <div className="about-grid">
          <div className="reveal">
            <p>
              Computer Science graduate (Master&apos;s / Independent Research
              track, <strong>Kasetsart University</strong>, Faculty of Science,
              Dept. of Computer Science) with hands-on experience spanning NLP /
              Machine-Learning research and full-stack enterprise software
              engineering.
            </p>
            <p>
              I delivered an{' '}
              <strong>
                award-winning cross-lingual depression-detection model
              </strong>{' '}
              (Best Paper, NCCIT 2025) and independently architected a{' '}
              <strong>production HR performance-management platform</strong>{' '}
              used by a real institution — demonstrating both research depth and
              the ability to ship complex, secure software end-to-end.
            </p>
          </div>
          <div className="info-card reveal">
            <div className="row">
              <span>Name</span>
              <b>Thitima Khamgong</b>
            </div>
            <div className="row">
              <span>Position</span>
              <b>IT Solutions Developer</b>
            </div>
            <div className="row">
              <span>Experience</span>
              <b>3 Years</b>
            </div>
            <div className="row">
              <span>University</span>
              <b>Kasetsart Univ.</b>
            </div>
            <div className="row">
              <span>Award</span>
              <b className="accent">NCCIT 2025</b>
            </div>
            <div className="row">
              <span>GitHub</span>
              <b>
                <a
                  className="inline-link"
                  href="https://github.com/tik1311"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub aria-hidden="true" /> @tik1311
                </a>
              </b>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="sec-head reveal">
          <span className="kicker">Featured Work</span>
          <h2>Flagship Projects</h2>
          <p>
            Two projects that define my range — from research to production.
          </p>
        </div>

        {/* Project 1 */}
        <article className="project reverse reveal">
          <div>
            <div className="award-ribbon">
              <LuTrophy aria-hidden="true" /> Best Paper — NCCIT 2025
            </div>
            <h3>
              Depression Detection from Social Media Text Using Different
              Language Datasets &amp; Deep Learning Techniques
            </h3>
            <div className="subtitle">
              Independent NLP Research · Kasetsart University
            </div>
            <p>
              A cross-lingual NLP pipeline that transfers knowledge from
              abundant English mental-health data to low-resource Thai
              social-media text for depression detection.
            </p>
            <ul className="feat-list">
              <li>
                Compared two cross-lingual strategies: translate-then-finetune
                vs. language-agnostic embeddings.
              </li>
              <li>
                Benchmarked 4 transformers (PhayaThaiBERT, WangchanBERTa,
                SimCSE+RoBERTa, LaBSE).
              </li>
              <li>
                Proved LLM translation (Qwen2.5-72B) beats traditional NMT
                (NLLB-200) downstream.
              </li>
              <li>
                Best pipeline: Qwen translation → PhayaThaiBERT fine-tuning,
                with class-imbalance handling.
              </li>
            </ul>
            <div className="tags">
              {[
                'Python',
                'HuggingFace',
                'PyThaiNLP',
                'PhayaThaiBERT',
                'Qwen2.5-72B',
                'LaBSE',
              ].map(t => (
                <TechTag key={t} label={t} />
              ))}
            </div>
          </div>
          <div className="p-visual one">
            <Image
              src={nlpImg}
              alt="Cross-lingual depression detection pipeline: English dataset, Qwen and NLLB-200 translation, Thai transformers and LaBSE classifier"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className="p-visual-img"
              placeholder="blur"
            />
            <div className="float-chip" style={{ top: '18px', left: '18px' }}>
              Thai ↔ English
            </div>
            <div
              className="float-chip"
              style={{ bottom: '18px', right: '18px', color: 'var(--yellow)' }}
            >
              <LuTrophy aria-hidden="true" /> Best Paper
            </div>
          </div>
        </article>

        {/* Project 2 */}
        <article className="project reveal">
          <div className="p-visual two">
            <Image
              src={pmsImg}
              alt="Annual Performance Appraisal System dashboard in dark and light themes"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className="p-visual-img"
              placeholder="blur"
            />
            <div
              className="float-chip"
              style={{ top: '18px', right: '18px', color: 'var(--yellow)' }}
            >
              700+ files
            </div>
            <div
              className="float-chip"
              style={{ bottom: '18px', left: '18px' }}
            >
              Next.js 16 · React 19
            </div>
          </div>
          <div>
            <div className="subtitle" style={{ marginTop: 0 }}>
              Full-Stack Production System · Dusit Thani College
            </div>
            <h3>Annual Performance Appraisal System</h3>
            <p>
              An independently architected, bilingual, multi-role HR platform
              replacing a paper-based review process with secure multi-level
              approval workflows, scoring rules, and reporting.
            </p>
            <ul className="feat-list">
              <li>
                Fail-closed 5-role RBAC enforced via middleware across 40+
                protected routes.
              </li>
              <li>
                Approval-workflow state machine: 6 statuses, 3 configurable
                signature chains.
              </li>
              <li>
                Multi-respondent scoring with &quot;highest-level-wins&quot;
                reconciliation + full audit history.
              </li>
              <li>
                Server-side PDF (Puppeteer) &amp; Excel (ExcelJS) exports, SMTP
                retry queue, cron jobs.
              </li>
              <li>
                PostgreSQL + Supabase RLS, Prisma (250+ models) — access control
                at the DB layer.
              </li>
            </ul>
            <div className="tags">
              {[
                'Next.js 16',
                'React 19',
                'TypeScript',
                'Prisma 7',
                'Supabase',
                'Recharts',
              ].map(t => (
                <TechTag key={t} label={t} />
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="sec-head reveal">
          <span className="kicker">What I Do</span>
          <h2>Skills &amp; Toolbox</h2>
          <p>
            A blend of machine-learning research tooling and modern full-stack
            engineering.
          </p>
        </div>
        <div className="skills-grid">
          {SKILLS.map(s => {
            const Icon = s.icon;
            return (
              <div className="skill-card reveal" key={s.title}>
                <div className="ico">
                  <Icon aria-hidden="true" />
                </div>
                <h3>{s.title}</h3>
                <div className="tags">
                  {s.tags.map(t => (
                    <TechTag key={t} label={t} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="on-light">
        <div className="reveal">
          <span
            className="kicker"
            style={{
              color: 'var(--coral)',
              display: 'block',
              marginBottom: '14px',
              letterSpacing: '3px',
            }}
          >
            Get In Touch
          </span>
          <h2>
            Let&apos;s build something <span className="grad-text">great</span>{' '}
            together
          </h2>
          <p>
            Open to research collaborations, engineering roles, and interesting
            problems worth solving.
          </p>
          <div className="contact-links">
            <a className="btn btn-primary" href="mailto:thitima235@gmail.com">
              <LuMail aria-hidden="true" /> Email Me
            </a>
            <a
              className="btn btn-ghost"
              href="https://github.com/tik1311"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a className="btn btn-ghost" href="#home">
              <LuArrowUp aria-hidden="true" /> Back to Top
            </a>
          </div>
        </div>
      </section>

      <footer className="on-light">
        © 2026 Thitima Khamgong · Built with <span>♥</span> &amp; code
      </footer>

      <ScrollReveal />
    </>
  );
}

const SKILLS = [
  {
    icon: LuCode,
    title: 'Languages',
    tags: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    icon: LuBrain,
    title: 'AI / ML / NLP',
    tags: [
      'HuggingFace Transformers',
      'BERT fine-tuning',
      'PhayaThaiBERT',
      'WangchanBERTa',
      'LLM translation (Qwen)',
      'PyThaiNLP',
      'Cross-lingual transfer',
      'Class-imbalance handling',
    ],
  },
  {
    icon: LuLayers,
    title: 'Full-Stack Web',
    tags: [
      'Next.js (App Router)',
      'React',
      'Prisma',
      'PostgreSQL',
      'Supabase (Auth/RLS/Storage)',
      'Tailwind CSS',
      'Radix UI',
    ],
  },
  {
    icon: LuShieldCheck,
    title: 'System Design',
    tags: [
      'Role-based access control',
      'Workflow state machines',
      'Service-layer architecture',
      'Fail-closed security design',
    ],
  },
];
