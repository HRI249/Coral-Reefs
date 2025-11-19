export interface ReefStat {
  id: number;
  label: string;
  value: string;
  description: string;
}

export interface NewsItem {
  id: number;
  date: string;
  category: string;
  title: string;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface CoralProfile {
  id: string;
  name: string;
  scientificName: string;
  role: string;
  importance: string;
  stats: {
    growth: number;
    resilience: number;
    depth: string;
  };
  image: string;
}