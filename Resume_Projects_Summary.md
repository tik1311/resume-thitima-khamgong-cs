# Resume Project Summary — Master's Graduate (Computer Science)

> Ready-to-use content for building a resume / CV / portfolio. Covers two flagship projects: an award-winning NLP research project and a production-grade full-stack enterprise system.

---

# Detail

Name : Thitima Khamgong
Position : IT Solutions developer
Work Experience 3 Year.

---

## Professional Summary

Computer Science graduate (Master's / Independent Research track, Kasetsart University) with hands-on experience spanning **NLP/Machine Learning research** and **full-stack enterprise software**. Delivered an award-winning cross-lingual depression-detection model (Best Paper, NCCIT 2025) and independently architected a production HR performance-management platform used by a real institution — demonstrating both research rigor and the ability to ship complex, secure, real-world software end-to-end.

---

## Project 1 — Depression Detection from Social Media Text Using Different Language Datasets and Deep Learning Techniques
**Independent Research Study · Kasetsart University, Faculty of Science, Dept. of Computer Science**
**🏆 Best Paper Award — NCCIT 2025 (21st National Conference on Computing and Information Technology)**

### Problem
Thai-language datasets for social-media depression detection are scarce, while English datasets are abundant. Built a cross-lingual NLP pipeline that transfers knowledge from English mental-health data to a low-resource language (Thai).

### What I Built
- Designed and compared **two cross-lingual strategies**: (1) translate English training data into Thai and fine-tune a Thai language model, vs. (2) use language-agnostic embeddings with no translation step.
- Benchmarked **4 transformer-based classifiers**: PhayaThaiBERT, WangchanBERTa, SimCSE+RoBERTa (Thai), and LaBSE.
- Evaluated **two translation engines** — Qwen2.5-72B-Instruct (LLM-based) vs. NLLB-200-3.3B (traditional NMT) — and proved LLM-based translation produced superior downstream classification results.
- Built a full Thai NLP preprocessing pipeline using **PyThaiNLP** (tokenization, stopword removal, NER stripping) plus English text cleaning (HTML/emoji/URL removal).
- Addressed class imbalance with weighted-loss training; used a proper 75/10/15 train/val/test split.
- Best pipeline: **Qwen LLM translation → PhayaThaiBERT fine-tuning**, outperforming all other model/translation combinations.

### Data
- Training: Reddit English mental-health corpus (Kayalvizhi & Thenmozhi, 2022) — r/depression, r/MentalHealth, r/anxiety, r/loneliness, r/stress.
- Evaluation: Thai-language Storylog & Blogspot posts (Hämäläinen et al., 2021) for real cross-lingual validation.

### Tech Stack
`Python` · `HuggingFace Transformers` · `PyThaiNLP` · `PhayaThaiBERT` · `WangchanBERTa` · `LaBSE` · `Qwen2.5-72B-Instruct` · `NLLB-200`

### Resume Bullet Points
- Designed and implemented a cross-lingual depression-detection pipeline transferring English mental-health training data to Thai using LLM-based translation (Qwen2.5-72B) and PhayaThaiBERT fine-tuning — **awarded Best Paper at NCCIT 2025**.
- Benchmarked 4 transformer architectures and 2 translation strategies for low-resource NLP classification, demonstrating that LLM-based translation outperforms traditional NMT and language-agnostic embedding approaches.
- Built an end-to-end Thai/English NLP preprocessing and training pipeline (PyThaiNLP, HuggingFace Transformers) with class-imbalance handling for a mental-health text classification task.

---

## Project 2 — Annual Performance Appraisal System (Enterprise HR Platform)
**Independently architected, full-stack production system — deployed for an institutional client (Dusit Thani College)**

### Problem
Replace a manual, paper-based annual performance review process with a secure, bilingual, multi-role web platform supporting complex multi-level approval workflows, scoring rules, and reporting/export needs across an entire organization.

### What I Built
- **Role-Based Access Control (RBAC):** designed a 5-role permission system (Employee → Manager → HR Admin → Executive → System Admin) with a **fail-closed security model** — any undefined route is denied by default — enforced via middleware across 40+ routes.
- **Multi-level approval workflow engine:** a state machine with 6 statuses (draft, under review, approved, rejected, archived, expired) and 3 configurable approval chains (2/3/4-signature variants), including business rules such as "rejections always return to the employee" and "HR can acknowledge but never alter scores."
- **Multi-respondent scoring system:** employees, managers, and grand managers can each submit responses; a "highest level wins" rule reconciles multiple inputs into the final record while preserving full audit history.
- **Grade-specific scoring model:** 3 distinct scoring rubrics (Executive/Manager/Staff) combining KPIs, competencies, and individual development plans (IDP) into weighted 100-point scores.
- **Bilingual product (Thai/English):** URL-level localization with `next-intl`, including native Thai route segments, transparently normalized in middleware.
- **Reporting & exports:** server-side PDF generation (Puppeteer + Chromium) of full evaluation reports with embedded signatures/photos, plus Excel exports (ExcelJS) with charts for HR and executives.
- **Executive analytics dashboard:** real-time KPI and completion-rate visualizations (Recharts) scoped to each executive's own division.
- **Operational reliability:** SMTP (Office 365) email notifications with an automatic retry queue; scheduled cron jobs for evaluation-deadline expiry and background event processing; HMAC-signed session/role caching to cut redundant database lookups at scale.
- **Data layer:** PostgreSQL via Supabase with Row-Level Security policies, modeled through Prisma ORM (250+ models), enforcing access control at the database level, not just the application layer.

### Tech Stack
`Next.js 16 (App Router)` · `React 19` · `TypeScript` · `Prisma 7 + PostgreSQL` · `Supabase (Auth/DB/Storage)` · `Tailwind CSS 4` · `Radix UI / shadcn` · `TanStack Query` · `Zod` · `React Hook Form` · `Puppeteer` · `ExcelJS` · `Nodemailer` · `next-intl` · `Recharts` · `Vitest` · `Playwright`

### Scale
702 source files (388 `.ts` + 314 `.tsx`), 10 feature modules, 12 dedicated service layers, 250+ data models, 40+ protected routes, 2 supported locales, 5 access-control roles.

### Resume Bullet Points
- Independently architected and built a full-stack enterprise performance-management system (Next.js 16, React 19, TypeScript, PostgreSQL/Supabase, Prisma) serving a real institutional client end-to-end.
- Designed a fail-closed, 5-role RBAC system and a multi-variant approval-workflow state machine handling 6 statuses and 3 signature chains with strict business-rule enforcement.
- Built a multi-respondent evaluation and scoring engine reconciling inputs from employees, managers, and executives with a "highest-level-wins" rule, supporting 3 distinct grade-based scoring rubrics.
- Implemented bilingual (Thai/English) routing and UI, server-side PDF/Excel report generation, SMTP notification pipelines with retry logic, and scheduled background jobs — a production system spanning 700+ files across 10 feature modules.

---

## Combined Skills Summary

| Category | Skills |
|---|---|
| **Languages** | Python, TypeScript, JavaScript, SQL |
| **AI / ML / NLP** | HuggingFace Transformers, BERT fine-tuning (PhayaThaiBERT, WangchanBERTa), LLM-based translation (Qwen), PyThaiNLP, cross-lingual transfer learning, class-imbalance handling |
| **Full-Stack Web** | Next.js (App Router), React, Prisma, PostgreSQL, Supabase (Auth/RLS/Storage), Tailwind CSS, Radix UI |
| **System Design** | Role-based access control, workflow state machines, service-layer architecture, fail-closed security design |

---

## Suggested Resume Layout Order

1. Header (Name, Contact, LinkedIn/GitHub:https://github.com/tik1311)
2. Education (Master's / Independent Research, Kasetsart University)
3. Professional Summary (from above)
4. Project 1 — Depression Detection (research/ML credibility + award)
 Project 2 — Performance Appraisal System (full-stack production credibility)
4. Skills table
