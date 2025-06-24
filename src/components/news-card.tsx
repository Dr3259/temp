"use client";

import type { NewsUpdate } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';

type NewsCardProps = {
  news: NewsUpdate;
};

const companyColors: Record<NewsUpdate['company'], string> = {
    'OpenAI': 'bg-green-100 text-green-800 border-green-200',
    'Google AI': 'bg-blue-100 text-blue-800 border-blue-200',
    'Microsoft AI': 'bg-sky-100 text-sky-800 border-sky-200',
    'Meta AI': 'bg-indigo-100 text-indigo-800 border-indigo-200',
    'Anthropic': 'bg-amber-100 text-amber-800 border-amber-200',
    'Mistral AI': 'bg-red-100 text-red-800 border-red-200',
    'Cohere': 'bg-teal-100 text-teal-800 border-teal-200',
    'Hugging Face': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'Perplexity': 'bg-pink-100 text-pink-800 border-pink-200',
};

const pricingColors: Record<NewsUpdate['pricing'], string> = {
    '商业': 'bg-purple-100 text-purple-800 border-purple-200',
    '开源': 'bg-orange-100 text-orange-800 border-orange-200',
    '研究': 'bg-gray-100 text-gray-800 border-gray-200',
    '免费增值': 'bg-cyan-100 text-cyan-800 border-cyan-200',
};


export function NewsCard({ news }: NewsCardProps) {
  const Icon = news.icon;
  const cardDate = new Date(news.date);

  return (
    <Card className="flex flex-col h-full bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out">
      <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
        <div className="bg-primary/10 p-3 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <CardTitle className="text-lg leading-tight mb-1">{news.title}</CardTitle>
          <div className="flex items-center gap-2 flex-wrap mt-2">
            <Badge variant="outline" className={companyColors[news.company]}>{news.company}</Badge>
            <Badge variant="secondary">{news.category}</Badge>
            <Badge variant="outline" className={pricingColors[news.pricing]}>{news.pricing}</Badge>
            {news.version && <Badge variant="outline">{news.version}</Badge>}
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription>{news.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex justify-between items-center text-sm text-muted-foreground pt-4">
        <time dateTime={news.date} title={format(cardDate, "MMMM d, yyyy 'at' h:mm a", { locale: zhCN })}>
            {formatDistanceToNow(cardDate, { addSuffix: true, locale: zhCN })}
        </time>
        <Button asChild size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <a href={news.link} target="_blank" rel="noopener noreferrer">
            了解更多
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
