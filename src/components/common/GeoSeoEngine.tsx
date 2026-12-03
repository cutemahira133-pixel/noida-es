import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { NOIDA_AREA_COORDINATES } from '@/config/portalData';

/**
 * Google Maps Local 3-Pack Geo-SEO Engine
 * Injects route-aware GPS coordinates, ICBM tags, and Geo-region metadata into <head>
 */
const GeoSeoEngine: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const segments = pathname.split('/').filter(Boolean);
    const matchedKey = segments.find((s) => Boolean(NOIDA_AREA_COORDINATES[s]));
    const areaCoord = matchedKey ? NOIDA_AREA_COORDINATES[matchedKey] : null;

    const lat = areaCoord ? String(areaCoord.lat) : '28.5708';
    const lng = areaCoord ? String(areaCoord.lng) : '77.3261';
    const placename = areaCoord
      ? `${areaCoord.name}, Noida NCR, India`
      : 'Noida, Gautam Buddha Nagar, Uttar Pradesh, India';
    const region =
      matchedKey && ['indirapuram', 'vaishali', 'vasundhara', 'crossings-republik', 'kaushambi'].includes(matchedKey)
        ? 'IN-UP'
        : matchedKey === 'mayur-vihar'
          ? 'IN-DL'
          : 'IN-UP';

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('geo.region', region);
    setMeta('geo.placename', placename);
    setMeta('geo.position', `${lat};${lng}`);
    setMeta('ICBM', `${lat}, ${lng}`);
  }, [pathname]);

  return null;
};

export default GeoSeoEngine;
