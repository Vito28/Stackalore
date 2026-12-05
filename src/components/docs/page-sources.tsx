import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { getReference, licenses, type ReferenceKey } from '@/lib/references';

export interface PageSourceEntry {
  ref: ReferenceKey;
  judul?: string;
  url?: string;
  jenis: 'rujukan' | 'diadaptasi';
  perubahan?: string;
}

/**
 * Attribution box, shown only on pages that adapt text from another source
 * (`jenis: diadaptasi`), as CC BY / BY-SA require. Sources used only as
 * references are listed on /lisensi instead, which collects every page's
 * `sumber` frontmatter, so ordinary pages stay free of license boilerplate.
 */
export function PageSources({ entries }: { entries?: PageSourceEntry[] }) {
  const adapted = entries?.filter((entry) => entry.jenis === 'diadaptasi') ?? [];
  if (adapted.length === 0) return null;

  return (
    <section aria-labelledby="atribusi" className="mt-16 rounded-xl border bg-fd-card p-4 text-xs leading-5">
      <h2 id="atribusi" className="text-sm font-semibold text-fd-foreground">
        Atribusi
      </h2>
      <ul className="mt-2 space-y-2 text-fd-muted-foreground">
        {adapted.map((entry, index) => {
          const reference = getReference(entry.ref);

          return (
            <li key={`${entry.ref}-${index}`}>
              Sebagian halaman ini diadaptasi dari{' '}
              <a
                href={entry.url ?? reference.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-baseline gap-0.5 font-medium text-fd-foreground hover:underline"
              >
                {entry.judul ? `${reference.title}: ${entry.judul}` : reference.title}
                <ExternalLink className="size-3 shrink-0 translate-y-px opacity-50" aria-hidden="true" />
              </a>{' '}
              oleh {reference.author} (
              <a
                href={licenses[reference.license].url}
                target="_blank"
                rel="noopener noreferrer license"
                className="underline underline-offset-2 hover:text-fd-foreground"
              >
                {reference.license}
              </a>
              ). Perubahan: {entry.perubahan}
            </li>
          );
        })}
      </ul>
      <Link href="/lisensi" className="mt-2 inline-block underline underline-offset-2 hover:text-fd-foreground">
        Lisensi dan semua sumber Stacklore
      </Link>
    </section>
  );
}
