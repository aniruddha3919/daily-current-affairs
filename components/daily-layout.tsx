'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { format, addDays, subDays, parse } from 'date-fns';
import { Navbar } from '@/components/navbar';
import { motion } from 'motion/react';

interface DailyLayoutProps {
  children: React.ReactNode;
  date: string; // yyyy-MM-dd
}

export function DailyLayout({ children, date }: DailyLayoutProps) {
  const [mounted, setMounted] = React.useState(false);
  const parsedDate = parse(date, 'yyyy-MM-dd', new Date());
  
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const prevDay = subDays(parsedDate, 1);
  const nextDay = addDays(parsedDate, 1);

  const prevPath = `/${format(prevDay, 'yyyy/MM/dd')}`;
  const nextPath = `/${format(nextDay, 'yyyy/MM/dd')}`;

  if (!mounted) {
    return <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 animate-pulse" />;
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors group"
          >
            <div className="p-2 rounded-full group-hover:bg-zinc-200 dark:group-hover:bg-zinc-800 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <span className="font-medium">Back to Calendar</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link 
              href={prevPath}
              className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-white dark:hover:bg-zinc-900 transition-all"
              title="Previous Day"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            
            <div className="px-4 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center gap-2 shadow-sm">
              <CalendarIcon className="w-4 h-4 text-zinc-400" />
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                {format(parsedDate, 'MMMM d, yyyy')}
              </span>
            </div>

            <Link 
              href={nextPath}
              className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-white dark:hover:bg-zinc-900 transition-all"
              title="Next Day"
            >
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 p-8 sm:p-12 shadow-sm"
        >
          <header className="mb-12 border-b border-zinc-100 dark:border-zinc-800 pb-8">
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              Current Affairs
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg">
              Daily news digest for {format(parsedDate, 'EEEE, MMMM do')}
            </p>
          </header>

          <div className="space-y-12">
            {children}
          </div>
        </motion.article>

        <div className="mt-12 flex justify-center">
           <Link 
            href="/"
            className="px-8 py-4 rounded-2xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold hover:scale-105 transition-transform shadow-xl"
          >
            Explore More Dates
          </Link>
        </div>
      </main>
    </div>
  );
}

export function ContentSection({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500 mb-6 flex items-center gap-4">
        {title}
        <div className="h-px flex-1 bg-zinc-100 dark:bg-zinc-800" />
      </h2>
      <div className="prose prose-zinc dark:prose-invert max-w-none">
        {children}
      </div>
    </section>
  );
}
