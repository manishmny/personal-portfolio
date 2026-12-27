import {
  ArrowDown,
  ArrowRight,
  Braces,
  CreditCard,
  Database,
  Radio,
  Server,
  Users,
  Workflow,
} from "lucide-react";
export function ProjectVisual({ slug }: { slug: string }) {
  if (slug === "nile")
    return (
      <div className="project-visual visual-nile" aria-hidden="true">
        <div className="visual-grid" />
        <div className="visual-top">
          <span>NILE / SYSTEM OVERVIEW</span>
          <span>01</span>
        </div>
        <div className="nile-architecture">
          <div>
            <Braces size={20} />
            <span>
              <strong>React + TypeScript</strong>
              <small>Application workflows</small>
            </span>
          </div>
          <ArrowDown size={15} />
          <div>
            <Braces size={20} />
            <span>
              <strong>OpenAPI SDK</strong>
              <small>Type-safe API contracts</small>
            </span>
          </div>
          <ArrowDown size={15} />
          <div>
            <Server size={20} />
            <span>
              <strong>NestJS modular monolith</strong>
              <small>Business modules · tenant-scoped access</small>
            </span>
          </div>
          <ArrowDown size={15} />
          <div className="nile-data">
            <span>
              <Database size={17} />
              <strong>PostgreSQL</strong>
              <small>Drizzle ORM</small>
            </span>
            <span>
              <Radio size={17} />
              <strong>RabbitMQ</strong>
              <small>Event publishing</small>
            </span>
          </div>
        </div>
        <div className="visual-bottom">
          <span>Illustrative architecture / public-safe summary</span>
        </div>
      </div>
    );
  return (
    <div className="project-visual visual-lony" aria-hidden="true">
      <div className="visual-grid" />
      <div className="visual-top">
        <span>LONY / PEOPLE & OPERATIONS</span>
        <span>02</span>
      </div>
      <div className="workflow">
        <div className="workflow-icon">
          <Workflow size={29} />
        </div>
        <div>
          <span className="workflow-caption">
            Connected enterprise workflows
          </span>
          <strong>From candidate to colleague.</strong>
        </div>
      </div>
      <div className="visual-flow">
        <div>
          <Users size={18} />
          <span>Recruitment</span>
        </div>
        <ArrowRight size={16} />
        <div>
          <Workflow size={18} />
          <span>HR operations</span>
        </div>
        <ArrowRight size={16} />
        <div>
          <CreditCard size={18} />
          <span>Subscriptions</span>
        </div>
      </div>
      <div className="visual-bottom">
        <span>Conceptual workflow illustration</span>
        <span>NEXT.JS + TYPESCRIPT</span>
      </div>
    </div>
  );
}
