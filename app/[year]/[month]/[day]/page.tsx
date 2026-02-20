'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, FileQuestion } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { motion } from 'motion/react';
import { useParams } from 'next/navigation';

export default function NotFoundPage() {
  const [mounted, setMounted] = React.useState(false);
  const params = useParams();
  const { year, month, day } = params;

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 animate-pulse" />;
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-zinc-900 rounded-[3rem] border border-zinc-200 dark:border-zinc-800 p-12 sm:p-20 shadow-sm"
        >
          <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <FileQuestion className="w-10 h-10 text-zinc-400" />
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
            Content Not Available
          </h1>
          
          <p className="text-zinc-500 dark:text-zinc-400 text-lg mb-12 max-w-md mx-auto">
            We haven&apos;t published the current affairs for <span className="font-bold text-zinc-900 dark:text-zinc-100">{year}/{month}/{day}</span> yet. Please check back later or explore other dates.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold hover:scale-105 transition-transform shadow-lg"
            >
              Back to Calendar
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
