import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MarkerData {
  lat: number;
  lng: number;
  iconUrl?: string; // Optional custom icon URL
  title?: string;
  contentHtml?: any; // Optional title for the marker
}

// Custom icon configuration
// const defaultIcon = new L.Icon({
//   iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
//   iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
//   shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
//   iconSize: [25, 41], // size of the icon
//   iconAnchor: [12, 41], // point of the icon which will correspond to marker's location
//   popupAnchor: [1, -34], // point from which the popup should open relative to the iconAnchor
//   shadowSize: [41, 41], // size of the shadow
// });

const wsIcon = L.icon({
  iconUrl: '/images/Pin.svg',
  // shadowUrl: '/images/MapPin.png',

  iconSize: [40, 40], // size of the icon
  // shadowSize:   [0, 0], // size of the shadow
  // iconAnchor:   [22, 94], // point of the icon which will correspond to marker's location
  // shadowAnchor: [4, 62],  // the same for the shadow
  // popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
});

// Component to fit map bounds based on markers
const FitBounds: React.FC<{ markers: MarkerData[] }> = ({ markers }) => {
  const map = useMap();

  useEffect(() => {
    if (markers.length > 0) {
      const bounds = L.latLngBounds(
        markers.map((marker) => [marker.lat, marker.lng])
      );
      map.fitBounds(bounds);
    }
  }, [markers, map]);

  return null;
};

interface MapComponentProps {
  markers: MarkerData[];
  zoom?: number;
}

const LMapComponent: React.FC<MapComponentProps> = ({ markers, zoom = 10 }) => {
  return (
    <MapContainer
      center={[markers[0]?.lat, markers[0]?.lng]}
      zoom={zoom}
      style={{ width: '100%', height: '665px' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {markers.map((marker, index) => (
        <Marker key={index} position={[marker.lat, marker.lng]} icon={wsIcon}>
          <Popup>{marker.contentHtml}</Popup>
        </Marker>
      ))}
      <FitBounds markers={markers} />
    </MapContainer>
  );
};

export default LMapComponent;

// import React, { useEffect } from 'react';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import L from 'leaflet';
// // import { MarkerData } from '../types/MarkerData';
// import 'leaflet/dist/leaflet.css';

// interface MarkerData {
//     lat: number;
//     lng: number;
//     iconUrl?: string; // Optional custom icon URL
//     title?: string;   // Optional title for the marker
// }

// // Fixing the default icon issue in Leaflet
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
//   iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
//   shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
// });

// const containerStyle = {
//   width: '100%',
//   height: '665px',
// };

// interface MapComponentProps {
//   markers: MarkerData[];
//   zoom?: number;
// }

// const LMapComponent: React.FC<MapComponentProps> = ({ markers, zoom = 10 }) => {
//   useEffect(() => {
//     // Fit bounds when markers change
//     if (markers.length > 0) {
//       const bounds = L.latLngBounds(markers.map(marker => [marker.lat, marker.lng]));
//       const map = L.map('map').fitBounds(bounds);
//     }
//   }, [markers]);

//   return (
//     <MapContainer center={[markers[0].lat, markers[0].lng]} zoom={zoom} style={containerStyle}>
//       <TileLayer
//         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//       />
//       {markers.map((marker, index) => (
//         <Marker key={index} position={[marker.lat, marker.lng]}>
//           <Popup>{marker.title}</Popup>
//         </Marker>
//       ))}
//     </MapContainer>
//   );
// };

// export default LMapComponent;
