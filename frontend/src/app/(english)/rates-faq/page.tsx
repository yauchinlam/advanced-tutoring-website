import { RatesFaqPage } from '@/components/pages/rates-faq';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('rates-faq', 'en');

export default function Page() {
  return <RatesFaqPage locale="en" />;
}
