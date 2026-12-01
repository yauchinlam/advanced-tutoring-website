import type { ReactNode } from 'react';
import { SiteDocument } from '@/components/site-document';

export { rootMetadata as metadata, viewport } from '@/lib/metadata';

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
