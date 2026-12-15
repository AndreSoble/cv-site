export interface Link {
  label: string;
  labelDE?: string;
  url: string;
}

export interface Bullet {
  text: string;
  detail?: string[];
}

export interface Experience {
  period: string;
  company: string;
  role: string;
  description: Bullet[];
  tags: string[];
  links?: Link[];
}

export const experience: Experience[] = [
  {
    period: '2026 — Present',
    company: 'SIGNAL IDUNA',
    role: 'AI Engineer',
    description: [
      {
        text: 'Evolving the central input management system that all incoming input to SIGNAL IDUNA flows through (~250K documents/week): document classification and extraction that turn unstructured documents into structured data, and introducing AI into it.',
        detail: [
          'Intelligent document processing with Google Document AI as a core part of daily work.',
          'Google Cloud stack: Document AI, Cloud Storage buckets, Cloud Workstations.',
          'The input management team handles every incoming document and message for the company.',
        ],
      },
      {
        text: 'Pushing adoption of modern AI tooling: Google Antigravity for agentic development in daily work, and Vertex AI for decision steps inside the input process itself.',
      },
    ],
    tags: ['Input Management', 'Document Classification', 'Information Extraction', 'Google Document AI', 'Vertex AI', 'Google Antigravity', 'Google Cloud (GCP)', 'Cloud Storage', 'Cloud Workstations', 'Document Processing'],
  },
  {
    period: '2024 — 2026',
    company: 'Kühne + Nagel',
    role: 'Senior Data Scientist',
    description: [
      {
        text: 'Developed K.AI — company-wide conversational AI platform enabling ~8,000 employees to chat with and discover data across the company; de facto platform, ML, and backend engineer across the full stack.',
        detail: [
          '3,000–4,000 queries/day in production.',
          'Started from an AWS blueprint/accelerator, then extensively rebuilt and extended; backend predominantly Python (FastAPI).',
        ],
      },
      {
        text: 'Owned the platform\'s technical architecture: defined standards, roadmaps, and quality/acceptance criteria; decided on production readiness of core components and presented to management.',
        detail: [
          'Documented key technology and architecture decisions with evaluated alternatives and rationale.',
          'Co-shaped the platform-wide API-first strategy; built programmatic access for other developer teams.',
          'End-to-end ownership of migrating core services to a service-oriented, container-based architecture.',
        ],
      },
      {
        text: 'Technical anchor as the team scaled 5→20 across two squads; temporarily led a team of up to 10 — prioritisation and cross-team coordination.',
        detail: [
          'Broke down epics, planned work in Kanban, onboarded new engineers; code reviews and knowledge transfer.',
          'Central point of contact for generative AI across the multi-site AI teams.',
        ],
      },
      {
        text: 'Led evolution from retrieval-only RAG (Phase 1) to a full agentic system (Phase 2): LangGraph orchestration, LiteLLM abstraction, MCP with OAuth.',
        detail: [
          'Phase 1: RAG over internal knowledge bases; AppSync/GraphQL API, Cognito + SSO auth, CDK-deployed.',
          'Phase 2: stateful LangGraph orchestration — RAG is one tool the agent can invoke, not the default path.',
          'Bidirectional, interactive conversation flow for steering and controlling AI agents (human-in-the-loop).',
          'MCP with OAuth: built and consumed MCP servers; enabled internal K+N developer teams to expose their own services to K.AI — turning the platform into a company-wide extensible agent.',
        ],
      },
      {
        text: 'Built AWS-native retrieval infrastructure: OpenSearch hybrid search, Cohere embeddings and reranking; CDK-deployed.',
        detail: [
          'Custom multi-format ingestion pipeline: extracts text and images from PDFs, DOCX, PPTX, PNG/JPG — OCR applied to every image type, not just scanned documents.',
          'Images enriched with OCR text and Gemini-generated descriptions; references preserved so the LLM can include images directly in its responses.',
          'Currently ~8M chunks across ~5M documents in production; crawlers for Confluence and internal sites.',
          'AWS Titan + Cohere embeddings via Bedrock; S3, DynamoDB, Step Functions, Lambda.',
        ],
      },
      {
        text: 'Built the quality and operations foundation: evaluation framework, CI/CD, observability, and workspace analytics.',
        detail: [
          'Self-built RAGAS-inspired framework: LLM-as-a-judge, curated domain datasets, regression gates — not built on top of the RAGAS library.',
          'Operations: CI/CD with automated tests, container-based dev/deploy workflows, logging and observability; incident analysis and resolution.',
          'Product monitoring for adoption, search gaps, and content health; used to define launch criteria and guide iteration.',
          'Workspace dashboard: team leads track usage patterns, knowledge gaps, and content quality per workspace.',
        ],
      },
      {
        text: 'Implemented real-time streaming, resumable state, access control, and data privacy compliance.',
        detail: [
          'WebSocket-based streaming protocol for real-time response UX.',
          'ElastiCache/Valkey for resumable LangGraph and WebSocket state; RDS (PostgreSQL) for durable conversation persistence, with schema design and versioned migrations.',
          'Authentication, authorisation, and role-based access control.',
          'PII pipeline in ELT warehouse offload: conversations and sensitive data older than 90 days automatically anonymised or deleted.',
        ],
      },
    ],
    tags: ['Agentic AI', 'RAG', 'LangGraph', 'LiteLLM', 'MCP', 'Hybrid Search', 'Reranking', 'AWS Bedrock', 'Google Vertex AI', 'OpenSearch', 'Cohere', 'AWS CDK', 'EKS', 'Kubernetes', 'AppSync', 'Cognito', 'ElastiCache', 'PostgreSQL', 'RAGAS', 'LLM-as-judge', 'WebSocket', 'Python', 'FastAPI', 'Docker', 'CI/CD'],
  },
  {
    period: '2022 — 2024',
    company: 'Kühne + Nagel',
    role: 'Data Scientist',
    description: [
      {
        text: 'Built multi-step business partner matching pipeline to enrich K+N\'s internal data against Dun & Bradstreet.',
        detail: [
          'Three-stage hierarchy: CDQ/D&B score gating → LaBSE cosine similarity → Azure OpenAI GPT-4 Turbo structured outputs as final fallback.',
          'Over time, the GPT-4 stage replaced several intermediate steps as it proved more robust and maintainable.',
        ],
      },
      {
        text: 'Achieved 92% cost reduction and 98% precision vs. prior manual workflow — key contribution to the solution recognised with the CDQ Good Practice Award 2025.',
        detail: [
          'Planned and ran the first bulk run over the entire business partner base, incl. capacity planning and dedicated Azure OpenAI PTUs; iterative prompt engineering for reliable structured outputs.',
          'Created ground-truth labels; requirements engineering with cross-functional stakeholders.',
          'Delivered as an internal data product consumed across K+N; award came after Andre moved to the next project.',
        ],
      },
      {
        text: 'Ran daily ELT pipelines with Kubeflow Pipelines — integrating data from Oracle and heterogeneous enterprise systems into Snowflake.',
        detail: [
          'Loaded from Oracle and other internal source systems into Snowflake; applied transformations and enrichment directly on Snowflake.',
          'Combined data across K+N\'s heterogeneous IT landscape — multiple systems, formats, and ownership boundaries — into consolidated business partner records.',
          'Work extended beyond matching: supported broader data product work including partner groupings and related entity consolidation.',
        ],
      },
    ],
    tags: ['Azure OpenAI', 'GPT-4 Turbo', 'LaBSE', 'Semantic Similarity', 'Structured Outputs', 'Prompt Engineering', 'Kubeflow', 'ELT', 'Snowflake', 'Python', 'CDQ', 'Dun & Bradstreet'],
    links: [{ label: 'CDQ Good Practice Award 2025 ↗', url: 'https://newsroom.kuehne-nagel.com/kuehnenagel-wins-cdq-good-practice-award-2025/' }],
  },
  {
    period: '2021 — 2022',
    company: 'moinAI (knowhere GmbH)',
    role: 'Software Developer / ML Specialist',
    description: [
      {
        text: 'Full-stack scope across NLP, backend, infrastructure, and ML on the moinAI SaaS product (5M+ conversations, 150+ companies).',
      },
      {
        text: 'Migrated entire infrastructure from Heroku to Kubernetes on OVH — ~50% cost reduction.',
        detail: [
          'Owned full migration from Heroku (no infrastructure) to OVH infrastructure-as-a-service.',
          'Set up GitHub Actions CI/CD pipelines with deployment to Kubernetes on OVH.',
        ],
      },
      {
        text: 'Implemented multi-channel integrations with third-party CRM and support platforms (Zendesk, zChat, Zapier) and customer/partner systems.',
      },
      {
        text: 'Built unsupervised intent discovery — a data flywheel for continuous model improvement.',
        detail: [
          'Embedded and clustered new + historical user messages; compared clusters against known intents.',
          'Detects genuinely new intent categories not yet covered by the model.',
        ],
      },
      {
        text: 'Owned and extended AI/NLP components; built repeatable active learning retraining workflows to reduce per-customer iteration cycles.',
      },
      {
        text: 'Built a public GPT-3 chatbot demo for OMR Festival enabling flexible off-script conversations — before ChatGPT existed.',
      },
    ],
    tags: ['Python', 'Node.js', 'Express', 'MongoDB', 'NLP', 'Sentence Embeddings', 'Clustering', 'Intent Discovery', 'Active Learning', 'GPT-3', 'Kubernetes', 'OVH', 'GitHub Actions'],
  },
  {
    period: '2019 — 2021',
    company: 'moinAI (knowhere GmbH)',
    role: 'Working Student — NLP Researcher',
    description: [
      {
        text: 'Researched and built an in-house NLP pipeline to replace Google Dialogflow — surpassed Dialogflow\'s performance on moinAI\'s use case.',
        detail: [
          'Covered the full loop: training, evaluation, hosting, and inference.',
          'Text classification + intent recognition; GPT-2 for synthetic training data augmentation.',
          'Enabled moinAI to own its NLP stack rather than depend on a third-party service.',
        ],
      },
      {
        text: 'Owned implementation and architecture of the knowhere AI application.',
      },
    ],
    tags: ['NLP', 'Text Classification', 'Intent Discovery', 'Clustering', 'BERT', 'Transformers', 'HuggingFace', 'PyTorch', 'GPT-2', 'Active Learning', 'Python'],
  },
  {
    period: '2015 — 2019',
    company: 'ISEC7 GmbH',
    role: 'Working Student — QA & Support',
    description: [
      {
        text: 'QA for the ISEC7 EMM Suite (enterprise mobility management & monitoring) across Android and iOS device rollout; close collaboration with developers in a Kanban workflow.',
      },
      {
        text: 'Support analyst for BlackBerry UEM; first-level end-user support and ticketing system.',
      },
    ],
    tags: ['QA', 'Enterprise Mobility', 'BlackBerry UEM', 'Android', 'iOS'],
  },
];
