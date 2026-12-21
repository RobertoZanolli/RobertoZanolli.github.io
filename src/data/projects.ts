export interface Project {
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  external: boolean;
}

export const projects: Project[] = [
  {
    title: 'semantique ant',
    description:
      'lightweight open-source system 1 decision models (ant-08b and ant-4b) built on qwen3.5 backbones for calibrated candidate scoring, ranking, and local/edge serving.',
    linkLabel: 'view project',
    href: '/semantique-ant',
    external: false,
  },
  {
    title: 'enys',
    description:
      'ai-powered web fitness app. features an ai chatbot, workout split generator, weight tracking, and ai-driven insights for personalized training recommendations.',
    linkLabel: 'view project',
    href: '/enys',
    external: false,
  },
  {
    title: 'dokkument',
    description:
      'zero-dependency, ai-ready cli for project docs in .dokk files. supports inline context notes, json/agents.md export, live link checks, and an optional mcp server.',
    linkLabel: 'view project',
    href: '/dokkument',
    external: false,
  },
  {
    title: 'hyperspectral image unmixing',
    description:
      'cnn-based autoencoder for improved hyperspectral image unmixing using tensorflow and keras. extracts pure spectral signatures from mixed pixel data.',
    linkLabel: 'view on github',
    href: 'https://github.com/RobertoZanolli/image-unmixing-cnn',
    external: true,
  },
  {
    title: 'european sales study',
    description:
      'interactive power bi dashboard analyzing european sales data with regional insights, trend visualization, and performance metrics for corporate decision-making.',
    linkLabel: 'view on github',
    href: 'https://github.com/RobertoZanolli/European-corporates-sales-analysis',
    external: true,
  },
  {
    title: 'heart disease prediction',
    description:
      'ml model predicting heart disease risk using logistic regression, svm, and random forest. analyzes patient data to identify risk factors and support early diagnosis.',
    linkLabel: 'view on github',
    href: 'https://github.com/RobertoZanolli/Heart-Disease-Classification---University-Project-2023-2024',
    external: true,
  },
  {
    title: 'global salary analysis',
    description:
      'python analysis of global data science compensation trends across regions and industries. explores salary distributions, experience correlations, and geographic variations.',
    linkLabel: 'view on github',
    href: 'https://github.com/RobertoZanolli/Global-Salary-Analysis',
    external: true,
  },
];
