import type { Profile } from './types.ts'

export const profile: Profile = {
  name: 'Purushottam Vyankatrao Barde',
  designation: 'Senior Data Scientist',
  city: 'Pune',
  country: 'India',
  quote: 'Learn steadily, work calmly, and let curiosity lead the way.',
  bio:
    'I am a data scientist based in Pune, India, with over seven years of experience in Generative AI, ' +
    'machine learning, and natural language processing. I enjoy building enterprise-grade AI solutions, ' +
    'using Retrieval-Augmented Generation, Google ADK, and cloud-based architectures, that make data and ' +
    'knowledge easier to access. I value continuous learning and clear communication, and I enjoy working ' +
    'closely with engineers, domain experts, and business teams to solve problems thoughtfully.',
  portrait: {
    src: 'images/portrait.webp',
    alt: 'Portrait of Purushottam Vyankatrao Barde',
    width: 800,
    height: 955,
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/purushottam-barde-9687b51aa',
    youtube: 'https://www.youtube.com/@Purushottam_Barde',
  },
  hometown: { city: 'Nanded', state: 'Maharashtra' },
  dateOfBirth: '1997-10-17',
  contactPhone: { name: 'Purushottam Barde', display: '+91 95520 68704', tel: '+919552068704' },

  projects: [
    {
      name: 'Charlie Chatbot',
      category: 'Generative AI',
      description:
        'An intelligent finance-domain chatbot that answers questions over CSV data using retrieval-augmented generation.',
      contributions: [
        'Built the chatbot with the Gemini 2.0 Flash LLM and a vector database',
        'Created a Google BigQuery pipeline for processing and managing financial datasets',
        'Designed the LangChain workflow and refined the prompts to improve accuracy',
        'Designed a hybrid search (semantic + keyword) for faster, more precise answers',
        'Deployed on GCP Cloud Run with Cloud Build, using Docker and GitHub CI/CD',
      ],
      technologies: [
        'Python',
        'SQL',
        'LangChain',
        'Gemini 2.0 Flash',
        'BigQuery',
        'Vertex AI',
        'Cloud Run',
        'Cloud Build',
        'Docker',
      ],
    },
    {
      name: 'RiskWarden',
      category: 'Machine Learning',
      description: 'Predictive modelling to help prevent mining accidents.',
      contributions: [
        'Gathered data from several sources across multiple stages',
        'Performed EDA, preprocessing, and feature engineering in Python',
        'Developed a model that reached 92% accuracy and refined it as new data arrived',
        'Worked closely with data engineers, domain experts, and business analysts',
      ],
      technologies: ['Python'],
    },
  ],

  skills: [
    {
      title: 'Generative AI',
      skills: [
        { name: 'LLMs', icon: 'sparkles' },
        { name: 'RAG', icon: 'fileSearch' },
        { name: 'LangChain', icon: 'langchain' },
        { name: 'Prompt Engineering', icon: 'message' },
        { name: 'Fine-tuning', icon: 'sliders' },
        { name: 'LoRA', icon: 'layers' },
        { name: 'QLoRA', icon: 'layers' },
        { name: 'Embeddings', icon: 'grid' },
        { name: 'Hybrid Search', icon: 'search' },
        { name: 'Vector Databases', icon: 'database' },
        { name: 'RAGAS', icon: 'gauge' },
        { name: 'FastAPI', icon: 'fastapi' },
        { name: 'Guardrails & Responsible AI', icon: 'shield' },
      ],
    },
    {
      title: 'Agentic AI',
      skills: [
        { name: 'AI Agents', icon: 'bot' },
        { name: 'ReAct Agents', icon: 'loop' },
        { name: 'Google Agent Development Kit (ADK)', icon: 'google' },
        { name: 'Tool & Function Calling', icon: 'wrench' },
        { name: 'MCP', icon: 'mcp' },
      ],
    },
    {
      title: 'Cloud & Deployment',
      skills: [
        { name: 'GCP (Vertex AI, BigQuery, Cloud Run, Cloud Build)', icon: 'googlecloud' },
        { name: 'AWS (S3, EC2)', icon: 'cloud' },
        { name: 'Docker', icon: 'docker' },
        { name: 'GitHub', icon: 'github' },
      ],
    },
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Python', icon: 'python' },
        { name: 'SQL', icon: 'database' },
      ],
    },
  ],

  education: [
    { qualification: 'Master of Business Administration (MBA)', year: 2024 },
    { qualification: 'Bachelor of Engineering, Mechanical Engineering', year: 2019 },
  ],

  professionalInterests: ['Generative AI and agentic AI', 'Data storytelling'],
  personalInterests: ['Reading books', 'Listening to podcasts', 'Cycling', 'Running'],

  gallery: [
    {
      src: 'images/gallery-mountains.webp',
      alt: 'Purushottam standing outdoors with snow-capped mountains behind him',
      width: 1000,
      height: 2233,
    },
    {
      src: 'images/gallery-trees.webp',
      alt: 'Purushottam in a white formal shirt, standing among green trees',
      width: 1000,
      height: 1273,
    },
    {
      src: 'images/gallery-smile.webp',
      alt: 'Purushottam smiling in a light blue formal shirt',
      width: 1000,
      height: 1317,
    },
  ],
}
