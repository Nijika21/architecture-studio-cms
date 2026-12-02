export interface StudioWork {
  slug: string;
  title: string;
  typology: "Residential" | "Commercial" | "Cultural";
  year: number;
  status: "Completed" | "In progress";
  pathD: string;
}

export const SAMPLE_WORKS: StudioWork[] = [
  { slug: "courtyard-house", title: "Courtyard House", typology: "Residential", year: 2024, status: "Completed", pathD: "M10 10 H70 V35 H40 V70 H10 Z" },
  { slug: "roastery-hall", title: "Roastery Hall", typology: "Commercial", year: 2023, status: "Completed", pathD: "M15 10 H65 V75 H15 Z" },
  { slug: "district-gallery", title: "District Gallery", typology: "Cultural", year: 2025, status: "In progress", pathD: "M10 20 H75 V65 H50 V45 H30 V65 H10 Z" },
];
