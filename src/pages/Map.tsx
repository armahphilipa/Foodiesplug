// src/pages/Map.tsx
import React from "react";
import { useParams } from "react-router-dom";
import { mockVendors } from "../data/mockData"; // ✅ import data, not types

const Map: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const vendor = mockVendors.find((v) => v.id === id);

  if (!vendor) {
    return <p className="p-6 text-center text-gray-600">Vendor not found</p>;
  }

  const query = encodeURIComponent(
    `${vendor.location.city}, ${vendor.location.region}`
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Directions to {vendor.name}
      </h2>
      <div className="w-full h-[600px] border rounded-lg overflow-hidden shadow-md">
        <iframe
          title={`Map to ${vendor.name}`}
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default Map;
