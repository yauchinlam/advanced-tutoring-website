'use client';

import { useEffect, useRef, useState } from 'react';
import type { Map, Marker } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { tutoringLocations } from '@/lib/booking-config';
import { formatMessage } from '@/lib/format-message';
import type { BookingCopy } from '@/lib/i18n';

const geoapifyKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY?.trim() ?? '';

export default function TutoringMap({
  selectedId,
  onSelect,
  copy,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  copy: BookingCopy;
}) {
  const selected = tutoringLocations.find(
    (location) => location.id === selectedId,
  );
  const container = useRef<HTMLDivElement>(null);
  const markers = useRef<Marker[]>([]);
  const selection = useRef(selectedId);
  const [status, setStatus] = useState<
    'mapLoading' | 'mapUnavailable' | 'mapReady'
  >(geoapifyKey ? 'mapLoading' : 'mapUnavailable');

  useEffect(() => {
    selection.current = selectedId;
    markers.current.forEach((marker, index) =>
      marker
        .getElement()
        .setAttribute(
          'aria-pressed',
          String(tutoringLocations[index].id === selectedId),
        ),
    );
  }, [selectedId]);

  useEffect(() => {
    if (!geoapifyKey || !container.current) return;
    let disposed = false;
    let map: Map | undefined;
    let resize: ResizeObserver | undefined;
    const failed = () => {
      if (!disposed) setStatus('mapUnavailable');
    };
    const timeout = window.setTimeout(failed, 15000);
    import('maplibre-gl')
      .then((lib) => {
        if (disposed || !container.current) return;
        lib.setWorkerUrl(
          new URL(
            'maplibre-gl/dist/maplibre-gl-worker.mjs',
            import.meta.url,
          ).toString(),
        );
        map = new lib.Map({
          container: container.current,
          style: `https://maps.geoapify.com/v1/styles/positron/style.json?apiKey=${encodeURIComponent(geoapifyKey)}`,
          attributionControl: false,
          renderWorldCopies: false,
          cooperativeGestures: true,
          locale: {
            'AttributionControl.ToggleAttribution': copy.mapToggleAttribution,
            'Map.Title': copy.mapAria,
            'NavigationControl.ZoomIn': copy.mapZoomIn,
            'NavigationControl.ZoomOut': copy.mapZoomOut,
            'CooperativeGesturesHandler.WindowsHelpText': copy.mapCtrlToZoom,
            'CooperativeGesturesHandler.MacHelpText': copy.mapCmdToZoom,
            'CooperativeGesturesHandler.MobileHelpText': copy.mapTwoFingers,
          },
        });
        map.addControl(new lib.AttributionControl({ compact: false }));
        map.addControl(new lib.NavigationControl({ showCompass: false }));
        map.on('error', failed);
        map.on('load', () => {
          window.clearTimeout(timeout);
          if (!disposed) setStatus('mapReady');
        });
        const bounds = new lib.LngLatBounds();
        markers.current = tutoringLocations.map((location, index) => {
          bounds.extend(location.coordinates);
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'tutoring-marker';
          button.textContent = String(index + 1);
          button.setAttribute(
            'aria-label',
            formatMessage(copy.mapMarker, { location: location.displayName }),
          );
          button.setAttribute(
            'aria-pressed',
            String(location.id === selection.current),
          );
          button.addEventListener('click', () => onSelect(location.id));
          return new lib.Marker({ element: button })
            .setLngLat(location.coordinates)
            .addTo(map!);
        });
        map.fitBounds(bounds, { padding: 50, duration: 0, maxZoom: 10 });
        resize = new ResizeObserver(() => map?.resize());
        resize.observe(container.current);
      })
      .catch(failed);
    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      resize?.disconnect();
      markers.current.forEach((marker) => marker.remove());
      markers.current = [];
      map?.remove();
    };
  }, [copy, onSelect]);

  return (
    <div className="tutoring-map-wrap">
      {geoapifyKey && (
        <div
          className="tutoring-map"
          ref={container}
          role="region"
          aria-label={copy.mapLabel}
        />
      )}
      <p role="status">{copy[status]}</p>
      {selected && status === 'mapUnavailable' && (
        <p>
          {copy.publicLocation} {selected.address}{' '}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selected.address)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {formatMessage(copy.mapExternalLink, {
              location: selected.displayName,
            })}
          </a>
        </p>
      )}
      {geoapifyKey && (
        <p className="map-credits">
          <a href="https://www.geoapify.com/">{copy.mapAttribution}</a>
          {' | '}
          <a href="https://www.openstreetmap.org/copyright">
            {copy.mapContributors}
          </a>
          {' | '}
          <a href="https://openmaptiles.org/">© OpenMapTiles</a>
        </p>
      )}
    </div>
  );
}
