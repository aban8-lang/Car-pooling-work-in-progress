import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapViewProps {
    from: string;
    to: string;
    interactive?: boolean;
    showLiveTracking?: boolean;
    progress?: number; // 0 to 1
}

const MapView: React.FC<MapViewProps> = ({ from, to, interactive = false, showLiveTracking = false, progress = 0 }) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<L.Map | null>(null);

    // Mock coordinates for major cities
    const CITIES: Record<string, [number, number]> = {
        'mumbai': [19.0760, 72.8777],
        'pune': [18.5204, 73.8567],
        'delhi': [28.7041, 77.1025],
        'jaipur': [26.9124, 75.7873],
        'bangalore': [12.9716, 77.5946],
        'mysore': [12.2958, 76.6394],
        'chennai': [13.0827, 80.2707],
        'nashik': [19.9975, 73.7898],
        'bagdogra': [26.6811, 88.3283],
        'siliguri': [26.7271, 88.3953]
    };

    useEffect(() => {
        if (!mapRef.current) return;

        if (!mapInstance.current) {
            mapInstance.current = L.map(mapRef.current, {
                zoomControl: false,
                attributionControl: false,
                dragging: interactive,
                scrollWheelZoom: interactive,
                doubleClickZoom: interactive,
                zoomSnap: 0.1
            }).setView([20, 78], 5);

            // Using positive "Positron" light tiles (clean grey/white)
            L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
                subdomains: 'abcd',
                maxZoom: 20
            }).addTo(mapInstance.current);
        }

        const map = mapInstance.current;
        const fromCoord = CITIES[from.toLowerCase()] || CITIES['mumbai'];
        const toCoord = CITIES[to.toLowerCase()] || CITIES['pune'];

        const bounds = L.latLngBounds([fromCoord, toCoord]);
        map.fitBounds(bounds, { padding: [100, 100], animate: true });

        // Add Route
        const route = L.polyline([fromCoord, toCoord], {
            color: '#000000',
            weight: 3,
            opacity: 0.7,
            lineCap: 'round',
            lineJoin: 'round'
        }).addTo(map);

        // Markers
        const fromIcon = L.divIcon({
            className: '',
            html: `<div class="w-4 h-4 bg-white border-[3px] border-black rounded-full shadow-md"></div>`,
            iconSize: [16, 16],
            iconAnchor: [8, 8]
        });

        const toIcon = L.divIcon({
            className: '',
            html: `<div class="w-4 h-4 bg-black border-[3px] border-black rounded-full shadow-md"></div>`,
            iconSize: [16, 16],
            iconAnchor: [8, 8]
        });

        const fromMarker = L.marker(fromCoord, { 
            draggable: interactive,
            icon: fromIcon
        }).addTo(map);

        const toMarker = L.marker(toCoord, { 
            draggable: interactive,
            icon: toIcon
        }).addTo(map);

        if (interactive) {
            fromMarker.on('drag', (e) => {
                const newPos = e.target.getLatLng();
                const currentCoords = route.getLatLngs() as L.LatLng[];
                route.setLatLngs([newPos, currentCoords[currentCoords.length - 1]]);
            });

            toMarker.on('drag', (e) => {
                const newPos = e.target.getLatLng();
                const currentCoords = route.getLatLngs() as L.LatLng[];
                route.setLatLngs([currentCoords[0], newPos]);
            });
        }

        let carMarker: L.Marker | null = null;

        if (showLiveTracking) {
             const carIcon = L.divIcon({
                className: '',
                html: `<div class="w-10 h-10 bg-black rounded-full flex items-center justify-center shadow-xl">
                        <svg viewBox="0 0 24 24" width="20" height="20" stroke="white" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
                      </div>`,
                iconSize: [40, 40],
                iconAnchor: [20, 20]
            });
            
            const currentLat = fromCoord[0] + (toCoord[0] - fromCoord[0]) * progress;
            const currentLng = fromCoord[1] + (toCoord[1] - fromCoord[1]) * progress;
            carMarker = L.marker([currentLat, currentLng], { icon: carIcon }).addTo(map);
        }

        return () => {
            if (route) map.removeLayer(route);
            if (fromMarker) map.removeLayer(fromMarker);
            if (toMarker) map.removeLayer(toMarker);
            if (carMarker) map.removeLayer(carMarker);
        };
    }, [from, to, interactive, showLiveTracking, progress]);

    return <div ref={mapRef} className="w-full h-full" />;
};

export default MapView;
