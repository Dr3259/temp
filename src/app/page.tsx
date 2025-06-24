"use client";

import { useState, useMemo } from 'react';
import { Bot, Search, Newspaper, Zap } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { NewsCard } from '@/components/news-card';
import { newsUpdates, type NewsUpdate } from '@/lib/data';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUpdates = useMemo(() => {
    if (!searchTerm) return newsUpdates;

    const lowercasedFilter = searchTerm.toLowerCase();
    return newsUpdates.filter(update =>
      update.title.toLowerCase().includes(lowercasedFilter) ||
      update.description.toLowerCase().includes(lowercasedFilter) ||
      update.company.toLowerCase().includes(lowercasedFilter) ||
      update.category.toLowerCase().includes(lowercasedFilter) ||
      update.pricing.toLowerCase().includes(lowercasedFilter) ||
      (update.version && update.version.toLowerCase().includes(lowercasedFilter))
    );
  }, [searchTerm]);

  const sortedUpdates = useMemo(() => {
    return filteredUpdates.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [filteredUpdates]);

  const groupedUpdates = useMemo(() => {
    return sortedUpdates.reduce((acc, update) => {
      const key = update.pricing;
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(update);
      return acc;
    }, {} as Record<NewsUpdate['pricing'], NewsUpdate[]>);
  }, [sortedUpdates]);

  const pricingOrder: NewsUpdate['pricing'][] = ['商业', '开源', '研究'];
  const sortedGroups = pricingOrder.filter(p => groupedUpdates[p] && groupedUpdates[p].length > 0);


  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <header className="py-12 text-center bg-card border-b">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center gap-4 mb-2">
            <Newspaper className="w-10 h-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">AI产业每日文摘</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            来自领先 AI 公司的每日新闻和更新来源。
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12">
        <Card className="mb-8 bg-primary/5 border-primary/20 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl text-primary">
              <Bot className="w-8 h-8" />
              <span>每日摘要</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              为您精选的人工智能世界主要亮点。这是今天的趋势：
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-accent mt-1 shrink-0" />
                <span>OpenAI 和 Google AI 在大型语言模型方面的重大进步。</span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-accent mt-1 shrink-0" />
                <span>Meta AI 发布了新的开源模型，为全球开发者赋能。</span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-accent mt-1 shrink-0" />
                <span>微软人工智能将其下一代人工智能功能集成到其开发者工具链中。</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <div className="relative mb-8 md:mb-12">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="按关键字、公司、类别或定价搜索更新..."
            className="w-full pl-10 py-6 text-base rounded-lg shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {sortedUpdates.length > 0 ? (
          <div className="space-y-12">
            {sortedGroups.map(pricing => (
              <section key={pricing}>
                <h2 className="text-3xl font-bold mb-6 border-b pb-3 text-foreground">{pricing}</h2>
                <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {groupedUpdates[pricing].map((update) => (
                    <NewsCard key={update.id} news={update} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl font-medium text-foreground">未找到更新</p>
            <p className="text-muted-foreground">请尝试调整您的搜索词。</p>
          </div>
        )}
      </main>
      
      <footer className="text-center py-6 text-sm text-muted-foreground border-t bg-card">
          <p>&copy; {new Date().getFullYear()} AI产业每日文摘. 版权所有.</p>
      </footer>
    </div>
  );
}
