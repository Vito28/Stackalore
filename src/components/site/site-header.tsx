'use client';

import Link from 'next/link';
import { SquareTerminal } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { getSubjectSlug } from '@/lib/docs-tree';
import { subjectHref, subjects } from '@/lib/subjects';
import { Logo } from './logo';
import { SearchIconButton, SearchTrigger } from './search-trigger';
import { ThemeToggle } from './theme-toggle';

export function SiteHeader() {
  const pathname = usePathname();
  const activeSlug = getSubjectSlug(pathname);

  return (
    <header className="sticky top-0 z-40 border-b bg-fd-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-fd-background/70">
      <div className="mx-auto flex h-14 w-full max-w-[90rem] items-center gap-3 px-4 sm:px-6">
        <Logo />

        <nav aria-label="Dokumentasi" className="ml-5 hidden items-center gap-0.5 md:flex">
          {subjects.map((subject) => {
            const active = subject.slug === activeSlug;
            return (
              <Link
                key={subject.slug}
                href={subjectHref(subject)}
                aria-current={active ? 'page' : undefined}
                aria-label={subject.name}
                className={cn(
                  'relative rounded-md px-3 py-1.5 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-fd-ring',
                  active
                    ? 'font-medium text-fd-foreground'
                    : 'text-fd-muted-foreground hover:text-fd-foreground',
                )}
              >
                {/* Five full names do not fit next to the search box below xl, so use short names there. */}
                <span className="xl:hidden">{subject.shortName}</span>
                <span className="hidden xl:inline">{subject.name}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-3 -bottom-[0.6875rem] h-0.5 rounded-full bg-fd-primary transition-opacity',
                    active ? 'opacity-100' : 'opacity-0',
                  )}
                />
              </Link>
            );
          })}
          <span aria-hidden="true" className="mx-2 h-4 w-px bg-fd-border" />
          <Link
            href="/playground"
            aria-current={pathname === '/playground' ? 'page' : undefined}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-fd-ring',
              pathname === '/playground'
                ? 'font-medium text-fd-foreground'
                : 'text-fd-muted-foreground hover:text-fd-foreground',
            )}
          >
            <SquareTerminal className="size-4" aria-hidden="true" />
            Playground
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <SearchTrigger className="hidden w-56 sm:inline-flex lg:w-64" />
          <SearchIconButton className="sm:hidden" />
          <Link
            href="/playground"
            aria-label="Playground"
            className="inline-flex size-9 items-center justify-center rounded-lg text-fd-muted-foreground transition-colors hover:bg-fd-muted hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none md:hidden"
          >
            <SquareTerminal className="size-5" aria-hidden="true" />
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
