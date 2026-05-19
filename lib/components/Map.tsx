"use client";

import React from "react";
import { Region } from "@/lib/data";

interface MapProps {
  regions: Region[];
  selectedId: string;
  onSelect: (id: string) => void;
  searchTerm: string;
}

const Map: React.FC<MapProps> = ({ regions, selectedId, onSelect, searchTerm }) => {
  const getColor = (intensity: number) => {
    // Red intensity scale
    const r = Math.min(255, 200 + intensity);
    const g = Math.max(0, 200 - intensity * 2);
    const b = Math.max(0, 200 - intensity * 2);
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <svg viewBox="0 0 600 400" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      {regions.map((region) => {
        const isSelected = region.id === selectedId;
        const isHighlighted = searchTerm && region.name.toLowerCase().includes(searchTerm.toLowerCase());
        const strokeColor = isSelected ? "#fff" : isHighlighted ? "#ff0" : "#333";
        const strokeWidth = isSelected ? 3 : isHighlighted ? 2 : 1;
        return (
          <g key={region.id} className="cursor-pointer" onClick={() => onSelect(region.id)}>
            <path
              d={region.pathData}
              fill={getColor(region.intensity)}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              className="transition-all duration-200 hover:opacity-80"
            />
            <text
              x={parseFloat(region.pathData.match(/M\s([\d.]+)/)?.[1] || "0") + 10}
              y={parseFloat(region.pathData.match(/M\s[\d.]+\s([\d.]+)/)?.[1] || "0") + 5}
              fill="white"
              fontSize="14"
              fontWeight="bold"
              pointerEvents="none"
            >
              {region.abbr}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export default Map;
