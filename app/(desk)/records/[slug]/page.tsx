import { notFound } from 'next/navigation';
import { recordsEditions, recordsSlugAt } from '@/lib/records-publication';

export const metadata = { title: 'Records · FRNGE', robots: { index: false, follow: false } };

export function generateStaticParams() {
  const params = recordsEditions.map(edition => ({ slug: edition.slug }));
  if (recordsEditions.some(edition => edition.slug === 'records-2026') && !recordsEditions.some(edition => edition.slug === '2026')) params.push({ slug: '2026' });
  return params;
}

export default async function EditionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!recordsSlugAt('/records/' + slug) || slug === 'archive') notFound();
  return null;
}
