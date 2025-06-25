"use client";

import { useState, useMemo } from 'react';
import { Search, Trophy } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { NewsCard } from '@/components/news-card';
import { newsUpdates, type NewsUpdate } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');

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

  const groupedAndSortedUpdates = useMemo(() => {
    const groupedByCountry = filteredUpdates.reduce((acc, update) => {
      const country = update.country;
      if (!acc[country]) {
        acc[country] = [];
      }
      acc[country].push(update);
      return acc;
    }, {} as Record<string, NewsUpdate[]>);

    const sortedCountries = Object.keys(groupedByCountry).sort((a, b) => a.localeCompare(b, 'zh-CN'));

    return sortedCountries.map(country => {
      const countryUpdates = groupedByCountry[country];
      
      const groupedByCompany = countryUpdates.reduce((acc, update) => {
        const company = update.company;
        if (!acc[company]) {
          acc[company] = [];
        }
        acc[company].push(update);
        return acc;
      }, {} as Record<string, NewsUpdate[]>);

      const sortedCompanies = Object.keys(groupedByCompany).sort((a, b) => a.localeCompare(b));

      const companies = sortedCompanies.map(company => {
        const updates = groupedByCompany[company];
        updates.sort((a, b) => {
          switch (sortBy) {
            case 'category':
              return a.category.localeCompare(b.category);
            case 'date':
            default:
              return new Date(b.date).getTime() - new Date(a.date).getTime();
          }
        });
        return { company, updates };
      });

      return { country, companies };
    });
  }, [filteredUpdates, sortBy]);

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <header className="py-12 text-center bg-card border-b">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center gap-4 mb-2">
            <Trophy className="w-10 h-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">全球AI模型排行榜</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            从各个维度探索和比较顶级的AI模型。
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8 md:mb-12">
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="按关键字、公司、类别搜索..."
              className="w-full pl-10 py-6 text-base rounded-lg shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex w-full md:w-auto items-center gap-4">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-[200px] py-6 text-base rounded-lg shadow-sm">
                <SelectValue placeholder="排序方式" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">按发布日期排序</SelectItem>
                <SelectItem value="category">按类别排序</SelectItem>
              </SelectContent>
            </Select>
            <Link href="/compare" passHref>
              <Button variant="outline" className="py-6 text-base rounded-lg shadow-sm whitespace-nowrap">
                按维度对比
              </Button>
            </Link>
          </div>
        </div>
        
        {groupedAndSortedUpdates.length > 0 ? (
          <div className="space-y-16">
            {groupedAndSortedUpdates.map(({ country, companies }) => (
              <div key={country}>
                <h2 className="text-4xl font-bold mb-8 pb-3 border-b-2 border-primary">
                  {country}
                </h2>
                <div className="space-y-12">
                  {companies.map(({ company, updates }) => (
                    <section key={company}>
                      <h3 className="text-2xl font-semibold mb-6 pb-2 border-b border-border">
                        {company}
                      </h3>
                      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {updates.map((update) => (
                          <NewsCard key={update.id} news={update} />
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl font-medium text-foreground">未找到任何模型</p>
            <p className="text-muted-foreground">请尝试调整您的搜索词。</p>
          </div>
        )}
      </main>
      
      <footer className="text-center py-6 text-sm text-muted-foreground border-t bg-card">
          <p>&copy; {new Date().getFullYear()} 全球AI模型排行榜. 版权所有.</p>
      </footer>
    </div>
  );
}
