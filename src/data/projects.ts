export interface Project {
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  external: boolean;
}

export const projects: Project[] = [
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
      'command-line tool for quick access to your documentation links. uses simple .dokk files to manage and open resources directly from your terminal without breaking your workflow.',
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
