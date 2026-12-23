/** PATh's YouTube channel. */
export const YOUTUBE_CHANNEL = 'https://www.youtube.com/channel/UCd1UBXmZIgB4p85t2tu-gLw';

/** A video's 480x360 still. Wide videos have black bars above and below, which a 16:9 crop removes. */
export const youtubeThumbnail = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
