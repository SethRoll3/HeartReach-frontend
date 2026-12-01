import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, Popup } from 'react-leaflet';
import { FaMapMarkerAlt } from 'react-icons/fa';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './MapContent.css';

const pickIcon = L.divIcon({
  className: 'custom-marker',
  html: `<div class="marker-pin" style="--marker-color:#e85d42">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="white"/>
      </svg>
  </div>`,
  iconSize: [38, 48], iconAnchor: [19, 48], popupAnchor: [0, -48]
});

export const LocationMarker = ({ setLocation }) => {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      setLocation(e.latlng);
    }
  });

  return position === null ? null : (
    <Marker position={position} icon={pickIcon}>
      <Popup>Ubicación del voluntariado</Popup>
    </Marker>
  );
};

export const LocationPicker = ({ setLocation }) => {
  const [userPosition, setUserPosition] = useState(null);
  const [positionLoaded, setPositionLoaded] = useState(false);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserPosition([latitude, longitude]);
        setPositionLoaded(true);
      },
      () => setPositionLoaded(true),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  if (!positionLoaded) {
    return (
      <div className="map-loading" style={{ height: '420px' }}>
        <div className="map-loading__spinner"></div>
        <p>Obteniendo tu ubicación…</p>
      </div>
    );
  }

  const mapCenter = userPosition || [14.6349, -90.5069];
  const zoomLevel = userPosition ? 13 : 7;

  return (
    <div className="map-picker" data-lenis-prevent>
      <span className="map-picker__hint"><FaMapMarkerAlt /> Haz clic en el mapa para marcar la ubicación</span>
      <MapContainer center={mapCenter} zoom={zoomLevel} className="map-picker__leaflet">
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        {userPosition && (
          <Marker position={userPosition}>
            <Popup>Tu ubicación actual</Popup>
          </Marker>
        )}
        <LocationMarker setLocation={setLocation} />
      </MapContainer>
    </div>
  );
};
