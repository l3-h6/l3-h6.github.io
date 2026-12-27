import type { ProjectContent } from "../../types";

export default {
  title: "Prithak Creation (Joint Venture with Smaitic Labs)",
  theme: "dark",
  tags: ["temporal", "typescript", "postgresql", "langgraph", "kubernetes", "aws"],
  live: "https://prithakcreation.com",
  description:
    "Joint venture with Smaitic Labs · Dec 2024 – Present<br/><br/>Senior Software Engineer (SDE3) · Dec 2026 – Present<br/>Software Engineer II (SDE2) · Apr 2026 – Nov 2026<br/>Software Engineer I (SDE1) · Dec 2024 – Mar 2026",
  seoDescription:
    "Pratik Neupane leads order-fulfilment architecture at Prithak Creation: Temporal orchestration, PostgreSQL and AI returns for a 17,000+ practice marketplace.",
  components: [
    {
      type: "list",
      props: {
        title: "Senior Software Engineer (SDE3)",
        items: [
          "Lead the architecture of a new order-fulfilment platform between procurement and a new Supplier Platform, on a marketplace connecting 250+ DSOs, 17,000+ practices and 800+ suppliers (3.1M+ SKUs) across 7 countries",
          "Designed a Temporal-based order orchestrator, a deterministic rules engine with a module registry, SLA clocks, an event inbox, a fulfilment API contract, and a shared PostgreSQL schema replacing the MongoDB orders collection (~167k supplier orders per month, 9M order lines)",
          "Increased the fulfilment rate to 97% and reduced open orders from ~27% to 1%",
          "Built an AI returns pipeline with LangGraph-based email classification, LLM-drafted clarifications, guardrails, and a per-line returns state machine with ops confirmation",
          "Built a Claude Code SDLC plugin that takes a Jira ticket through interview, plan, TDD, review and PR with approval gates, guard hooks and read-only verification sub-agents; codified house style across a six-repo workspace with 21 automated tests",
        ],
      },
    },
    {
      type: "list",
      props: {
        title: "Software Engineer II (SDE2)",
        items: [
          "Led cross-functional teams of 5–6 engineers across 4 HIPAA-compliant healthcare applications covering procurement, sales, reporting, ERP and ticketing",
          "Built an agentic email-to-action orchestration system with graph-based stateful workflows, specialised agents, AWS SES/S3 event-driven ingestion, deterministic business rules, idempotent tool execution and audit logging",
          "Built PostgreSQL schemas with Prisma: 25+ tables for the Sales and Procurement Portal and 21+ tables for a medical-equipment service system with SLA breach tracking and auto-escalation",
          "Managed distributed data warehouses across 7 countries with ETL pipelines, automated reporting and Apache Flink CDC connectors for real-time cross-region sync",
          "Developed payment integration SDKs and workflows for medical equipment procurement",
          "Ran containerised services on Docker and Kubernetes (EKS) with Jenkins and Helm CI/CD, using Redis for caching and sessions",
        ],
      },
    },
    {
      type: "list",
      props: {
        title: "Software Engineer I (SDE1)",
        items: [
          "Built HIPAA-compliant healthcare applications with encryption, audit logging, RBAC and access controls",
          "Built visualisation and analytics dashboards for healthcare clients on top of the data warehouse",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
