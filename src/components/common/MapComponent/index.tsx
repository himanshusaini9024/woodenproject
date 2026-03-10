import React, { useEffect, useRef, useState } from 'react';
import {
  GoogleMap,
  LoadScript,
  Marker,
  InfoWindow,
} from '@react-google-maps/api';
// import { MarkerData } from '../types/MarkerData'; // Adjust the import path as needed

interface MarkerData {
  lat: number;
  lng: number;
  iconUrl?: string; // Optional custom icon URL
  title?: string; // Optional title for the marker
}

const containerStyle = {
  width: '100%',
  height: '665px',
};

interface MapComponentProps {
  markers: MarkerData[];
  zoom?: number;
}

const MapComponent: React.FC<MapComponentProps> = ({ markers, zoom = 10 }) => {
  const mapRef = useRef<google.maps.Map | null>(null);
  const [selectedMarker, setSelectedMarker] = useState<any>(null);
  useEffect(() => {
    if (mapRef.current && markers.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      markers.forEach((marker) => {
        bounds.extend(new google.maps.LatLng(marker.lat, marker.lng));
      });
      mapRef.current.fitBounds(bounds);
    }
  }, [markers]);

  const onLoad = (map: google.maps.Map) => {
    mapRef.current = map;
  };

  const onUnmount = () => {
    mapRef.current = null;
  };

  return (
    <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        onLoad={onLoad}
        onUnmount={onUnmount}
        zoom={zoom}
      >
        {markers.map((marker, index) => (
          <Marker
            key={index}
            position={{ lat: marker.lat, lng: marker.lng }}
            icon={
              marker.iconUrl
                ? {
                    url: marker.iconUrl,
                    //   scaledSize: new window.google.maps.Size(40, 40),
                  }
                : {
                    url: '/images/Pin.svg',
                    // scaledSize: new window.google.maps.Size(40, 40),
                  }
            }
            title={marker.title}
            onClick={() => setSelectedMarker(marker)}
          />
        ))}
        {selectedMarker && (
          <InfoWindow
            position={{ lat: selectedMarker.lat, lng: selectedMarker.lng }}
            onCloseClick={() => setSelectedMarker(null)}
          >
            {selectedMarker.contentHtml}
          </InfoWindow>
        )}
      </GoogleMap>
    </LoadScript>
  );
};

export default MapComponent;

// const containerStyle = {
//     width: '100%',
//     height: '400px',
// };

// const defaultCenter = {
//     lat: -3.745,
//     lng: -38.523,
// };

// interface MapComponentProps {
//     markers: MarkerData[];
//     center?: google.maps.LatLngLiteral;
//     zoom?: number;
// }

// const MapComponent: React.FC<MapComponentProps> = ({
//     markers,
//     center = defaultCenter,
//     zoom = 10,
// }) => {
//     return (
//         <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}>
//             <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={zoom}>
//                 {markers.map((marker, index) => (
//                     <Marker
//                         key={index}
//                         position={{ lat: marker.lat, lng: marker.lng }}
//                         icon={
//                             marker.iconUrl
//                                 ? {
//                                     url: marker.iconUrl,
//                                     scaledSize: new window.google.maps.Size(50, 50), // Customize size as needed
//                                 }
//                                 : undefined
//                         }
//                         title={marker.title}
//                     />
//                 ))}
//             </GoogleMap>
//         </LoadScript>
//     );
// };

// export default MapComponent;
