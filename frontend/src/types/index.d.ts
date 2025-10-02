export interface Technology {
  name: string;
  category: string;
  icon?: {
    url: string;
  };
}

export interface DescriptionBlock {
  children: Array<{ text: string }>;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  description: DescriptionBlock[];
  image?: {
    url: string;
  };
  demoUrl?: string;
  technologies: Technology[];
  createdAt: string;
}
