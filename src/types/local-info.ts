export type LocalInfoCategory = "행사" | "혜택";

export interface LocalInfoItem {
  id: string;
  name: string;
  category: LocalInfoCategory;
  startDate: string;
  endDate: string;
  location: string;
  target: string;
  summary: string;
  description?: string;
  link: string;
}

export interface LocalInfoData {
  lastUpdated: string;
  source: string;
  region: string;
  items: LocalInfoItem[];
}
