"use client";

import {
  MapContainer,
  TileLayer,
 Marker,
  Popup,
} from "react-leaflet";

import L from "leaflet";

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",

  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

type Business = {
  id: string;
  name: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  status?: string;
};

export default function BusinessMap({
  businesses,
}: {
  businesses: Business[];
}) {
  const validBusinesses = businesses.filter(
    (b) => b.latitude && b.longitude
  );

  return (
    <MapContainer
      center={[20.5937, 78.9629]}
      zoom={5}
      style={{
        height: "600px",
        width: "100%",
        borderRadius: "12px",
      }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {validBusinesses.map((business) => (
        <Marker
          key={business.id}
          position={[
            business.latitude!,
            business.longitude!,
          ]}
        >
          <Popup>
            <div>
              <h3>{business.name}</h3>

              <p>{business.address}</p>

              <p>Status: {business.status}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}