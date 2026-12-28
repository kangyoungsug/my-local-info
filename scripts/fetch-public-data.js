const fs = require("node:fs");
const path = require("node:path");

const PUBLIC_DATA_ENDPOINT = "https://api.odcloud.kr/api/gov24/v3/serviceList";
const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
const DATA_FILE_PATH = path.join(
  process.cwd(),
  "public",
  "data",
  "local-info.json"
);

function getTodayDateString() {
  const now = new Date();
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  return kst.toISOString().slice(0, 10);
}

function includesKeyword(item, keyword) {
  const fields = [
    item["서비스명"],
    item["서비스목적요약"],
    item["지원대상"],
    item["소관기관명"],
  ];
  return fields.some(
    (value) => typeof value === "string" && value.includes(keyword)
  );
}

function filterItemsByRegion(items) {
  const seongnamItems = items.filter((item) => includesKeyword(item, "성남"));
  if (seongnamItems.length > 0) {
    return seongnamItems;
  }

  const gyeonggiItems = items.filter((item) => includesKeyword(item, "경기"));
  if (gyeonggiItems.length > 0) {
    return gyeonggiItems;
  }

  return items;
}

function extractJsonObject(text) {
  const cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const startIndex = cleaned.indexOf("{");
    const endIndex = cleaned.lastIndexOf("}");
    if (startIndex === -1 || endIndex === -1 || endIndex <= startIndex) {
      throw new Error("Gemini 응답에서 유효한 JSON 객체를 찾을 수 없습니다.");
    }
    return JSON.parse(cleaned.slice(startIndex, endIndex + 1));
  }
}

function loadExistingData() {
  const raw = fs.readFileSync(DATA_FILE_PATH, "utf-8");
  const parsed = JSON.parse(raw);

  if (Array.isArray(parsed)) {
    return { isArrayFormat: true, root: parsed, items: parsed };
  }

  if (parsed && Array.isArray(parsed.items)) {
    return { isArrayFormat: false, root: parsed, items: parsed.items };
  }

  throw new Error("local-info.json 형식이 올바르지 않습니다.");
}

async function fetchPublicServices(apiKey) {
  const url = new URL(PUBLIC_DATA_ENDPOINT);
  url.searchParams.set("page", "1");
  url.searchParams.set("perPage", "20");
  url.searchParams.set("returnType", "JSON");
  url.searchParams.set("serviceKey", apiKey);

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(
      `공공데이터포털 API 요청 실패 (HTTP ${response.status})`
    );
  }

  const payload = await response.json();
  if (!payload || !Array.isArray(payload.data)) {
    throw new Error("공공데이터포털 API 응답에 data 배열이 없습니다.");
  }

  return payload.data;
}

async function processWithGemini(apiKey, rawItem, today) {
  const prompt = [
    "아래 공공데이터 1건을 분석해서 JSON 객체로 변환해줘. 형식:",
    "{id: 숫자, name: 서비스명, category: '행사' 또는 '혜택', startDate: 'YYYY-MM-DD', endDate: 'YYYY-MM-DD', location: 장소 또는 기관명, target: 지원대상, summary: 한줄요약, link: 상세URL}",
    "category는 내용을 보고 행사/축제면 '행사', 지원금/서비스면 '혜택'으로 판단해.",
    "startDate가 없으면 오늘 날짜, endDate가 없으면 '상시'로 넣어.",
    "반드시 JSON 객체만 출력해. 다른 텍스트 없이.",
    "",
    `오늘 날짜: ${today}`,
    "공공데이터:",
    JSON.stringify(rawItem, null, 2),
  ].join("\n");

  const url = `${GEMINI_ENDPOINT}?key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`Gemini API 요청 실패 (HTTP ${response.status})`);
  }

  const payload = await response.json();
  const text = payload?.candidates?.[0]?.content?.parts
    ?.map((part) => (typeof part.text === "string" ? part.text : ""))
    .join("\n")
    .trim();

  if (!text) {
    throw new Error("Gemini API 응답 텍스트가 비어 있습니다.");
  }

  const parsed = extractJsonObject(text);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Gemini API 응답이 JSON 객체가 아닙니다.");
  }

  if (!parsed.startDate) {
    parsed.startDate = today;
  }
  if (!parsed.endDate) {
    parsed.endDate = "상시";
  }

  return parsed;
}

async function main() {
  const publicDataApiKey = process.env.PUBLIC_DATA_API_KEY;
  const geminiApiKey = process.env.GEMINI_API_KEY;

  if (!publicDataApiKey) {
    throw new Error("환경변수 PUBLIC_DATA_API_KEY가 설정되어 있지 않습니다.");
  }
  if (!geminiApiKey) {
    throw new Error("환경변수 GEMINI_API_KEY가 설정되어 있지 않습니다.");
  }

  const existing = loadExistingData();
  const existingNames = new Set(
    existing.items
      .map((item) => (typeof item?.name === "string" ? item.name.trim() : ""))
      .filter(Boolean)
  );

  const fetchedItems = await fetchPublicServices(publicDataApiKey);
  const filteredItems = filterItemsByRegion(fetchedItems);

  const newItems = filteredItems.filter((item) => {
    const name =
      typeof item?.["서비스명"] === "string" ? item["서비스명"].trim() : "";
    return name.length > 0 && !existingNames.has(name);
  });

  if (newItems.length === 0) {
    console.log("새로운 데이터가 없습니다");
    return;
  }

  const today = getTodayDateString();
  const targetItem = newItems[0];
  const processedItem = await processWithGemini(geminiApiKey, targetItem, today);

  if (existing.isArrayFormat) {
    existing.root.push(processedItem);
  } else {
    existing.root.items.push(processedItem);
    existing.root.lastUpdated = today;
  }

  fs.writeFileSync(
    DATA_FILE_PATH,
    `${JSON.stringify(existing.root, null, 2)}\n`,
    "utf-8"
  );

  console.log(`새 항목 1건 추가 완료: ${processedItem.name || "(이름 없음)"}`);
}

main().catch((error) => {
  console.error(
    "공공데이터 수집 중 오류가 발생했습니다 (기존 파일 유지):",
    error instanceof Error ? error.message : error
  );
  process.exitCode = 1;
});
