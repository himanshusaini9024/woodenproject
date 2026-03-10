import React, { useEffect, useRef } from 'react';

// Replace with your Google Maps API Key
const GOOGLE_MAPS_API_KEY = '';
// 'YOUR_GOOGLE_MAPS_API_KEY';

interface Props {
  markers: any;
  isClick?: boolean;
  center?: {};
}

const MapWithMarkers: React.FC<Props> = ({
  markers,
  isClick = false,
  center = { lat: 20.757378152060404, lng: 72.11084008847716 },
}) => {
  const mapRef = useRef(null);

  useEffect(() => {
    if (mapRef.current && typeof window !== 'undefined') {
      // Load Google Maps JavaScript API
      const loadMapScript = () => {
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&callback=initMap`;
        script.async = true;
        document.head.appendChild(script);

        script.onload = () => {
          (window as any).initMap = () => {
            // Create a new map centered on a default location
            const map = new (window as any).google.maps.Map(mapRef.current, {
              zoom: 5,
              center: center, // Center of India
            });

            // Add markers to the map
            markers.forEach(
              ({ position, title, contentString }: { [key: string]: any }) => {
                const marker = new (window as any).google.maps.Marker({
                  position,
                  map,
                  title,
                });
                if (isClick) {
                  const infowindow = new (window as any).google.maps.InfoWindow(
                    {
                      content: contentString,
                    }
                  );
                  marker.addListener('click', function () {
                    infowindow.open(map, marker);
                  });
                }
              }
            );
          };
        };
      };

      loadMapScript();
    }
  }, [markers]);

  return <div ref={mapRef} style={{ width: '100%', height: '500px' }} />;
};

export default MapWithMarkers;
