'use client';

import * as React from 'react';
import Link from 'next/link';
import { Moon, Sun, Newspaper } from 'lucide-react';
import { useTheme } from 'next-themes';
import { motion } from 'motion/react';

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-zinc-900 dark:bg-zinc-100 rounded-lg group-hover:scale-110 transition-transform">
              <Newspaper className="w-5 h-5 text-white dark:text-zinc-900" />
            </div>
            <span className="font-bold text-xl tracking-tight">Daily Affairs</span>
          </Link>

          <div className="flex items-center gap-4">
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-zinc-400" />
                ) : (
                  <Moon className="w-5 h-5 text-zinc-600" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
