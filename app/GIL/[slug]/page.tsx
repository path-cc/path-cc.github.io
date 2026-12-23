import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ContentPage from '@/components/ContentPage';
import DocumentContent from '@/components/DocumentContent';
import { listingMetadata, metaDescription } from '@/utils/metadata';
import { getGilDocument, getGilDocuments } from '../_lib/documents';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getGilDocuments().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const document = getGilDocument(slug);
  if (!document) return {};
  const description = metaDescription(document.excerpt) ?? `${document.title}: a PATh GIL report.`;
  return listingMetadata(document.title, description, `/GIL/${slug}/`);
}

export default async function GilDocumentPage({ params }: Props) {
  const { slug } = await params;
  const document = getGilDocument(slug);
  if (!document) notFound();

  return (
    <ContentPage title={document.title}>
      <DocumentContent source={document.body} format={document.format} />
    </ContentPage>
  );
}
