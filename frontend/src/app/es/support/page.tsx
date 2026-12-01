import { SupportPage } from '@/components/pages/support';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('support', 'es');

export default function Page() {
  return <SupportPage locale="es" />;
}
