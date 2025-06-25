import { newsUpdates, type NewsUpdate } from '@/lib/data';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { cn } from '@/lib/utils';

const getGroupedAndSortedData = () => {
    const groupedByCategory = newsUpdates.reduce((acc, update) => {
        const category = update.category;
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(update);
        return acc;
    }, {} as Record<string, NewsUpdate[]>);

    for (const category in groupedByCategory) {
        groupedByCategory[category].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }
    
    const sortedCategories = Object.keys(groupedByCategory).sort((a,b) => a.localeCompare(b));

    return sortedCategories.map(category => ({
        category,
        updates: groupedByCategory[category]
    }));
};

const itemTypeStyles: Record<NewsUpdate['itemType'], { badge: string; bg: string }> = {
    'Product': {
        badge: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800',
        bg: 'bg-card'
    },
    'Service': {
        badge: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800',
        bg: 'bg-green-50/[0.5] dark:bg-green-500/5'
    },
    'Research': {
        badge: 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-900/50 dark:text-indigo-300 dark:border-indigo-800',
        bg: 'bg-indigo-50/[0.5] dark:bg-indigo-500/5'
    }
};

function ModelListItem({ news }: { news: NewsUpdate }) {
    const cardDate = new Date(news.date);
    const itemStyle = itemTypeStyles[news.itemType];

    const pricingColors: Record<NewsUpdate['pricing'], string> = {
        '商业': 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/50 dark:text-purple-300 dark:border-purple-800',
        '开源': 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/50 dark:text-orange-300 dark:border-orange-800',
        '研究': 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600',
        '免费增值': 'bg-cyan-100 text-cyan-800 border-cyan-200 dark:bg-cyan-900/50 dark:text-cyan-300 dark:border-cyan-800',
    };

    return (
        <div className={cn("p-4 border rounded-lg flex flex-col sm:flex-row gap-4 justify-between items-start hover:shadow-md transition-shadow", itemStyle.bg)}>
            <div className="flex gap-4 items-center flex-1">
                <Image
                  src={news.logo}
                  alt={`${news.company} logo`}
                  width={40}
                  height={40}
                  className="rounded-md border flex-shrink-0"
                  data-ai-hint={news.logo_hint}
                />
                <div className="flex-1">
                    <h4 className="font-semibold text-base">{news.title}</h4>
                    <p className="text-sm text-muted-foreground">
                        {news.company}
                        {news.parentCompany && ` (${news.parentCompany})`}
                    </p>
                    <div className="flex items-center gap-2 flex-wrap mt-2">
                        <Badge variant="outline" className={itemStyle.badge}>{news.itemType}</Badge>
                        <Badge variant="secondary">{news.country}</Badge>
                        <Badge variant="outline" className={pricingColors[news.pricing]}>{news.pricing}</Badge>
                        {news.version && <Badge variant="outline">{news.version}</Badge>}
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-end gap-2 text-sm text-muted-foreground w-full sm:w-auto self-stretch justify-between">
                 <time dateTime={news.date}>
                    {format(cardDate, 'yyyy年M月d日', { locale: zhCN })}
                </time>
                 <Button asChild size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-auto">
                    <a href={news.link} target="_blank" rel="noopener noreferrer">
                        了解更多
                        <ArrowUpRight className="ml-2 h-4 w-4" />
                    </a>
                </Button>
            </div>
        </div>
    );
}

export default function ComparePage() {
    const groupedData = getGroupedAndSortedData();

    return (
        <div className="min-h-screen bg-background text-foreground font-body">
             <header className="py-8 text-center bg-card border-b sticky top-0 z-10">
                <div className="container mx-auto px-4 relative flex justify-center items-center">
                    <Link href="/" className="absolute left-4 top-1/2 -translate-y-1/2">
                        <Button variant="outline" size="icon" className="h-10 w-10">
                            <ArrowLeft className="h-5 w-5" />
                            <span className="sr-only">返回首页</span>
                        </Button>
                    </Link>
                    <div className="text-center">
                      <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">AI 模型维度对比</h1>
                      <p className="text-md text-muted-foreground max-w-2xl mx-auto mt-2">
                          按不同维度浏览最新的 AI 模型和产品。
                      </p>
                    </div>
                </div>
            </header>
            <main className="container mx-auto px-4 py-8 md:py-12">
                <Accordion type="multiple" defaultValue={groupedData.map(g => g.category)} className="w-full space-y-4">
                    {groupedData.map(({ category, updates }) => (
                         <Card key={category}>
                            <CardHeader className="p-4 md:p-6">
                                <AccordionItem value={category} className="border-b-0">
                                    <AccordionTrigger className="text-2xl font-semibold p-0 hover:no-underline">
                                        {category} ({updates.length})
                                    </AccordionTrigger>
                                    <AccordionContent className="pt-6">
                                        <div className="space-y-4">
                                            {updates.map(update => (
                                                <ModelListItem key={update.id} news={update} />
                                            ))}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            </CardHeader>
                        </Card>
                    ))}
                </Accordion>
            </main>
             <footer className="text-center py-6 text-sm text-muted-foreground border-t bg-card">
                <p>&copy; {new Date().getFullYear()} 全球AI模型排行榜. 版权所有.</p>
            </footer>
        </div>
    );
}
