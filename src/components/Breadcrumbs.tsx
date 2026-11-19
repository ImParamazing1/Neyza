import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export default function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      aria-label="Breadcrumb" 
      className={`flex flex-wrap items-center gap-2 text-[13px] font-medium ${className}`}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            {item.href && !isLast ? (
              <Link 
                to={item.href} 
                className="text-zinc-600 hover:text-zinc-950 dark:text-zinc-500 dark:hover:text-white transition-colors duration-300"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-zinc-950 dark:text-zinc-200" aria-current={isLast ? "page" : undefined}>
                {item.label}
              </span>
            )}
            
            {!isLast && (
              <ChevronRight className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-700 shrink-0" />
            )}
          </React.Fragment>
        );
      })}
    </motion.nav>
  );
}
