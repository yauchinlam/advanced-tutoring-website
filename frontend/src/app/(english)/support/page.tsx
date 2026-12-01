import { SupportPage } from '@/components/pages/support';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('support', 'en');

export default function Page() {
  return <SupportPage locale="en" />;
}
