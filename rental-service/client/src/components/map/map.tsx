
import React, {useEffect, useMemo, useRef, useState} from 'react';
import leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';
import useMap from '../map/usemap';

type City = {
	lat: number;
	lng: number;
	zoom: number;
};

type Point = {
	id: string;
	title: string;
	lat: number;
	lng: number;
};

type MapProps = {
	city: City;
	points: Point[];
	selectedPointId?: string;
	className?: string;
	style?: React.CSSProperties;
};

function Map({city, points, selectedPointId, className = '', style}: MapProps): React.ReactElement {
	const mapRef = useRef<HTMLElement | null>(null);
	const map = useMap(mapRef, city);
	const [hoveredPointId, setHoveredPointId] = useState<string | null>(null);

	const defaultIcon = useMemo(() => leaflet.icon({
		iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
		shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
		iconSize: [25, 41],
		iconAnchor: [12, 41],
		shadowSize: [41, 41],
	}), []);

	const currentIcon = useMemo(() => leaflet.icon({
		iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
		shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
		iconSize: [25, 41],
		iconAnchor: [12, 41],
	}), []);

	const hoveredIcon = useMemo(() => leaflet.icon({
		iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
		shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
		iconSize: [30, 48],
		iconAnchor: [15, 48],
	}), []);

	useEffect(() => {
		if (!map) {
			return;
		}

		const markersLayer = leaflet.layerGroup().addTo(map);
		const markers: leaflet.Marker[] = [];

		points.forEach((p) => {
			const isSelected = p.id === selectedPointId;
			const isHovered = p.id === hoveredPointId;
			
			let icon = defaultIcon;
			if (isSelected || isHovered) {
				icon = isHovered ? hoveredIcon : currentIcon;
			}

			const marker = leaflet
				.marker([p.lat, p.lng], {
					icon,
				})
				.addTo(markersLayer);

			marker.on('mouseover', () => {
				setHoveredPointId(p.id);
			});

			marker.on('mouseout', () => {
				setHoveredPointId(null);
			});

			markers.push(marker);
		});

		return () => {
			markers.forEach((marker) => {
				marker.off('mouseover');
				marker.off('mouseout');
			});
			markersLayer.clearLayers();
			try {
				map.removeLayer(markersLayer);
			} catch (err) {
				// layer may already be removed when map unmounts
			}
		};
	}, [map, points, selectedPointId, hoveredPointId, defaultIcon, currentIcon, hoveredIcon]);

	const mapClasses = ['map', className].filter(Boolean).join(' ');

	return (
		<section
			ref={mapRef}
			className={mapClasses}
			style={{height: '100%', ...style}}
		/>
	);
}

export default Map;