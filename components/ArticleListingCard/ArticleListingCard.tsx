import type { ElementType } from 'react';
import type { BackendArticle } from '@chtc/web-components/content';
import DateLabel from '@/components/DateLabel';
import ListingCard from '@/components/ListingCard';
import { articleHref } from '@/utils/articles';

type ArticleListingCardProps = {
  article: BackendArticle;
  hideDate?: boolean;
  headingComponent?: ElementType;
  imageSizes?: string;
  featured?: boolean;
};

/** A news article or user spotlight in a listing. */
export default function ArticleListingCard({ article, hideDate = false, ...props }: ArticleListingCardProps) {
  return (
    <ListingCard
      {...props}
      href={articleHref(article)}
      title={article.title}
      image={article.image?.path ? article.image : undefined}
      excerpt={article.excerpt}
      date={hideDate ? undefined : <DateLabel date={article.date} />}
    />
  );
}
