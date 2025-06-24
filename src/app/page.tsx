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
      update.category.toLowerCase().includes(lowercasedFilter)
    );
  }, [searchTerm]);

  const sortedUpdates = useMemo(() => {
    return filteredUpdates.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [filteredUpdates]);

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <header className="py-12 text-center bg-card border-b">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center gap-4 mb-2">
            <Newspaper className="w-10 h-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">AI Industry Daily Digest</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your daily source for news and updates from leading AI companies.
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12">
        <Card className="mb-8 bg-primary/5 border-primary/20 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl text-primary">
              <Bot className="w-8 h-8" />
              <span>Daily Summary</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Key highlights from the AI world, curated for you. Here's what's trending today:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-accent mt-1 shrink-0" />
                <span>Major advancements in large language models from OpenAI and Google AI.</span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-accent mt-1 shrink-0" />
                <span>New open-source models released by Meta AI, empowering developers worldwide.</span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-accent mt-1 shrink-0" />
                <span>Microsoft AI integrates next-gen AI capabilities into its developer toolchain.</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <div className="relative mb-8 md:mb-12">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search updates by keyword, company, or category..."
            className="w-full pl-10 py-6 text-base rounded-lg shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {sortedUpdates.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedUpdates.map((update) => (
              <NewsCard key={update.id} news={update} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl font-medium text-foreground">No updates found</p>
            <p className="text-muted-foreground">Try adjusting your search term.</p>
          </div>
        )}
      </main>
      
      <footer className="text-center py-6 text-sm text-muted-foreground border-t bg-card">
          <p>&copy; {new Date().getFullYear()} AI Industry Daily Digest. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
