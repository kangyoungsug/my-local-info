import fs from "node:fs";
import path from "node:path";
import type { LocalInfoData, LocalInfoItem } from "@/types/local-info";

export function getLocalInfoData(): LocalInfoData {
  const filePath = path.join(process.cwd(), "public", "data", "local-info.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as LocalInfoData;
}

export function getLocalInfoById(id: string): LocalInfoItem | undefined {
  const data = getLocalInfoData();
  return data.items.find((item) => item.id === id);
}

export function formatKoreanDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return `${year}년 ${month}월 ${day}일`;
}

export function formatShortPeriod(startDate: string, endDate: string): string {
  const [startYear, startMonth, startDay] = startDate.split("-").map(Number);
  const [endYear, endMonth, endDay] = endDate.split("-").map(Number);

  if (!startYear || !startMonth || !startDay) return startDate;
  if (!endYear || !endMonth || !endDay) return `${startMonth}월 ${startDay}일`;

  if (startDate === endDate) {
    return `${startMonth}월 ${startDay}일`;
  }
  if (
    startYear === endYear &&
    startMonth === 1 &&
    startDay === 1 &&
    endMonth === 12 &&
    endDay === 31
  ) {
    return `${startYear}년 상시`;
  }
  if (startYear === endYear && startMonth === endMonth) {
    return `${startMonth}월 ${startDay}일~${endDay}일`;
  }
  return `${startMonth}월 ${startDay}일 ~ ${endMonth}월 ${endDay}일`;
}

export function formatPeriodText(startDate: string, endDate: string): string {
  return startDate === endDate ? startDate : `${startDate} ~ ${endDate}`;
}
