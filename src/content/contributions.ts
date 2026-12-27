export const contributions = [
  {
    id: "frontend",
    title: "Frontend engineering",
    description:
      "Turn complex business workflows into consistent, maintainable interfaces.",
    evidence: [
      "Reusable components, hooks, and multi-stage recruitment and evaluation interfaces",
      "Bulk-import UX with failed-row reporting and validated workflows",
      "Query-cache invalidation, pagination, lazy loading, and dynamic forms",
    ],
    projects: ["LONY", "NILE"],
  },
  {
    id: "backend",
    title: "Backend engineering",
    description:
      "Connect application workflows to organized, type-safe business services.",
    evidence: [
      "NestJS modular monolith foundation and contract-first OpenAPI/Orval SDK delivery",
      "In-house authentication replacing Keycloak with rotated refresh tokens and TOTP MFA",
    ],
    projects: ["NILE"],
  },
  {
    id: "data",
    title: "Database engineering",
    description:
      "Model the relationships behind healthcare and operational workflows.",
    evidence: [
      "PostgreSQL schema design with Drizzle ORM and request-scoped transaction propagation",
      "SHA-256 tenant hash-chain audit ledgers and partitioned ICU telemetry ingest",
    ],
    projects: ["NILE"],
  },
  {
    id: "security",
    title: "Authentication & authorization",
    description: "Make access rules part of the application architecture.",
    evidence: [
      "Four-tier tenant hierarchy scoping and scoped RBAC with CONTEXT_DENIED audit events",
      "CSRF/Origin protection, HttpOnly/SameSite=Strict cookies, and tenant-scoped authorization",
    ],
    projects: ["NILE", "LONY"],
  },
  {
    id: "events",
    title: "Asynchronous processing",
    description:
      "Support application workflows with asynchronous event publishing.",
    evidence: [
      "Transactional outbox with FOR UPDATE SKIP LOCKED relay and idempotent consumer inbox",
      "At-least-once RabbitMQ foundation for independently retryable side effects",
    ],
    projects: ["NILE"],
  },
  {
    id: "delivery",
    title: "Delivery & collaboration",
    description:
      "Follow features from requirements through review and maintenance.",
    evidence: [
      "Requirement analysis, code reviews, and production bug fixes on a live SaaS",
      "Docker development and CI quality gates for SDK, lint, type, and test checks",
    ],
    projects: ["NILE", "LONY"],
  },
];
