import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { useVolunteer } from '../shared/hooks/useVolunteer';
import { useParams } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './MapContent.css';

delete L.Icon.Default.prototype._getIconUrl;

const voluIcon = L.divIcon({
    className: 'custom-marker',
    html: `<div class="marker-pin" style="--marker-color:#e85d42">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="white"/>
        </svg>
    </div>`,
    iconSize: [38, 48], iconAnchor: [19, 48], popupAnchor: [0, -48]
});

const toLatLng = (loc) => {
    if (!loc) return null;
    if (Array.isArray(loc)) return loc;
    if (typeof loc.lat === 'number' && typeof loc.lng === 'number') return [loc.lat, loc.lng];
    return null;
};

export const MapVolu = () => {
    const [positionLoaded, setPositionLoaded] = useState(false);
    const { selectedVolu, getVolunteer } = useVolunteer();
    const { id } = useParams();

    useEffect(() => {
        const fetchData = async () => {
            await getVolunteer(id);
            setPositionLoaded(true);
        };
        fetchData();
    }, []);

    if (!positionLoaded) {
        return (
            <div className="map-loading" style={{ height: '100%' }}>
                <div className="map-loading__spinner"></div>
                <p>Cargando la ubicación…</p>
            </div>
        );
    }

    const center = toLatLng(selectedVolu?.volunteer?.location);

    if (!center) {
        return (
            <div className="map-loading" style={{ height: '100%' }}>
                <p>Este voluntariado aún no tiene ubicación registrada.</p>
            </div>
        );
    }

    return (
        <div className="mapvolu" data-lenis-prevent>
            <MapContainer center={center} zoom={14} scrollWheelZoom={false} className="mapvolu__leaflet">
                <TileLayer
                    attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                />
                <Circle center={center} radius={1000} fillColor="#1f4d3f" fillOpacity={0.08} color="#1f4d3f" weight={1.5} dashArray="6,8" />
                <Marker position={center} icon={voluIcon}>
                    <Popup>
                        <div className="popup popup--user">
                            <span className="popup__badge">Punto de encuentro</span>
                            <p>Radio aproximado de 1 km</p>
                        </div>
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    );
};
