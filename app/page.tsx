import { Navbar } from '@/components/navbar';
import { Calendar } from '@/components/calendar';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <main className="min-h-screen pb-20">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-7xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100 mb-6">
            Daily Current <br className="hidden sm:block" />
            <span className="text-zinc-400 dark:text-zinc-600">Affairs Hub</span>
          </h1>
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Your daily dose of national and international news, structured for students and competitive exam aspirants.
          </p>
        </div>

        <Calendar />
      </div>

      <footer className="mt-20 border-t border-zinc-200 dark:border-zinc-800 pt-12 text-center text-zinc-500 dark:text-zinc-500 text-sm">
        <p>© 2026 Daily Current Affairs. Built for students.</p>
      </footer>
    </main>
  );
}
