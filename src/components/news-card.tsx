"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import type { NewsUpdate } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

type NewsCardProps = {
  news: NewsUpdate;
};

const pricingColors: Record<NewsUpdate['pricing'], string> = {
    '商业': 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/50 dark:text-purple-300 dark:border-purple-800',
    '开源': 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/50 dark:text-orange-300 dark:border-orange-800',
    '研究': 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600',
    '免费增值': 'bg-cyan-100 text-cyan-800 border-cyan-200 dark:bg-cyan-900/50 dark:text-cyan-300 dark:border-cyan-800',
};


export function NewsCard({ news }: NewsCardProps) {
  const cardDate = new Date(news.date);
  const [formattedTitle, setFormattedTitle] = useState(news.date); // Fallback to ISO string

  useEffect(() => {
    // This runs only on the client, after hydration, to prevent mismatch
    setFormattedTitle(format(new Date(news.date), "PPPPp", { locale: zhCN }));
  }, [news.date]);

  return (
    <Card className="flex flex-col h-full bg-card hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out group border-transparent hover:border-primary/20">
      <CardHeader className="flex flex-row items-center gap-4">
        <Image
          src={news.logo}
          alt={`${news.company} logo`}
          width={40}
          height={40}
          className="rounded-md border"
          data-ai-hint={news.logo_hint}
        />
        <div className="flex-1">
          <CardTitle className="text-base font-semibold leading-tight">{news.title}</CardTitle>
          <p className="text-sm text-muted-foreground">
            {news.company}
            {news.parentCompany && ` (${news.parentCompany})`}
          </p>
        </div>
      </CardHeader>
      <CardContent className="flex-grow text-sm">
        <CardDescription className="leading-relaxed">{news.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex-col items-start gap-4 pt-4 border-t">
         <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary">{news.category}</Badge>
            <Badge variant="outline" className={pricingColors[news.pricing]}>{news.pricing}</Badge>
            {news.version && <Badge variant="outline">{news.version}</Badge>}
        </div>
        <div className="w-full flex justify-between items-center">
            <time dateTime={news.date} title={formattedTitle} className="text-xs text-muted-foreground">
                {format(cardDate, 'yyyy年M月d日', { locale: zhCN })}
            </time>
            <Button asChild size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground text-xs h-8">
              <a href={news.link} target="_blank" rel="noopener noreferrer">
                了解更多
                <ArrowUpRight className="ml-1.5 h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
