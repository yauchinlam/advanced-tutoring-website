import { bookingRatesResponse } from '@/lib/booking-rates-response';

export const dynamic = 'force-static';

export function GET() {
  return bookingRatesResponse('es');
}
