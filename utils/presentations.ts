import {
  filterPresentations,
  getPresentations,
  type BackendPresentation,
} from '@chtc/web-components/content';
import { recordRemoteImages } from '@/utils/remoteImages';
import { withRetry } from '@/utils/retry';
import { youtubeThumbnail } from '@/utils/youtube';

const ORGANIZATION = 'CHTC';
const REPOSITORY = 'Presentations';
const BRANCH = 'main';

/**
 * The presentations this site publishes, as the library orders them.
 *
 * What is left here is the `path` filter and declaring the card art to the
 * export image optimizer (see remoteImages.ts).
 */
export async function getSitePresentations(): Promise<BackendPresentation[]> {
  const onPath = filterPresentations(
    await withRetry('Fetching presentations', () =>
      getPresentations(ORGANIZATION, REPOSITORY, BRANCH)
    ),
    'path'
  );

  recordRemoteImages(
    onPath.map(
      ({ thumbnail, youtubeId }) => thumbnail?.src ?? (youtubeId ? youtubeThumbnail(youtubeId) : undefined)
    )
  );

  return onPath;
}

/** One presentation by the slug its page was generated for. */
export async function getSitePresentation(
  slug: string[]
): Promise<BackendPresentation | undefined> {
  const presentations = await getSitePresentations();
  const key = slug.join('/');
  return presentations.find((presentation) => presentation.slug.join('/') === key);
}
