import { HomePage } from '@/components/pages/home';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('index', 'es');

export default function Page() {
  return <HomePage locale="es" />;
}
