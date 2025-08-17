import React from 'react';
import GoogleMapReact from 'google-map-react';

interface MapProps {
  center: { lat: number; lng: number };
  zoom: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ center, zoom, className }) => {
  return (
    <div className={`w-full h-full ${className}`} aria-label="Map View">
      <GoogleMapReact
        bootstrapURLKeys={{ key: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || '' }}
        defaultCenter={center}
        defaultZoom={zoom}
      />
    </div>
  );
};

export default Map;