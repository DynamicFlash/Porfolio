import type {
  EducationItem,
  ExperienceDomain,
  ExperienceRole,
  LeadershipInfo,
  ProfileInfo,
  ProjectCategory,
  ProjectItem,
  SkillGroup,
  SummaryTrack,
} from '../types/portfolio';

export const PROFILE: ProfileInfo = {
  firstName: 'Aldrin',
  lastName: 'Fernandes',
  fullName: 'Aldrin Fernandes',
  headline: 'Senior AIML Engineer',
  cardSubtitle: 'Tiger Analytics • Senior AIML Engineer',
  tagline: 'Multi-Agent GenAI • LLM Gateways & Serving • Production MLOps',
  location: 'Remote, India',
  phone: '+91 9511851440',
  email: 'aldrin.a.fernandes@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aldrin-fernandes-127985126',
  github: 'https://github.com/DynamicFlash',
  experienceBadge: '8 Yrs',
  bio: 'I am a highly skilled Machine Learning Engineer with 8 years of experience across diverse industries such as Automotive, Banking, Manufacturing, Energy, and Retail. I am collaborative and passionate about continuous learning and have a proven ability to implement robust systems within expected project timelines for customer-centric and stakeholder-centric applications. I have extensive experience collaborating with customers to elicit requirements, design, and implement robust automated machine learning pipelines, ensuring efficient and accurate model deployments.',
  stats: [
    {
      value: '8 Years',
      label: 'Engineering Experience',
      detail: 'Production GenAI, ML & distributed data systems',
    },
    {
      value: '5 Industries',
      label: 'Domain Breadth',
      detail: 'Automotive, Banking, Manufacturing, Energy & Retail',
    },
    {
      value: '15 Systems',
      label: 'Delivered Initiatives',
      detail: 'LLM gateways, MCP, multi-agent AI, RAG & edge CV',
    },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'genai',
    label: 'GenAI, Agents & LLM Tooling',
    description:
      'Multi-agent orchestration, prompt programming, MCP servers, gated RAG, and guardrails.',
    items: [
      'Azure OpenAI Service',
      'Azure AI Foundry',
      'LiteLLM',
      'OpenAI',
      'Ollama',
      'DSPy',
      'MCP',
      'LangChain',
      'LangGraph',
      'Autogen',
      'Azure AI Search',
      'Chainlit',
      'FAISS',
    ],
  },
  {
    id: 'ml',
    label: 'ML, Fine-Tuning & Inference',
    description:
      'Model quantization, LLM benchmarking, forecasting, deep learning, and computer vision.',
    items: [
      'Python',
      'Hugging Face',
      'ONNX Runtime GenAI',
      'TensorRT-LLM',
      'PyTorch Forecasting',
      'Nixtla (NBEATSx)',
      'TensorFlow',
      'Keras',
      'Scikit-learn',
      'ONNX',
      'OpenVINO',
      'Hyperopt',
    ],
  },
  {
    id: 'data',
    label: 'Data, Compute & Streaming',
    description:
      'Distributed feature pipelines, in-memory caching, event streams, and relational stores.',
    items: [
      'PySpark',
      'Databricks',
      'Azure Synapse',
      'Pandas',
      'Dask',
      'Ray',
      'Redis / Redis Streams',
      'Apache Ignite',
      'Debezium',
      'Kafka',
      'MySQL',
      'Oracle SQL',
    ],
  },
  {
    id: 'mlops',
    label: 'MLOps, Serving & Cloud Infra',
    description:
      'High-throughput model serving, observability, security guardrails, IoT edge, and CI/CD.',
    items: [
      'FastAPI',
      'RayServe',
      'KServe',
      'MLflow',
      'Docker',
      'Kubernetes (AKS)',
      'Nginx',
      'Dynatrace',
      'Okta / OIDC',
      'GitHub Actions & Workflows',
      'Azure ML',
      'Azure Digital Twin',
      'Azure Functions',
      'Azure IoT Hub',
    ],
  },
];

export const LEADERSHIP: LeadershipInfo = {
  role: 'Technical & Team Leadership',
  company: 'Tiger Analytics',
  location: 'Remote',
  period: 'March 2024 – Present',
  highlights: [
    'Led a 3-member team in the development and delivery of an LLM-based chatbot; collaboratively defined project timelines, managed deliverables, and contributed technically through successful completion.',
    'Led a diverse team of 5 engineers in building and productionizing a custom LLM gateway service; defined timelines, managed deliverables, established clear KPIs, and consistently exceeded performance targets.',
  ],
};

