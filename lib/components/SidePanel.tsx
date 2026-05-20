"use client";

import React from "react";
import { Region } from "@/lib/data";

interface SidePanelProps {
  region: Region;
}

const SidePanel: React.FC<SidePanelProps> = ({ region }) => {
  return (
    <div className="bg-gray-900 text-white p-4 h-full overflow-y-auto">
      <h2 className="text-2xl font-bold mb-2">{region.name}</h2>
      <p className="text-sm mb-4 text-gray-300">{region.description}</p>
      <div className="space-y-3">
        <div className="flex justify-between">
          <span>Active Lawsuits</span>
          <span className="font-semibold">{region.stats.activeLawsuits}</span>
        </div>
        <div className="flex justify-between">
          <span>Minority Population %</span>
          <span className="font-semibold">{region.stats.minorityPopulationPercent}%</span>
        </div>
        <div className="flex justify-between">
          <span>Total Population</span>
          <span className="font-semibold">{region.stats.totalPopulation.toLocaleString()}</span>
        </div>
        <div>
          <p className="font-semibold mb-1">Affected Maps:</p>
          <ul className="list-disc list-inside text-sm">
            {region.stats.affectedMaps.map((map, i) => (
              <li key={i}>{map}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SidePanel;
