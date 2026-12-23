import type { Metadata } from 'next';
import { Link } from '@mui/material';
import ContentPage from '@/components/ContentPage';
import { OrderedList, Paragraph, Quote } from '@/components/Prose';
import { listingMetadata } from '@/utils/metadata';

const TITLE = 'Acknowledging the PATh Facility';

export const metadata: Metadata = listingMetadata(
  TITLE,
  'The articles, DOIs and acknowledgement text to cite in publications that benefited from the PATh Facility.',
  '/facility/citations/'
);

const REFERENCES: { text: string; doi: string }[] = [
  {
    text: 'Pordes, R., Petravick, D., Kramer, B., Olson, D., Livny, M., Roy, A., Avery, P., Blackburn, K., Wenaus, T., Würthwein, F., Foster, I., Gardner, R., Wilde, M., Blatecky, A., McGee, J., & Quick, R. (2007). The open science grid. J. Phys. Conf. Ser., 78, 012057.',
    doi: 'https://doi.org/10.1088/1742-6596/78/1/012057',
  },
  {
    text: 'Sfiligoi, I., Bradley, D. C., Holzman, B., Mhashilkar, P., Padhi, S., & Wurthwein, F. (2009). The pilot way to grid resources using glideinWMS. 2009 WRI World Congress on Computer Science and Information Engineering, 2, 428–432.',
    doi: 'https://doi.org/10.1109/CSIE.2009.950',
  },
  { text: 'OSG. (2015). Open Science Data Federation. OSG.', doi: 'https://doi.org/10.21231/0KVZ-VE57' },
  { text: 'PATh Facility. (2022).', doi: 'https://doi.org/10.21231/k4r7-s230' },
];

export default function CitationsPage() {
  return (
    <ContentPage title={TITLE}>
      <Paragraph>
        Papers, presentations, and other publications that feature research that benefited from the PATh Facility
        resources, services and/or staff expertise should cite the following articles and DOIs:
      </Paragraph>
      <Quote>
        <OrderedList>
          {REFERENCES.map((reference) => (
            <li key={reference.doi}>
              {reference.text} <Link href={reference.doi}>{reference.doi}</Link>
            </li>
          ))}
        </OrderedList>
      </Quote>
      <Paragraph>and include in the text the following acknowledgement:</Paragraph>
      <Quote>
        <Paragraph>
          This research was done using services provided by the PATh Facility [1,2,3,4], which is supported by the
          National Science Foundation award #2030508.
        </Paragraph>
      </Quote>
      <Paragraph>
        For acknowledgments of the OSG Consortium, see{' '}
        <Link href='https://osg-htc.org/acknowledging'>https://osg-htc.org/acknowledging</Link>
      </Paragraph>
      <Paragraph>
        For your convenience, <Link href='/assets/path.bib'>a BibTex file containing the above four references</Link>{' '}
        has been provided.
      </Paragraph>
    </ContentPage>
  );
}