export const SUMMARY_TRACKS: SummaryTrack[] = [
  {
    id: 'ml-engineer',
    role: 'Machine Learning Engineering',
    projectCount: '13 Initiatives',
    highlights: [
      'Architected modular multi-region LLM gateways (LiteLLM, Redis Streams, Oracle DB, Dynatrace, ServiceNow auto-ticketing) with Responsible AI guardrails (Palo Alto, WitnessAI) and priority-based routing.',
      'Built an MCP server and OIDC-secured GPT Action wrapper for Finance teams, compressing weekly reporting cycles into near real-time natural language interactions.',
      'Led ML delivery for a multi-region E-Commerce Shopping Assistant using DSPy prompt programming and a two-stage AI workflow, alongside LangGraph Web-Explorer browser automation.',
      'Deployed quantized Microsoft Phi-3 (4k/128k) models on AKS using ONNX Runtime GenAI (INT-4/FLOAT8), benchmarked TTFT/TPS/ITL, and fine-tuned GPT-4.1-nano on client product catalogs.',
      'Delivered Autogen multi-agent assistants (Merchant Assistance & IT-Helpdesk with Chainlit), enterprise RAG chatbots, and PySpark/Redis recommendation APIs (+30% average base value).',
      'Productionized NBEATSx solar forecasting (3–7% MAPE), Azure Digital Twins with edge machine vision & PLC control, and daily Azure Synapse fleet analytics pipelines.',
    ],
  },
  {
    id: 'systems-engineer',
    role: 'Systems Engineering (TCS)',
    projectCount: '2 Initiatives',
    highlights: [
      'Built a real-time banking fraud detection pipeline using PySpark, Hyperopt/SparkTrials Random Forest tuning, and Spark Structured Streaming inference across multi-region data.',
      'Implemented L2/L3 autonomous vehicle perception and control subsystems (NVIDIA DAVE-2 MPC in CARLA with transfer learning, road sign reconstruction) and an NLP defect classifier achieving 94% accuracy.',
    ],
  },
];

