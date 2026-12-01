import { HomePage } from '@/components/pages/home';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('index', 'en');

export default function Page() {
  return <HomePage locale="en" />;
}
