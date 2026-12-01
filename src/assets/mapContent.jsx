import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import haversine from 'haversine-distance';
import { FaMapMarkerAlt, FaHeart, FaArrowRight } from 'react-icons/fa';
import './MapContent.css';

delete L.Icon.Default.prototype._getIconUrl;

const PINE = '#1f4d3f';
const CORAL = '#e85d42';

const createCustomIcon = (color = CORAL) => L.divIcon({
    className: 'custom-marker',
    html: `<div class="marker-pin" style="--marker-color: ${color}">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="white"/>
        </svg>
    </div>`,
    iconSize: [38, 48],
    iconAnchor: [19, 48],
    popupAnchor: [0, -48]
});

const userIcon = L.divIcon({
    className: 'custom-marker',
    html: `<div class="marker-pin marker-pin--user">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="white"/>
        </svg>
    </div>`,
    iconSize: [34, 42],
    iconAnchor: [17, 42],
    popupAnchor: [0, -42]
});

const MapController = ({ center, zoom, flyTo }) => {
    const map = useMap();
    useEffect(() => {
        if (center) map.setView(center, zoom, { animate: true });
    }, [center, zoom, map]);
    useEffect(() => {
        if (flyTo) map.flyTo(flyTo, 14, { duration: 1.1 });
    }, [flyTo, map]);
    return null;
};

export const MapComponent = ({ volunteers }) => {
    const [userPosition, setUserPosition] = useState(null);
    const [positionLoaded, setPositionLoaded] = useState(false);
    const [nearbyVolunteers, setNearbyVolunteers] = useState([]);
    const [selectedVolunteer, setSelectedVolunteer] = useState(null);
    const [flyTo, setFlyTo] = useState(null);

    useEffect(() => {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude } = pos.coords;
                setUserPosition([latitude, longitude]);
                setPositionLoaded(true);
            },
            () => {
                setUserPosition([14.6349, -90.5069]);
                setPositionLoaded(true);
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    }, []);

    useEffect(() => {
        if (userPosition && volunteers?.length > 0) {
            const filtered = volunteers.filter(v => {
                if (!v.location?.lat || !v.location?.lng) return false;
                const distance = haversine(
                    { lat: userPosition[0], lng: userPosition[1] },
                    { lat: v.location.lat, lng: v.location.lng }
                );
                return distance <= 50000;
            });
            setNearbyVolunteers(filtered);
        }
    }, [userPosition, volunteers]);

    const mapCenter = userPosition || [14.6349, -90.5069];
    const zoomLevel = userPosition ? 11 : 10;

    const selectFromSidebar = (v) => {
        setSelectedVolunteer(v);
        setFlyTo([v.location.lat, v.location.lng]);
    };

    if (!positionLoaded) {
        return (
            <div className="map-loading">
                <div className="map-loading__spinner"></div>
                <p>Obteniendo tu ubicación…</p>
            </div>
        );
    }

    const hasSidebar = nearbyVolunteers.length > 0;

    return (
        <div className={`map-wrapper ${hasSidebar ? '' : 'map-wrapper--full'}`}>
            <div className="map-container" data-lenis-prevent>
                <MapContainer center={mapCenter} zoom={zoomLevel} scrollWheelZoom={false} className="map-leaflet">
                    <MapController center={mapCenter} zoom={zoomLevel} flyTo={flyTo} />
                    <TileLayer
                        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    />

                    {userPosition && (
                        <>
                            <Circle
                                center={userPosition}
                                radius={50000}
                                fillColor={PINE}
                                fillOpacity={0.06}
                                color={PINE}
                                weight={1.5}
                                dashArray="6, 8"
                            />
                            <Marker position={userPosition} icon={userIcon}>
                                <Popup>
                                    <div className="popup popup--user">
                                        <span className="popup__badge">Tu ubicación</span>
                                        <p>Voluntariados en un radio de 50 km</p>
                                    </div>
                                </Popup>
                            </Marker>
                        </>
                    )}

                    {nearbyVolunteers.map(volunteer => (
                        <Marker
                            key={volunteer._id || volunteer.id}
                            position={[volunteer.location.lat, volunteer.location.lng]}
                            icon={createCustomIcon(CORAL)}
                            eventHandlers={{ click: () => setSelectedVolunteer(volunteer) }}
                        >
                            <Popup>
                                <div className="popup">
                                    <h3 className="popup__title">{volunteer.title}</h3>
                                    <p className="popup__desc">{volunteer.description?.substring(0, 100)}…</p>
                                    <span className="popup__tag"><FaHeart size={9} /> Voluntariado</span>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>

            {nearbyVolunteers.length > 0 && (
                <aside className="map-sidebar">
                    <header className="map-sidebar__header">
                        <FaMapMarkerAlt />
                        <h3>Cerca de ti</h3>
                        <span className="map-sidebar__count">{nearbyVolunteers.length}</span>
                    </header>
                    <div className="map-sidebar__list">
                        {nearbyVolunteers.map(volunteer => (
                            <button
                                key={volunteer._id || volunteer.id}
                                className={`map-sidebar__item ${selectedVolunteer?._id === volunteer._id ? 'is-active' : ''}`}
                                onClick={() => selectFromSidebar(volunteer)}
                            >
                                <span className="map-sidebar__dot"></span>
                                <span className="map-sidebar__info">
                                    <strong>{volunteer.title}</strong>
                                    <span>{volunteer.description?.substring(0, 56)}…</span>
                                </span>
                                <FaArrowRight className="map-sidebar__go" />
                            </button>
                        ))}
                    </div>
                </aside>
            )}
        </div>
    );
};
