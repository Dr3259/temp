import { type LucideIcon, Bot, BrainCircuit, PenTool, Database, Speaker, Brain, Image as ImageIcon, Code } from 'lucide-react';

export type NewsUpdate = {
  id: number;
  title: string;
  description: string;
  company: 'OpenAI' | 'Google AI' | 'Microsoft AI' | 'Meta AI' | 'Anthropic';
  category: 'LLM' | 'Image Generation' | 'Platform' | 'Audio' | 'Research' | 'Developer Tools';
  pricing: '商业' | '开源' | '研究';
  version?: string;
  date: string;
  link: string;
  icon: LucideIcon;
};

export const newsUpdates: NewsUpdate[] = [
  {
    id: 1,
    title: 'GPT-4o 发布',
    description: 'OpenAI 推出 GPT-4o，这是一款全新的旗舰模型，可以实时对音频、视觉和文本进行推理。',
    company: 'OpenAI',
    category: 'LLM',
    pricing: '商业',
    version: 'GPT-4o',
    date: '2024-05-13T10:00:00Z',
    link: 'https://openai.com/index/hello-gpt-4o/',
    icon: Bot,
  },
  {
    id: 2,
    title: 'Astra 项目',
    description: '谷歌人工智能发布了Astra项目，这是一个实时的多模式人工智能助手，旨在为日常生活提供帮助。',
    company: 'Google AI',
    category: 'Research',
    pricing: '研究',
    version: 'Astra',
    date: '2024-05-14T14:00:00Z',
    link: 'https://deepmind.google/technologies/gemini/astra/',
    icon: BrainCircuit,
  },
  {
    id: 3,
    title: 'Phi-3 Vision',
    description: '微软人工智能发布了 Phi-3-vision，这是一款轻量级的多模式模型，可为小型设备带来语言和视觉功能。',
    company: 'Microsoft AI',
    category: 'LLM',
    pricing: '开源',
    version: 'Phi-3 Vision',
    date: '2024-05-15T09:00:00Z',
    link: 'https://azure.microsoft.com/en-us/blog/introducing-phi-3-a-highly-capable-and-cost-effective-small-language-model/',
    icon: Brain,
  },
  {
    id: 4,
    title: 'Llama 3 发布',
    description: 'Meta AI 推出了下一代开源大型语言模型 Llama 3，提供 8B 和 70B 参数版本。',
    company: 'Meta AI',
    category: 'LLM',
    pricing: '开源',
    version: 'Llama 3',
    date: '2024-04-18T11:00:00Z',
    link: 'https://ai.meta.com/blog/meta-llama-3/',
    icon: Speaker,
  },
  {
    id: 5,
    title: 'Claude 3 系列',
    description: 'Anthropic 宣布推出 Claude 3 模型系列（Haiku、Sonnet 和 Opus），在一系列认知任务中树立了新的行业基准。',
    company: 'Anthropic',
    category: 'LLM',
    pricing: '商业',
    version: 'Claude 3',
    date: '2024-03-04T08:00:00Z',
    link: 'https://www.anthropic.com/news/claude-3-family',
    icon: PenTool,
  },
  {
    id: 6,
    title: 'GitHub Copilot 工作区',
    description: '微软人工智能推出了一个全新的 Copilot 原生开发环境，用于集思广益、规划、构建和测试代码。',
    company: 'Microsoft AI',
    category: 'Developer Tools',
    pricing: '商业',
    version: 'Copilot Workspace',
    date: '2024-04-29T13:00:00Z',
    link: 'https://github.blog/2024-04-29-github-copilot-workspace-no-more-boilerplate/',
    icon: Code,
  },
  {
    id: 7,
    title: 'Google I/O AI 更新',
    description: '全面概述了 Google I/O 上发布的所有人工智能功能和产品，包括 Gemini 1.5 Pro 更新。',
    company: 'Google AI',
    category: 'Platform',
    pricing: '商业',
    version: 'Gemini 1.5 Pro',
    date: '2024-05-14T18:00:00Z',
    link: 'https://blog.google/technology/ai/google-io-2024-gemini-era/',
    icon: Database,
  },
  {
    id: 8,
    title: 'Sora 视频生成',
    description: 'OpenAI 发布了 Sora，这是一种文本到视频模型，能够根据文本指令创建逼真和富有想象力的场景。',
    company: 'OpenAI',
    category: 'Image Generation',
    pricing: '研究',
    version: 'Sora',
    date: '2024-02-15T15:00:00Z',
    link: 'https://openai.com/index/sora/',
    icon: ImageIcon,
  },
];
