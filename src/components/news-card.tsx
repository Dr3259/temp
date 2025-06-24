"use client";

import { useState, useEffect } from 'react';
import type { NewsUpdate } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

type NewsCardProps = {
  news: NewsUpdate;
};

const companyColors: Record<NewsUpdate['company'], string> = {
    'OpenAI': 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800',
    'Google AI': 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800',
    'Microsoft AI': 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-900/50 dark:text-sky-300 dark:border-sky-800',
    'Meta AI': 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-900/50 dark:text-indigo-300 dark:border-indigo-800',
    'Anthropic': 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/50 dark:text-amber-300 dark:border-amber-800',
    'Mistral AI': 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800',
    'Cohere': 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-900/50 dark:text-teal-300 dark:border-teal-800',
    'Hugging Face': 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-800',
    'Perplexity': 'bg-pink-100 text-pink-800 border-pink-200 dark:bg-pink-900/50 dark:text-pink-300 dark:border-pink-800',
    'Baidu': 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200 dark:bg-fuchsia-900/50 dark:text-fuchsia-300 dark:border-fuchsia-800',
    'Zhipu AI': 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-900/50 dark:text-rose-300 dark:border-rose-800',
    'Stability AI': 'bg-violet-100 text-violet-800 border-violet-200 dark:bg-violet-900/50 dark:text-violet-300 dark:border-violet-800',
    'Yandex': 'bg-lime-100 text-lime-800 border-lime-200 dark:bg-lime-900/50 dark:text-lime-300 dark:border-lime-800',
    'Databricks': 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/50 dark:text-emerald-300 dark:border-emerald-800',
    'NVIDIA': 'bg-stone-100 text-stone-800 border-stone-200 dark:bg-stone-900/50 dark:text-stone-300 dark:border-stone-800',
    'Alibaba Cloud': 'bg-zinc-100 text-zinc-800 border-zinc-200 dark:bg-zinc-900/50 dark:text-zinc-300 dark:border-zinc-800',
    'Tencent': 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-900/50 dark:text-slate-300 dark:border-slate-800',
    'Moonshot AI': 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/50 dark:text-gray-300 dark:border-gray-800',
};

const pricingColors: Record<NewsUpdate['pricing'], string> = {
    '商业': 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/50 dark:text-purple-300 dark:border-purple-800',
    '开源': 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/50 dark:text-orange-300 dark:border-orange-800',
    '研究': 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600',
    '免费增值': 'bg-cyan-100 text-cyan-800 border-cyan-200 dark:bg-cyan-900/50 dark:text-cyan-300 dark:border-cyan-800',
};


export function NewsCard({ news }: NewsCardProps) {
  const Icon = news.icon;
  const cardDate = new Date(news.date);
  const [formattedTitle, setFormattedTitle] = useState(news.date); // Fallback to ISO string

  useEffect(() => {
    // This runs only on the client, after hydration, to prevent mismatch
    setFormattedTitle(format(new Date(news.date), "PPPPp", { locale: zhCN }));
  }, [news.date]);

  return (
    <Card className="flex flex-col h-full bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out group">
      <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
        <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <CardTitle className="text-lg font-semibold leading-tight mb-2">{news.title}</CardTitle>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className={companyColors[news.company]}>{news.parentCompany ? `${news.company} (${news.parentCompany})` : news.company}</Badge>
            <Badge variant="secondary">{news.category}</Badge>
            <Badge variant="outline" className={pricingColors[news.pricing]}>{news.pricing}</Badge>
            {news.version && <Badge variant="outline">{news.version}</Badge>}
            {news.country && (
              <Badge variant="outline" className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {news.country}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription className="leading-relaxed">{news.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex justify-between items-center text-sm text-muted-foreground border-t pt-4">
        <time dateTime={news.date} title={formattedTitle}>
            {format(cardDate, 'yyyy年M月d日', { locale: zhCN })}
        </time>
        <Button asChild size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <a href={news.link} target="_blank" rel="noopener noreferrer">
            了解更多
            <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
