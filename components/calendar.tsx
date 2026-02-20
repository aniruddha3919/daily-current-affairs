'use client';

import * as React from 'react';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  addMonths, 
  subMonths 
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export function Calendar() {
  const [mounted, setMounted] = React.useState(false);
  const [currentDate, setCurrentDate] = React.useState(new Date(2026, 1, 20));
  const today = new Date();

  React.useEffect(() => {
    setMounted(true);
    setCurrentDate(new Date());
  }, []);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  if (!mounted) {
    return <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm min-h-[400px] animate-pulse" />;
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            {format(currentDate, 'MMMM yyyy')}
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Select a date to read current affairs</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={prevMonth}
            className="p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextMonth}
            className="p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 sm:gap-4 mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center text-xs font-semibold uppercase tracking-wider text-zinc-400 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2 sm:gap-4">
        {calendarDays.map((day, idx) => {
          const isToday = isSameDay(day, today);
          const isCurrentMonth = isSameMonth(day, monthStart);
          const datePath = `/${format(day, 'yyyy/MM/dd')}`;

          return (
            <motion.div
              key={day.toString()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.01 }}
            >
              <Link
                href={datePath}
                className={cn(
                  "relative aspect-square flex flex-col items-center justify-center rounded-2xl text-sm font-medium transition-all duration-200 group",
                  !isCurrentMonth && "opacity-20 pointer-events-none",
                  isCurrentMonth && "hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:scale-105",
                  isToday && "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-lg shadow-zinc-200 dark:shadow-none"
                )}
              >
                <span className={cn(
                  "relative z-10",
                  isToday ? "font-bold" : "text-zinc-700 dark:text-zinc-300"
                )}>
                  {format(day, 'd')}
                </span>
                {isToday && (
                  <span className="absolute bottom-2 w-1 h-1 rounded-full bg-white dark:bg-zinc-900" />
                )}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
