'use client';

import { lazy, Suspense, useState } from 'react';
import { onlineBooking, tutoringLocations } from '@/lib/booking-config';
import type { BookingCopy } from '@/lib/i18n';
import type { Locale } from '@/lib/routes';
import { BookingDetails } from './booking-details';

const TutoringMap = lazy(() => import('./tutoring-map'));

export function TutoringBooking({
  locale,
  copy,
}: {
  locale: Locale;
  copy: BookingCopy;
}) {
  const [mode, setMode] = useState('online');
  const [locationId, setLocationId] = useState<string>(tutoringLocations[0].id);
  const selected = tutoringLocations.find(
    (location) => location.id === locationId,
  )!;
  return (
    <div className="tutoring-booking">
      <fieldset className="booking-modes">
        <legend>{copy.sessionFormat}</legend>
        {['online', 'in-person'].map((value) => (
          <label key={value}>
            <input
              type="radio"
              name="session-format"
              value={value}
              checked={mode === value}
              onChange={() => setMode(value)}
            />{' '}
            {value === 'online' ? copy.online : copy.inPerson}
          </label>
        ))}
      </fieldset>
      {mode === 'in-person' && (
        <>
          <p>{copy.inPersonNotice}</p>
          <Suspense fallback={<p role="status">{copy.mapLoading}</p>}>
            <TutoringMap
              copy={copy}
              selectedId={locationId}
              onSelect={setLocationId}
            />
          </Suspense>
          <label htmlFor="tutoring-location">{copy.selectLocation}</label>
          <select
            id="tutoring-location"
            className="form-select mb-4"
            value={locationId}
            onChange={(event) => setLocationId(event.target.value)}
          >
            {tutoringLocations.map((location, index) => (
              <option key={location.id} value={location.id}>
                {index + 1}. {location.displayName}: {location.address}
              </option>
            ))}
          </select>
        </>
      )}
      <BookingDetails
        locale={locale}
        copy={copy}
        option={mode === 'online' ? onlineBooking : selected}
      />
    </div>
  );
}
