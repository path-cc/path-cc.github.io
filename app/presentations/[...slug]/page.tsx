import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ExportedImage from 'next-image-export-optimizer';
import { Box, Link } from '@mui/material';
import {
  formatLongDate,
  isoDate,
  openGraphDefaults,
  pageTitle,
  shareImages,
  twitterDefaults,
} from '@chtc/web-components/content';
import MarkdownContainer from '@/components/MarkdownContainer';
import PostLayout from '@/components/PostLayout';
import { KeywordChips } from '@/components/PresentationCard';
import { Heading, UnorderedList } from '@/components/Prose';
import { getSitePresentation, getSitePresentations } from '@/utils/presentations';
import { BODY_IMAGE_SIZES, CONTENT_IMAGE_STYLE, FALLBACK_IMAGE_SIZE } from '@/utils/images';
import { metaDescription } from '@/utils/metadata';
import { youtubeThumbnail } from '@/utils/youtube';
import { PATH_SITE } from '@/site.config';

type Params = { params: Promise<{ slug: string[] }> };

export async function generateStaticParams() {
  const presentations = await getSitePresentations();
  return presentations.map((presentation) => ({ slug: presentation.slug }));
}

/**
 * The library has no `presentationMetadata` builder yet, so this assembles
 * the same complete shape `articleMetadata` emits (see `listingMetadata` for
 * why the `openGraph` block must be complete).
 */
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const presentation = await getSitePresentation(slug);
  if (!presentation) return { title: 'Presentation Not Found' };

  const path = `/presentations/${slug.join('/')}`;
  const title = pageTitle(presentation.title, PATH_SITE);
  // Frontmatter rarely carries a description, so fall back to the facts the
  // listing itself shows: who gave the talk, and where.
  const attribution = [
    presentation.presenter && `Presented by ${presentation.presenter}`,
    presentation.event,
  ]
    .filter(Boolean)
    .join(' at ');
  const description =
    metaDescription(presentation.description) ?? (attribution || undefined);
  // The recording's YouTube still is what the listing card shows, so it is
  // the natural link-preview image when the talk names no thumbnail.
  const images = shareImages(
    presentation.thumbnail?.src ??
      (presentation.youtubeId
        ? youtubeThumbnail(presentation.youtubeId)
        : undefined),
    presentation.thumbnail?.alt ?? presentation.title,
    PATH_SITE
  );

  return {
    title,
    description,
    authors: presentation.presenter
      ? [{ name: presentation.presenter }]
      : undefined,
    keywords: presentation.keywords,
    alternates: { canonical: path },
    openGraph: {
      ...openGraphDefaults(PATH_SITE),
      type: 'article',
      title,
      description,
      url: path,
      publishedTime: isoDate(presentation.date),
      authors: presentation.presenter ? [presentation.presenter] : undefined,
      images,
    },
    twitter: { ...twitterDefaults, title, description, images },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const presentation = await getSitePresentation(slug);

  if (!presentation) notFound();

  const { title, presenter, event, date, description, thumbnail, youtubeId, keywords = [], links = [] } = presentation;

  return (
    <PostLayout title={title} byline={event ? `${presenter} at ${event}` : presenter} date={formatLongDate(date)}>
      {youtubeId ? (
        <Box
          component='iframe'
          title={`Recording of ${title}`}
          src={`https://www.youtube.com/embed/${youtubeId}`}
          allowFullScreen
          sx={{ display: 'block', width: '100%', maxWidth: 640, aspectRatio: '16 / 9', border: 0, mx: 'auto', mb: 2 }}
        />
      ) : (
        thumbnail && (
          <ExportedImage
            src={thumbnail.src}
            alt={thumbnail.alt ?? ''}
            {...FALLBACK_IMAGE_SIZE}
            sizes={BODY_IMAGE_SIZES}
            style={{ ...CONTENT_IMAGE_STYLE, display: 'block', width: '100%', maxWidth: 640, margin: '0 auto 1rem' }}
          />
        )
      )}
      {description && <MarkdownContainer content={description} />}
      <KeywordChips keywords={keywords} />
      {links.length > 0 && (
        <>
          <Heading level={2}>Associated Links</Heading>
          <UnorderedList>
            {links.map((link) => (
              <li key={link.name}>
                <Link href={link.value} target='_blank' rel='noopener'>
                  {link.name}
                </Link>
              </li>
            ))}
          </UnorderedList>
        </>
      )}
    </PostLayout>
  );
}
