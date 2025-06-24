import { type LucideIcon, Bot, BrainCircuit, PenTool, Database, Speaker, Brain, Image as ImageIcon, Code } from 'lucide-react';

export type NewsUpdate = {
  id: number;
  title: string;
  description: string;
  company: 'OpenAI' | 'Google AI' | 'Microsoft AI' | 'Meta AI' | 'Anthropic';
  category: 'LLM' | 'Image Generation' | 'Platform' | 'Audio' | 'Research' | 'Developer Tools';
  date: string;
  link: string;
  icon: LucideIcon;
};

export const newsUpdates: NewsUpdate[] = [
  {
    id: 1,
    title: 'GPT-4o Launch',
    description: 'OpenAI introduces GPT-4o, a new flagship model that can reason across audio, vision, and text in real time.',
    company: 'OpenAI',
    category: 'LLM',
    date: '2024-05-13T10:00:00Z',
    link: 'https://openai.com/index/hello-gpt-4o/',
    icon: Bot,
  },
  {
    id: 2,
    title: 'Project Astra',
    description: 'Google AI unveils Project Astra, a real-time, multimodal AI assistant designed to be helpful in everyday life.',
    company: 'Google AI',
    category: 'Research',
    date: '2024-05-14T14:00:00Z',
    link: 'https://deepmind.google/technologies/gemini/astra/',
    icon: BrainCircuit,
  },
  {
    id: 3,
    title: 'Phi-3 Vision',
    description: 'Microsoft AI releases Phi-3-vision, a lightweight, multimodal model that brings language and vision capabilities to smaller devices.',
    company: 'Microsoft AI',
    category: 'LLM',
    date: '2024-05-15T09:00:00Z',
    link: 'https://azure.microsoft.com/en-us/blog/introducing-phi-3-a-highly-capable-and-cost-effective-small-language-model/',
    icon: Brain,
  },
  {
    id: 4,
    title: 'Llama 3 Release',
    description: 'Meta AI launches Llama 3, their next-generation open-source large language model, available in 8B and 70B parameter versions.',
    company: 'Meta AI',
    category: 'LLM',
    date: '2024-04-18T11:00:00Z',
    link: 'https://ai.meta.com/blog/meta-llama-3/',
    icon: Speaker,
  },
  {
    id: 5,
    title: 'Claude 3 Family',
    description: 'Anthropic announces the Claude 3 model family (Haiku, Sonnet, and Opus), setting new industry benchmarks across a wide range of cognitive tasks.',
    company: 'Anthropic',
    category: 'LLM',
    date: '2024-03-04T08:00:00Z',
    link: 'https://www.anthropic.com/news/claude-3-family',
    icon: PenTool,
  },
  {
    id: 6,
    title: 'GitHub Copilot Workspace',
    description: 'Microsoft AI presents a new Copilot-native developer environment for brainstorming, planning, building, and testing code.',
    company: 'Microsoft AI',
    category: 'Developer Tools',
    date: '2024-04-29T13:00:00Z',
    link: 'https://github.blog/2024-04-29-github-copilot-workspace-no-more-boilerplate/',
    icon: Code,
  },
  {
    id: 7,
    title: 'Google I/O AI Updates',
    description: 'A comprehensive overview of all AI-powered features and products announced at Google I/O, including Gemini 1.5 Pro updates.',
    company: 'Google AI',
    category: 'Platform',
    date: '2024-05-14T18:00:00Z',
    link: 'https://blog.google/technology/ai/google-io-2024-gemini-era/',
    icon: Database,
  },
  {
    id: 8,
    title: 'Sora Video Generation',
    description: 'OpenAI reveals Sora, a text-to-video model capable of creating realistic and imaginative scenes from text instructions.',
    company: 'OpenAI',
    category: 'Image Generation',
    date: '2024-02-15T15:00:00Z',
    link: 'https://openai.com/index/sora/',
    icon: ImageIcon,
  },
];
