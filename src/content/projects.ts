import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "nile",
    slug: "nile",
    title: "NILE",
    subtitle: "Enterprise Hospital Information & Management System",
    shortDescription:
      "Tenant-scoped patient, clinical, facility, and workforce workflows built on an atomic transactional core.",
    overview:
      "NILE is a multi-tenant healthcare management platform designed for integrated patient, clinical, facility, workforce, revenue, supply-chain, and informatics workflows. The documented Phase 1 scope covers 8 of 20 planned modules; the platform is in Phase 1 development.",
    problem:
      "Hospital operations involve interconnected workflows, strict access boundaries, and traceable audit requirements. The platform brings these business domains into one application with tenant-scoped authorization and atomic domain writes.",
    category: "Healthcare SaaS",
    role: "Full-Stack Development & Architecture",
    company: "Infinity Genesis Techso Pvt. Ltd.",
    status: "In Development — Phase 1",
    technologies: [
      "React.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Drizzle ORM",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Tailwind CSS",
      "shadcn/ui",
      "OpenAPI",
      "RabbitMQ",
      "Docker",
      "GitHub Actions",
    ],
    responsibilities: [
      "Authored the platform foundation: workspace setup, configuration, health checks, database transaction propagation, and scoped RBAC.",
      "Replaced Keycloak with in-house staff authentication using Argon2id credentials, HS256 JWT, transactionally rotated opaque refresh tokens with family revocation, AES-256-GCM TOTP MFA, and CSRF/Origin protection.",
      "Built tenant-scoped SHA-256 hash-chain audit ledgers written atomically with domain mutations through AsyncLocalStorage transaction propagation and tenant advisory locks.",
      "Implemented four-tier tenant hierarchy authorization (tenant, company, facility, department) with scoped role assignments and CONTEXT_DENIED security audit events.",
      "Established contract-first API delivery with OpenAPI export, Orval-generated SDKs, Zod schemas, and sdk:check quality gates.",
      "Built the transactional outbox and idempotent consumer foundation, plus partitioned ICU telemetry ingest and advisory-locked rollup workers.",
      "Developed React interfaces, dynamic forms, protected routes, and role-based views for the Phase 1 modules.",
    ],
    features: [
      "Platform administration and audit",
      "Patient registration, identity, and encounters",
      "Clinical care, IPD, and ICU workflows",
      "Facility, bed management, and dietary",
      "Workforce operations",
      "Informatics and reporting",
      "Tenant-scoped access control",
      "Dynamic forms and validation",
    ],
    challenges: [
      {
        title: "Tamper-evident audit without splitting transactions",
        solution:
          "Context: healthcare writes must be attributable and tamper-evident. Constraint: audit and domain data must never diverge on failure. Decision: propagate one PostgreSQL transaction through AsyncLocalStorage, take a tenant advisory lock on the chain head, and append SHA-256 hash-chained audit rows before commit. Trade-off: per-tenant write serialization on the chain head, mitigated by pre-hashing outside the lock and monthly partition archival planning.",
      },
      {
        title: "Replacing an external identity provider with in-house auth",
        solution:
          "Context: staff authentication needed tenant-aware session control and MFA. Constraint: an external IdP added deployment coupling and limited control over refresh-token family revocation. Decision: build Argon2id credentials, short-lived JWT, opaque rotated refresh tokens with reuse revocation, AES-256-GCM TOTP, double-submit CSRF, and HttpOnly/SameSite=Strict cookies. Trade-off: the application owns credential lifecycle and key rotation instead of delegating them.",
      },
      {
        title: "Four-tier tenant scoping at the application boundary",
        solution:
          "Context: tenant, company, facility, and department hierarchies narrow who can access a record. Constraint: request headers select context but must never grant access or allow spoofed IDs. Decision: a guard chain validates hierarchy ownership, derives missing parents, rejects mismatches with CONTEXT_DENIED security audit events, and checks scoped role assignments. Trade-off: enforcement is application-layer rather than PostgreSQL row-level security, so repository query discipline remains essential.",
      },
      {
        title: "Modular monolith with an outbox foundation",
        solution:
          "Context: authoritative writes span patient, clinical, facility, and audit tables. Constraint: asynchronous side effects must not weaken ACID invariants. Decision: keep authoritative commands in synchronous PostgreSQL transactions and persist events through a transactional outbox relayed with FOR UPDATE SKIP LOCKED to an idempotent consumer inbox. Trade-off: delivery is at-least-once with no global event ordering, and publishing remains opt-in while production consumers mature.",
      },
      {
        title: "High-density ICU telemetry storage",
        solution:
          "Context: bedside monitor streams need immutable raw samples and bounded query windows. Constraint: long retention raises storage, index, and restore costs. Decision: monthly range partitions, idempotent batch ingest with a batch ledger, advisory-locked rollups, and a telemetry store port that keeps the storage engine replaceable. Trade-off: partition maintenance and restore drills are required; moving to a dedicated time-series engine is deferred until measured volume justifies it.",
      },
    ],
    metrics: [
      { value: "4-tier", label: "Tenant hierarchy scoping" },
      { value: "SHA-256", label: "Hash-chain audit ledgers" },
      { value: "100k+", label: "Synthetic patient volume PASS" },
      { value: "8 / 20", label: "Documented Phase 1 module scope" },
    ],
    architecture: [
      {
        label: "React frontend",
        detail: "TypeScript · TanStack Query · validated dynamic forms",
      },
      {
        label: "OpenAPI SDK",
        detail: "Generated, type-safe contracts verified in CI",
      },
      {
        label: "NestJS modular monolith",
        detail: "Request transactions · 4-tier scoping · scoped RBAC",
      },
      {
        label: "Business modules",
        detail: "PLT · PAT · CLN (IPD/ICU) · FAC · WRK · REV · SCM · INF",
      },
      {
        label: "Persistence & audit",
        detail:
          "PostgreSQL · Drizzle ORM · SHA-256 tenant audit chains · partitioning",
      },
      {
        label: "Asynchronous processing",
        detail:
          "Transactional outbox · RabbitMQ relay · idempotent consumer foundation",
      },
    ],
    confidentialityNotice:
      "NILE is in Phase 1 development. This is a public summary of the product scope and my contribution. Source code, internal systems, and sensitive data are not published.",
  },
  {
    id: "lony",
    slug: "lony",
    title: "LONY",
    subtitle: "Enterprise HRMS & Recruitment SaaS",
    shortDescription:
      "Multi-stage recruitment interfaces, bulk-import UX, English/Spanish (EN/ES) translation support, and billing workflows on a live HR platform.",
    overview:
      "LONY is a live enterprise HR management and recruitment platform supporting employee management, recruitment workflows, assessments, interviews, subscriptions, and organizational operations. My work focuses on frontend workflows, API/schema integration, bulk-import UX, and recruitment feature maintenance within the broader team-built platform.",
    problem:
      "HR and recruitment teams need to move between employee operations, candidate pipelines, assessments, and interviews. The application brings those workflows into a consistent interface with role-based access and reusable interaction patterns.",
    category: "Enterprise SaaS",
    role: "Frontend Development & Production Maintenance",
    company: "Infinity Genesis Techso Pvt. Ltd.",
    status: "Production Application",
    technologies: [
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "Ant Design",
      "Stripe",
      "Socket.IO",
    ],
    responsibilities: [
      "Developed and maintained multi-stage recruitment and evaluation interfaces covering document validation, interviews, assessments, medical exams, offers, and contracts.",
      "Implemented English/Spanish (EN/ES) translation support across recruitment and HR workflows.",
      "Delivered bulk organization and employee CSV/XLS import flows with upload progress, templates, and failed-row error reporting.",
      "Integrated REST APIs, Stripe subscription and credit/billing workflows, and Socket.IO-based real-time interfaces.",
      "Reduced redundant API calls through query-cache invalidation discipline and reusable table/query components.",
      "Contributed to role-based access UI, code reviews, production bug fixes, and ongoing feature maintenance.",
    ],
    features: [
      "Employee and organization management",
      "Attendance and leave management",
      "Recruitment and candidate pipelines",
      "Kanban boards and assessments",
      "Interview management and onboarding",
      "Dashboards and analytics",
      "Subscription and billing",
      "Chat and notifications",
      "Internationalization (English/Spanish, EN/ES)",
    ],
    challenges: [
      {
        title: "Complex, multi-stage recruitment interfaces",
        solution:
          "Context: candidates move through validation, kanban, interviews, exams, medical checks, offers, and contracts. Constraint: stages have distinct forms and frequent UI regressions. Decision: built reusable components and hooks, drag-and-drop question ordering, a markdown-to-rich-text editor, and a shared exam result view. Trade-off: shared abstractions require careful per-stage validation, but keep the pipeline maintainable.",
      },
      {
        title: "Bulk imports with partial failures",
        solution:
          "Context: organizations import large employee and organization spreadsheets. Constraint: partial failures must be visible without discarding valid rows. Decision: delivered CSV/XLS upload progress, templates, and failed-row error lists on top of the platform's bulk import APIs. Trade-off: client-side validation stays lightweight while authoritative validation and deduplication remain server-side.",
      },
      {
        title: "Data-heavy application pages",
        solution:
          "Context: dashboards and employee tables load large datasets across many workflows. Constraint: redundant requests and unbounded rendering degrade responsiveness. Decision: applied TanStack Query cache invalidation after updates, pagination, lazy loading, and infinite scrolling. Trade-off: cache invalidation must be kept explicit across mutations that affect shared data.",
      },
    ],
    metrics: [
      { value: "Multi-stage", label: "Recruitment & evaluation workflows" },
      { value: "CSV / XLS", label: "Bulk import UX with failed-row reporting" },
      { value: "Stripe", label: "Subscription & credit UI integration" },
    ],
    architecture: [
      {
        label: "Next.js frontend",
        detail: "TypeScript · reusable components · custom hooks",
      },
      {
        label: "Application data",
        detail: "REST API integration · TanStack Query caching",
      },
      {
        label: "User workflows",
        detail: "Recruitment · HRMS · analytics · role-based interfaces",
      },
      {
        label: "Integrations",
        detail: "Stripe subscriptions · Socket.IO real-time communication",
      },
    ],
    confidentialityNotice:
      "My LONY contribution is frontend workflows, API/schema integration, bulk-import UX, and recruitment feature maintenance on a live multi-service platform; Redis, Kafka, Socket.IO, Stripe, and Kubernetes infrastructure were delivered by the team. Scope figures describe the project rather than exclusive individual ownership. Proprietary source code and employee or candidate data are not published.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
