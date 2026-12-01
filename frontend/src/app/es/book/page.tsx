import { BookPage } from '@/components/pages/book';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('book', 'es');

export default function Page() {
  return <BookPage locale="es" />;
}
