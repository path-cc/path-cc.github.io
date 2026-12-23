import type { Metadata } from 'next';
import TocLayout, { type TocItem } from '@/components/TocLayout';
import { MDX_BODY } from '@/components/MdxBody';
import { listingMetadata } from '@/utils/metadata';
import { recordRemoteImages } from '@/utils/remoteImages';
import Content from './content.mdx';

const TITLE = 'Generate SSH Keys and Activate Your PATh Facility Login';

export const metadata: Metadata = listingMetadata(
  TITLE,
  'How to generate an SSH key pair, add the public key to your PATh Facility profile, and log in to the PATh Access Point.',
  '/facility/generate-ssh-key/'
);

const TOC: TocItem[] = [
  {
    name: 'Generate SSH Keys',
    href: '#step-1-generate-ssh-keys',
    children: [
      { name: 'Linux/Mac/Windows 10', href: '#unix-based-operating-system-linuxmac-or-latest-windows-10-versions' },
      { name: 'Windows using Putty', href: '#windows-using-putty-to-log-in' },
    ],
  },
  { name: 'Add SSH Key to Login Node', href: '#step-2-add-the-public-ssh-key-to-login-node' },
  {
    name: 'Logging In',
    href: '#logging-in',
    children: [
      { name: 'Linux/Mac/Windows 10', href: '#for-mac-linux-or-newer-versions-of-windows' },
      { name: 'Windows using Putty', href: '#for-older-versions-of-windows' },
    ],
  },
];

export default function GenerateSshKeyPage() {
  recordRemoteImages([
    'https://raw.githubusercontent.com/OSGConnect/connectbook/master/images/puttygen_ssh_key.png',
    'https://raw.githubusercontent.com/OSGConnect/connectbook/master/images/putty-screenshots.png',
  ]);

  return (
    <TocLayout title={TITLE} toc={TOC}>
      <Content components={MDX_BODY} />
    </TocLayout>
  );
}
