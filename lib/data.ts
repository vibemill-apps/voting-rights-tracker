export interface Region {
  id: string;
  name: string;
  abbr: string;
  intensity: number; // 0-100, affects color
  stats: {
    activeLawsuits: number;
    minorityPopulationPercent: number;
    totalPopulation: number;
    affectedMaps: string[];
  };
  description: string;
  pathData: string; // SVG path
}

export const regions: Region[] = [
  {
    id: "LA",
    name: "Louisiana",
    abbr: "LA",
    intensity: 90,
    stats: {
      activeLawsuits: 4,
      minorityPopulationPercent: 32.8,
      totalPopulation: 4650000,
      affectedMaps: ["Congressional District 2", "State House District 50", "State Senate District 14"],
    },
    description: "Louisiana's congressional map was struck down by SCOTUS, opening the door for more GOP-leaning districts.",
    pathData: "M 280 120 L 320 130 L 340 170 L 310 200 L 270 190 Z"
  },
  {
    id: "AL",
    name: "Alabama",
    abbr: "AL",
    intensity: 85,
    stats: {
      activeLawsuits: 3,
      minorityPopulationPercent: 26.8,
      totalPopulation: 4900000,
      affectedMaps: ["State Board of Education", "County Commission Districts"],
    },
    description: "Alabama faces challenges to its state legislative maps and county commission districts.",
    pathData: "M 250 200 L 290 210 L 300 250 L 260 240 Z"
  },
  {
    id: "GA",
    name: "Georgia",
    abbr: "GA",
    intensity: 75,
    stats: {
      activeLawsuits: 2,
      minorityPopulationPercent: 33.0,
      totalPopulation: 10700000,
      affectedMaps: ["Congressional Districting", "School Board At-large System"],
    },
    description: "Georgia's at-large school board elections are being challenged.",
    pathData: "M 300 230 L 350 220 L 370 260 L 330 280 L 290 260 Z"
  },
  {
    id: "TX",
    name: "Texas",
    abbr: "TX",
    intensity: 70,
    stats: {
      activeLawsuits: 3,
      minorityPopulationPercent: 40.2,
      totalPopulation: 29000000,
      affectedMaps: ["State House Districts", "County Commissioner Courts"],
    },
    description: "Texas has multiple lawsuits over legislative maps and local commissioners' courts.",
    pathData: "M 150 150 L 220 140 L 260 180 L 230 220 L 140 200 Z"
  },
  {
    id: "MS",
    name: "Mississippi",
    abbr: "MS",
    intensity: 80,
    stats: {
      activeLawsuits: 2,
      minorityPopulationPercent: 37.6,
      totalPopulation: 2960000,
      affectedMaps: ["State Senate Districts", "City Council Wards"],
    },
    description: "Mississippi's state senate map and several city council districts are under review.",
    pathData: "M 260 260 L 300 270 L 310 310 L 270 300 Z"
  },
  {
    id: "SC",
    name: "South Carolina",
    abbr: "SC",
    intensity: 60,
    stats: {
      activeLawsuits: 1,
      minorityPopulationPercent: 26.5,
      totalPopulation: 5180000,
      affectedMaps: ["County Council Districts"],
    },
    description: "A challenge to county council districts is pending.",
    pathData: "M 350 290 L 400 280 L 420 320 L 380 340 Z"
  }
];

export const defaultRegionId = "LA";
// nudge
// hmm
// adjust
// works
// idk
