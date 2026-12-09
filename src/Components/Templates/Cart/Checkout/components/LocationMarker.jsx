import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet';

const defaultPosition = {
  lat: 35.7219,
  lng: 51.3347,
};

function LocationMarker({ position, setPosition }) {
  useMapEvents({
    click(event) {
      const { lat, lng } = event.latlng;
      setPosition({ lat, lng });
    },
  });

  return position && <Marker position={[position.lat, position.lng]} />;
}

const LocationPicker = ({ position, setPosition }) => {
  const initialPosition = position || defaultPosition;

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-700">
      <MapContainer
        center={[initialPosition.lat, initialPosition.lng]}
        zoom={13}
        scrollWheelZoom
        className="h-87 w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <LocationMarker position={position} setPosition={setPosition} />
      </MapContainer>
    </div>
  );
};

export default LocationPicker;
