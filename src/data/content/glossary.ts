export interface GlossaryTerm {
  term: string;
  abbreviation?: string;
  category: 'AI & Data' | 'Cloud & DevOps' | 'Compliance & Security' | 'Software Engineering';
  definition: string;
  details: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Retrieval-Augmented Generation",
    abbreviation: "RAG",
    category: "AI & Data",
    definition: "An architectural approach that optimizes the output of a Large Language Model by querying verified, external knowledge sources before generating responses.",
    details: "RAG combines dense vector search databases with generative models. Instead of relying solely on static training parameters, a RAG system runs a query against a vector index, retrieves relevant documents, and passes them to the LLM to supply factual, context-grounded context. This minimizes LLM hallucinations on business metrics."
  },
  {
    term: "Vector Embeddings",
    category: "AI & Data",
    definition: "Mathematical representations of text, images, or files as dense coordinates in a high-dimensional vector space.",
    details: "Using embedding models, unstructured data is translated into mathematical arrays. Similar pieces of data are mapped closer together in this geometric space, enabling semantic searches, recommendation engines, and high-fidelity clustering algorithms based on contextual meaning rather than exact word matches."
  },
  {
    term: "HIPAA Compliant Software",
    category: "Compliance & Security",
    definition: "Web, mobile, or cloud applications built specifically under US Health Insurance Portability and Accountability Act guidelines to secure protected health information (PHI).",
    details: "Compliance requires end-to-end data encryption in transit and at rest, access control matrices, audit log tracking, secure business associate agreements (BAAs), and automated session expirations. These parameters prevent patient data leaks and ensure strict security auditing."
  },
  {
    term: "HL7 / FHIR",
    abbreviation: "FHIR",
    category: "Compliance & Security",
    definition: "Health Level Seven and Fast Healthcare Interoperability Resources, representing standardized frameworks for exchanging electronic health records between healthcare systems.",
    details: "FHIR utilizes modern JSON-based API structures and RESTful design patterns to simplify health tech integrations. This standard allows telehealth portals, EHR/EMR databases, and consumer devices to sync clinical and administrative data instantly without security sacrifices."
  },
  {
    term: "SOC2 Compliance",
    category: "Compliance & Security",
    definition: "An audit framework developed by the AICPA ensuring that service organizations securely manage client data to protect privacy, confidentiality, and system availability.",
    details: "SOC2 audits evaluate operational practices across five Trust Services Criteria: Security, Availability, Processing Integrity, Confidentiality, and Privacy. Achieving SOC2 certification indicates that an agency implements proactive threat monitoring, intrusion detection, firewalls, and rigorous physical/logical access controls."
  },
  {
    term: "tRPC",
    abbreviation: "TypeScript RPC",
    category: "Software Engineering",
    definition: "A library that enables developers to build end-to-end typesafe APIs without code generation or runtime schema compilation.",
    details: "By sharing type definitions directly between a TypeScript backend and frontend, tRPC eliminates the risk of runtime mismatch errors at the API boundaries. If a backend route schema changes, compiler errors trigger immediately on the frontend workspace, accelerating agile development cycles."
  },
  {
    term: "Edge Computing",
    category: "Cloud & DevOps",
    definition: "A distributed computing framework that executes code and processes telemetry closer to the source of data generation (like IoT sensors or user devices) rather than a centralized cloud data center.",
    details: "Edge processing reduces round-trip latency, conserves network bandwidth, and enables offline-first operation. By deploying neural network models onto edge boards (like NVIDIA Jetson) mounted directly on inspection drones, systems can execute object classification instantly without active internet connectivity."
  },
  {
    term: "Minimum Viable Product",
    abbreviation: "MVP",
    category: "Software Engineering",
    definition: "The most basic functional version of a software product launched to collect user feedback, validate market hypotheses, and secure early adoption with minimal risk.",
    details: "MVP engineering focuses strictly on critical features that solve the primary user problem. This methodology avoids early-stage over-engineering, allows rapid iteration based on real usage metrics, and lays a modular codebase foundation ready to scale under future architectural stages."
  },
  {
    term: "Kubernetes",
    abbreviation: "K8s",
    category: "Cloud & DevOps",
    definition: "An open-source container orchestration platform designed to automate the deployment, scaling, and management of containerized application components.",
    details: "Originally designed by Google, Kubernetes groups application containers into logical units for simple discovery and management. It provides automated load balancing, self-healing rollbacks, service directory lookups, secret configuration management, and elastic scaling parameters across multi-cloud clusters."
  },
  {
    term: "Large Language Model",
    abbreviation: "LLM",
    category: "AI & Data",
    definition: "A deep learning neural network trained on extensive text corpuses to comprehend, translate, summarize, and generate human-like natural language.",
    details: "LLMs leverage transformer architectures consisting of self-attention layers to process contextual data. In enterprise settings, these models are integrated with vector databases via RAG to execute smart workflow agents, automate email parsing, generate support replies, and run custom code generation."
  },
  {
    term: "CI/CD Pipeline",
    category: "Cloud & DevOps",
    definition: "Continuous Integration and Continuous Deployment, describing automated pipelines that validate code updates, execute unit tests, and deploy software releases securely.",
    details: "CI/CD automates the bridge between developer commits and active production builds. Every time code is pushed, runners build dependencies, run verification suites, inspect security profiles, and deploy containers without human downtime, ensuring high-frequency updates and high build reliability."
  },
  {
    term: "Microservices Architecture",
    category: "Software Engineering",
    definition: "An architectural style that structures a single application as a collection of autonomous, lightweight, and loosely coupled services communicating via lightweight APIs.",
    details: "Unlike monolithic systems, microservices isolate business functionalities. This allows engineering teams to deploy, scale, and update individual service instances independently using different technology stacks, preventing a single module failure from crashing the entire enterprise app."
  }
];
