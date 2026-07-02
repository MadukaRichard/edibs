import React, { useEffect, useRef, useState } from 'react';
import { GoogleMap, useJsApiLoader, Marker, DirectionsRenderer } from '@react-google-maps/api';

const mapStyles = [
  { featureType:'poi', elementType:'labels', stylers:[{visibility:'off'}] },
  { featureType:'transit', stylers:[{visibility:'off'}] }
];

export default function LiveMap({ riderLocation, customerLocation, height = 280 }) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY
  });
  const [directions, setDirections] = useState(null);
  const mapRef = useRef();

  useEffect(() => {
    if (!isLoaded || !riderLocation || !customerLocation) return;
    const svc = new window.google.maps.DirectionsService();
    svc.route({
      origin: { lat: riderLocation.lat, lng: riderLocation.lng },
      destination: { lat: customerLocation.lat, lng: customerLocation.lng },
      travelMode: window.google.maps.TravelMode.DRIVING
    }, (result, status) => {
      if (status === 'OK') setDirections(result);
    });
  }, [isLoaded, riderLocation, customerLocation]);

  if (!isLoaded) return <div style={{ height, background: 'var(--gray-100)', borderRadius: 10, display:'flex',alignItems:'center',justifyContent:'center', color:'var(--gray-500)' }}>Loading map…</div>;

  const center = customerLocation || { lat: 6.5244, lng: 3.3792 };

  return (
    <GoogleMap mapContainerStyle={{ height, width: '100%', borderRadius: 10 }} center={center} zoom={14} options={{ styles: mapStyles, disableDefaultUI: true, zoomControl: true }}>
      {riderLocation && <Marker position={riderLocation} title="Rider location" />}
      {customerLocation && <Marker position={customerLocation} title="Your location" />}
      {directions && <DirectionsRenderer directions={directions} options={{ suppressMarkers: true, polylineOptions:{ strokeColor:'#0F6E56',strokeWeight:3 } }} />}
    </GoogleMap>
  );
}
