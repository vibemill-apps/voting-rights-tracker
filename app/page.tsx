"use client";

import React, { useState } from "react";
import { regions, defaultRegionId } from "@/lib/data";
import Map from "@/lib/components/Map";
import SidePanel from "@/lib/components/SidePanel";

export default function Home() {
  const [selectedId, setSelectedId] = useState(defaultRegionId);
  const [searchTerm, setSearchTerm] = useState("");

  const selectedRegion = regions.find((r) => r.id === selectedId) || regions[0];

  return (
    <div className="flex h-screen bg-gray-800 text-white">
      {/* Map area */}
      <div className="flex-1 relative">
        <div className="absolute top-4 left-4 z-10">
          <h1 className="text-3xl font-bold">Voting Rights Impact Tracker</h1>
          <p className="text-sm text-gray-400 mt-1">Supreme Court ruling effects on local governments</p>
        </div>
        <div className="absolute top-4 right-4 z-10">
          <input
            type="text"
            placeholder="Search region..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-2 bg-gray-700 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="w-full h-full p-4">
          <Map
            regions={regions}
            selectedId={selectedId}
            onSelect={setSelectedId}
            searchTerm={searchTerm}
          />
        </div>
      </div>
      {/* Side panel */}
      <div className="w-96 bg-gray-900 border-l border-gray-700">
        <SidePanel region={selectedRegion} />
      </div>
    </div>
  );
}
