// src/components/MapView.jsx
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { locations } from "../data/locations";
import L from "leaflet";

// Fix default marker icons in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const MapView = () => {
  return (
    <MapContainer
      center={[10.0, 123.9]} // roughly between Cebu and Bohol
      zoom={7}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {locations.map((loc) => (
        <Marker
          key={loc.id}
          position={[loc.lat, loc.lng]}
        >
          <Popup>
            <strong>{loc.name}</strong>
            <br />
            <img
              src={loc.image}
              alt={loc.name}
              style={{ width: "100%", marginTop: "8px" }}
            />
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapView;
