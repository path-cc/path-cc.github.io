import { Link, type LinkProps } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { stretchedLink } from '@/components/LinkCard';

type ArrowLinkProps = Omit<LinkProps, 'underline' | 'sx'> & {
  /** Extend the click target over the `LinkCard` the link is in. */
  stretched?: boolean;
};

/**
 * The "Read more" link at the foot of a card. Its arrow has the class
 * `arrow-link-icon`, which `LinkCard` moves when hovered. Without an `href`
 * it is plain text that looks the same.
 */
export default function ArrowLink({ children, stretched = false, ...props }: ArrowLinkProps) {
  return (
    <Link
      {...(!props.href && { component: 'span' })}
      {...props}
      underline='none'
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.5,
        fontWeight: 600,
        fontSize: '0.95rem',
        ...(stretched && { mt: 'auto', alignSelf: 'flex-start', ...stretchedLink }),
      }}
    >
      {children}
      <ArrowForwardIcon className='arrow-link-icon' aria-hidden='true' fontSize='inherit' />
    </Link>
  );
}
