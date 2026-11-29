'use client';

import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  subtitle: string;
  icon: LucideIcon;
  accent: 'teal' | 'blue' | 'amber' | 'rose';
  onClick?: () => void;
}

const accentMap = {
  teal: {
    bg: 'bg-teal-50 dark:bg-teal-950/50',
    iconColor: 'text-teal-600 dark:text-teal-400',
    border: 'border-teal-100 dark:border-teal-900',
    badge: 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300'
  },
  blue: {
    bg: 'bg-sky-50 dark:bg-sky-950/50',
    iconColor: 'text-sky-600 dark:text-sky-400',
    border: 'border-sky-100 dark:border-sky-900',
    badge: 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
  },
  amber: {
    bg: 'bg-amber-50 dark:bg-amber-950/50',
    iconColor: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-100 dark:border-amber-900',
    badge: 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300'
  },
  rose: {
    bg: 'bg-rose-50 dark:bg-rose-950/50',
    iconColor: 'text-rose-600 dark:text-rose-400',
    border: 'border-rose-100 dark:border-rose-900',
    badge: 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300'
  }
};

export function StatCard({
  label,
  value,
  change,
  isPositive = true,
  subtitle,
  icon: Icon,
  accent = 'teal',
  onClick
}: StatCardProps) {
  const styles = accentMap[accent];

  return (
    <div
      onClick={onClick}
      className={`rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs transition-all hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 ${
        onClick ? 'cursor-pointer hover:scale-[1.01]' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {label}
        </span>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${styles.bg} ${styles.iconColor}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          {value}
        </span>
        {change && (
          <span
            className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
              isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {isPositive ? (
              <TrendingUp className="h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" />
            )}
            {change}
          </span>
        )}
      </div>

      <div className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        {subtitle}
      </div>
    </div>
  );
}