export const EXPERIENCE_DOMAINS: ExperienceDomain[] = [
  'All',
  'GenAI & Agents',
  'MLOps & Cloud',
  'Data & Streaming',
  'Vision & IoT',
  'Autonomous & Risk',
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'tiger-senior-mle',
    role: 'Senior Machine Learning Engineer',
    company: 'Tiger Analytics',
    location: 'Remote',
    period: 'January 2025 – Present',
    isCurrent: true,
    initiatives: [
      {
        id: 'llm-gateway-v2',
        title: 'LLM Gateway',
        domains: ['GenAI & Agents', 'MLOps & Cloud'],
        tech: [
          'Azure Foundry',
          'LiteLLM',
          'OpenAI',
          'Docker',
          'GitHub Workflows',
          'Okta',
          'Redis',
          'Azure Kubernetes Service',
          'Nginx',
          'Dynatrace',
        ],
        bullets: [
          'Designed a modular LLM service comprising a LiteLLM proxy for unified provider-agnostic APIs, a Redis Streams logging pipeline, an Oracle DB Log Consumer updating Redis hashes on configurable failure thresholds, and an automated ServiceNow (SNOW) incident service with auto-resolution and existing-ticket updates.',
          'Integrated Dynatrace and custom async hooks (async_pre_call_hook, async_log_success_event, async_log_failure_event) to stream telemetry to Redis for an anti-fragile logging architecture.',
          'Extended the service with Responsible AI capabilities via Dependency Inversion to plug in firewall/guardrail providers, integrating Palo Alto and WitnessAI.',
          'Ensured high availability across multiple regions with priority-based routing and automated multi-region CI/CD deployments using GitHub Workflows.',
        ],
      },
      {
        id: 'customgpt-finance',
        title: 'CustomGPT for Finance Team',
        domains: ['GenAI & Agents', 'MLOps & Cloud'],
        tech: ['FastAPI', 'MCP', 'Azure Blob Storage', 'AKS', 'OIDC'],
        bullets: [
          'Engineered an MCP server exposing real-time planned and actual sales data per store, including data snapshots.',
          'Created a secure GPT Action wrapper exposing finance data to Custom GPTs via OIDC authentication.',
          'Reduced financial reporting cycles from weekly reports to near real-time natural language interactions for stakeholders.',
        ],
      },
      {
        id: 'ecommerce-shopping-assistant',
        title: 'E-Commerce Shopping Assistant',
        domains: ['GenAI & Agents'],
        tech: ['DSPy', 'FastAPI', 'Azure AI Search', 'Azure OpenAI', 'MCP'],
        bullets: [
          'Designed and led the ML team for an LLM-based chatbot on the client e-commerce website with multi-region deployment for high availability.',
          'Structured the assistant as a two-stage AI workflow: an Uncover State to clarify customer intent followed by a Recommend/DIY/Comparison State for product recommendations, DIY steps, and brand/product comparisons.',
          'Adopted DSPy prompt programming over traditional prompt engineering to maintain coherent behavior across LLM model changes, iterating rapidly with customer control-group feedback.',
        ],
      },
      {
        id: 'web-explorer',
        title: 'Web-Explorer',
        domains: ['GenAI & Agents'],
        tech: ['LangChain', 'LangGraph'],
        bullets: [
          "Led requirements elicitation for a web browser automation platform enhancing LangGraph's Web-Voyager with multi-agent capabilities.",
          'Automated static workflows including employee onboarding/termination, competitor product description scraping, and natural-language website testing.',
          'Enabled business stakeholders to author ad-hoc live website tests with minimal technical debt.',
        ],
      },
      {
        id: 'llm-deployment-finetuning',
        title: 'LLM Deployment and Fine-Tuning',
        domains: ['GenAI & Agents', 'MLOps & Cloud'],
        tech: [
          'Azure AI Foundry',
          'Hugging Face',
          'ONNX Runtime GenAI',
          'TensorRT-LLM',
          'AKS',
          'GPT-4.1-nano',
        ],
        bullets: [
          "Deployed Microsoft's Phi-3 4k/128k models end-to-end on GPU/CPU node pools in an AKS cluster using ONNX Runtime GenAI with INT-4/FLOAT8 quantization.",
          'Benchmarked self-hosted vs. cloud-managed LLMs across TTFT, TPS, and ITL latency and throughput metrics.',
          'Fine-tuned GPT-4.1-nano on the client product catalog using 100 products across 5 categories.',
        ],
      },
      {
        id: 'merchant-assistance',
        title: 'Merchant Assistance',
        domains: ['GenAI & Agents', 'MLOps & Cloud'],
        tech: ['Autogen', 'AKS', 'Chainlit'],
        bullets: [
          'Designed a multi-agent merchant assistant for sales insights and inventory management featuring 5 specialized agents: Planning Agent, Retail Domain Expert Agent, sandboxed Python Code Implementation Agent, Analyst Agent, and Inventory Management Agent for reorders and discounts.',
          'Incorporated human validation and an LLM-based task manager that tracked step completion across agent responses, integrated into a Chainlit UI.',
        ],
      },
      {
        id: 'it-helpdesk',
        title: 'IT-Helpdesk',
        domains: ['GenAI & Agents', 'MLOps & Cloud'],
        tech: ['Autogen', 'Chainlit', 'Azure AI Search', 'AKS', 'GitHub Workflows'],
        bullets: [
          'Built core agents for a 4-agent IT helpdesk PoC covering context retrieval, ServiceNow ticket creation, API-based device/printer resets, and query/ticket summarization.',
          'Developed the Retrieval Agent (vector DB knowledge base) and Summary Agent (tailored instructions from retrieved documents), plus a Chainlit UI tracking active agents and workflow steps.',
          'Deployed on AKS inside the client network with GitHub Workflows CI/CD.',
        ],
      },
    ],
  },
  {
    id: 'tiger-mle',
    role: 'Machine Learning Engineer',
    company: 'Tiger Analytics',
    location: 'Remote',
    period: 'July 2023 – December 2024',
    initiatives: [
      {
        id: 'llm-gateway-v1',
        title: 'LLM Gateway',
        domains: ['GenAI & Agents', 'MLOps & Cloud'],
        tech: [
          'Azure OpenAI Service',
          'Ollama',
          'FastAPI',
          'Docker',
          'GitHub Workflows',
          'Okta',
          'Redis',
          'Azure Kubernetes Service',
          'Nginx',
        ],
        bullets: [
          'Developed an LLM gateway service providing a unified API across both cloud-based and on-premises Large Language Models.',
          'Distributed LLMs and gateway services across multiple regions with performance-based routing for high availability, automated via GitHub Workflows CI/CD.',
          'Implemented application- and model-level rate limiting to optimize costs and improve resource visibility.',
        ],
      },
      {
        id: 'rag-support-chatbot',
        title: 'LLM-Based Chatbot for Customer Support Executives',
        domains: ['GenAI & Agents', 'MLOps & Cloud'],
        tech: [
          'Azure AI Search',
          'Azure OpenAI Service',
          'FastAPI',
          'Docker',
          'LangChain',
          'LibreOffice',
          'Azure Kubernetes Service',
          'GitHub Workflows',
        ],
        bullets: [
          'Implemented a Retrieval Augmented Generation (RAG) chatbot using Azure AI Search, reducing resolution and onboarding time for customer support executives.',
          'Built a document extraction pipeline converting pages to images and leveraging GPT-4o to extract tables and visual content while minimizing hallucinations.',
          'Created Azure Blob Storage ingestion and indexing pipelines (PDF, DOCX, TXT) with GPT-4o semantic chunking, deployed across regions via GitHub Workflows.',
        ],
      },
      {
        id: 'ecommerce-recsys',
        title: 'Recommendation Systems for E-Commerce',
        domains: ['Data & Streaming', 'MLOps & Cloud'],
        tech: [
          'PySpark',
          'Azure Databricks',
          'FastAPI',
          'Kubernetes',
          'Debezium',
          'Redis',
          'Oracle SQL',
          'GitHub Workflows',
        ],
        bullets: [
          'Trained an item-based collaborative filtering model across ~50,000 products out of 125,000 catalog items, increasing average base value by 30%.',
          'Built a high-throughput recommendation API utilizing Top-K filtering from Redis with Debezium change capture.',
          'Implemented scheduled ingestion, enrichment, and scoring workflows in Databricks with Oracle SQL, deployed via GitHub Workflows.',
        ],
      },
    ],
  },
  {
    id: 'tiger-senior-analyst',
    role: 'Senior Analyst – Machine Learning Engineer',
    company: 'Tiger Analytics',
    location: 'Remote',
    period: 'July 2022 – June 2023',
    initiatives: [
      {
        id: 'solar-irradiance',
        title: 'Solar Irradiance Prediction with NBEATSx',
        domains: ['Data & Streaming', 'MLOps & Cloud'],
        tech: ['Pandas', 'Matplotlib', 'Nixtla', 'PyTorch Forecasting', 'Azure ML'],
        bullets: [
          'Performed exploratory data analysis (EDA) for solar irradiance forecasting.',
          'Built an NBEATSx forecasting model achieving 3–7% MAPE and served inference via Azure ML managed endpoints.',
        ],
      },
      {
        id: 'digital-twins',
        title: 'Azure-Based Digital Twins for Smart Manufacturing with Machine Vision',
        domains: ['Vision & IoT', 'MLOps & Cloud'],
        tech: [
          'Azure Digital Twin',
          'Azure Functions',
          'ONNX',
          'OpenVINO',
          'KepServerEX',
          'OPC',
          'Azure IoTHub',
          'Azure IoT Edge Runtime',
        ],
        bullets: [
          'Modeled Digital Twins to visualize factory-floor machine vision solutions using Azure Digital Twin and Azure Functions.',
          'Implemented automated and manual PLC value updates from the digital twin interface via KepServerEX and OPC APIs.',
          'Deployed edge vision models to Azure IoT Hub devices running IoT Edge Runtime with remote model updates, local/cloud storage sync, and gateway support.',
        ],
      },
      {
        id: 'fleet-driver',
        title: 'Fleet Driver Analysis Platform',
        domains: ['Data & Streaming'],
        tech: ['PySpark', 'Azure Databricks', 'Azure Synapse'],
        bullets: [
          'Engineered and validated features for a regression model predicting fuel economy.',
          'Implemented daily scheduled feature engineering and scoring pipelines in Azure Synapse and Azure Databricks.',
        ],
      },
    ],
  },
  {
    id: 'tcs-systems-engineer',
    role: 'Systems Engineer',
    company: 'Tata Consultancy Services',
    location: 'Pune',
    period: 'January 2019 – July 2022',
    initiatives: [
      {
        id: 'fraud-detection',
        title: 'Fraud Detection API for Banking Systems',
        domains: ['Autonomous & Risk', 'Data & Streaming'],
        tech: ['PySpark', 'SparkSQL', 'Hyperopt', 'SparkTrials', 'Spark Structured Streaming'],
        bullets: [
          'Implemented multi-region data ingestion and enrichment pipelines to build training datasets under limited entries.',
          'Performed distributed hyperparameter tuning of a Random Forest classifier using Hyperopt and SparkTrials, evaluating classification metrics at scale.',
          'Deployed a Spark Structured Streaming service for real-time model inference.',
        ],
      },
      {
        id: 'autonomous-vehicle',
        title: 'Subsystems for L2 and L3 Autonomous Vehicles',
        domains: ['Autonomous & Risk', 'Vision & IoT'],
        tech: ['PySpark', 'Python', 'Keras', 'Scikit-learn', 'CARLA', 'NVIDIA DAVE-2'],
        bullets: [
          "Developed a Model Predictive Controller (MPC) component utilizing NVIDIA's DAVE-2 architecture in CARLA simulation, followed by transfer learning for real-world scenarios.",
          'Implemented road sign identification for waypoint navigation with reconstruction and distribution across the cluster.',
          'Built a machine learning report analysis tool to classify system defects with 94% accuracy.',
        ],
      },
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Explainable AI',
  'Streaming',
  'Autonomous',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'spark-kafka',
    title: 'Secure Spark Structured Streaming using Kafka',
    category: 'Streaming',
    description:
      'Comprehensive guide on establishing secure connections with a Kafka cluster using Apache Spark Structured Streaming.',
    url: 'https://dynamicflash.github.io/Spark_Kafka/',
    urlLabel: 'View Guide',
    tech: ['Apache Spark', 'Kafka', 'Structured Streaming', 'Security'],
  },
  {
    id: 'xai-lrp',
    title: 'XAI Model using Layerwise Relevance Propagation',
    category: 'Explainable AI',
    description:
      'TensorFlow implementation of Layerwise Relevance Propagation (LRP) for justifying model predictions in high-stakes Medical and Automotive AI applications.',
    url: 'https://github.com/DynamicFlash/Layerwise_relevance_propogation_tf/blob/main/SDC_explainable.ipynb',
    urlLabel: 'Open Notebook',
    referenceLink: {
      label: 'Original TU Berlin LRP Tutorial',
      url: 'https://git.tu-berlin.de/gmontavon/lrp-tutorial',
    },
    tech: ['TensorFlow', 'Explainable AI', 'LRP', 'Computer Vision'],
  },
  {
    id: 'xai-visualbackprop',
    title: 'XAI Model using VisualBackProp',
    category: 'Explainable AI',
    description:
      'Non-gradient-based XAI approach enabling near real-time interpretation, including a bespoke architecture weighting higher-order feature maps alongside lower-order details.',
    url: 'https://github.com/DynamicFlash/VisualBackProp_tf2/blob/main/VisualBackProp.ipynb',
    urlLabel: 'Open Notebook',
    tech: ['TensorFlow 2', 'VisualBackProp', 'Explainable AI', 'Real-Time CV'],
  },
  {
    id: 'dave2-transfer',
    title: 'Transfer Learning for Autonomous Driving (DAVE-2)',
    category: 'Autonomous',
    description:
      "Clean vanilla end-to-end implementation of NVIDIA's DAVE-2 steering architecture built independently of NDA workloads, paired with VisualBackProp interpretability exploration.",
    tech: ['Keras / TensorFlow', 'NVIDIA DAVE-2', 'Transfer Learning', 'VisualBackProp'],
  },
];

export const EDUCATION: EducationItem = {
  institution: 'Agnel Institute of Technology and Design',
  location: 'Assagao, Goa',
  degree: 'B.E. in Electronics and Communications Engineering',
  period: '2014 – 2018',
  project:
    'Biometric Attendance system using fingerprint minutiae extraction with remote server storage and authenticated access.',
  score: '71%',
};
