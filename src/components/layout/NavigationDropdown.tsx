import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { DropdownLinkItem } from '@/data/navigation';

export interface NavigationDropdownProps {
  isOpen: boolean;
  links: DropdownLinkItem[];
  className?: string;
}

export const NavigationDropdown: React.FC<NavigationDropdownProps> = ({
  isOpen,
  links,
  className,
}) => {
  // If links > 4 (like Spare Parts with 9 items), use a sleek 2-column grid so all items fit without any vertical scrolling
  const isMultiColumn = links.length > 4;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.98 }}
          transition={{ duration: 0.18, ease: [0.2, 0.0, 0.2, 1] }}
          className={cn(
            'absolute top-full z-50 rounded-2xl bg-white p-2.5 shadow-[0_16px_48px_rgba(0,0,0,0.14)] border border-neutral-100/90 overflow-hidden',
            isMultiColumn
              ? 'w-[640px] max-w-[calc(100vw-32px)]'
              : 'min-w-[320px] max-w-[380px]',
            className
          )}
        >
          <ul
            className={cn(
              isMultiColumn
                ? 'grid grid-cols-2 gap-1'
                : 'flex flex-col space-y-1'
            )}
          >
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group flex items-start justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-[#F8F6F2] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-body text-[14px] font-semibold text-carbon group-hover:text-brand transition-colors">
                        {link.title}
                      </span>
                      {link.badge && (
                        <span className="text-[10px] font-bold text-brand bg-brand/10 px-1.5 py-0.5 rounded">
                          {link.badge}
                        </span>
                      )}
                    </div>
                    {link.description && (
                      <p className="font-body text-[12px] text-neutral-500 group-hover:text-neutral-700 transition-colors mt-0.5 leading-snug line-clamp-1">
                        {link.description}
                      </p>
                    )}
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-neutral-300 group-hover:text-brand group-hover:translate-x-0.5 transition-all mt-1 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NavigationDropdown;
