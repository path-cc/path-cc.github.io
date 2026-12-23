import { Link } from '@mui/material';

/** A person's name, linked to their website when they have one. */
export default function PersonName({ name, website }: { name: string; website?: string }) {
  return website ? (
    <Link href={website} color='inherit'>
      {name}
    </Link>
  ) : (
    name
  );
}
