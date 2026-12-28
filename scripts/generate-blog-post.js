const fs = require("node:fs");
const path = require("node:path");

const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
const DATA_FILE_PATH = path.join(
  process.cwd(),
  "public",
  "data",
  "local-info.json"
);
const POSTS_DIR = path.join(process.cwd(), "src", "content", "posts");

function getTodayDateString() {
  const now = new Date();
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  return kst.toISOString().slice(0, 10);
}

function loadLatestItem() {
  const raw = fs.readFileSync(DATA_FILE_PATH, "utf-8");
  const parsed = JSON.parse(raw);

  const items = Array.isArray(parsed)
    ? parsed
    : parsed && Array.isArray(parsed.items)
      ? parsed.items
      : null;

  if (!items || items.length === 0) {
    throw new Error("local-info.json에 등록된 항목이 없습니다.");
  }

  return items[items.length - 1];
}

function hasExistingPostForName(name) {
  if (!name || !fs.existsSync(POSTS_DIR)) {
    return false;
  }

  const trimmedName = name.trim();
  if (!trimmedName) {
    return false;
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((fileName) => fileName.endsWith(".md"));

  return files.some((fileName) => {
    const content = fs.readFileSync(path.join(POSTS_DIR, fileName), "utf-8");
    return content.includes(trimmedName);
  });
}

function parseGeminiPostResponse(rawText, today) {
  const stripped = rawText
    .replace(/^```(?:markdown|md)?\s*\r?\n/i, "")
    .replace(/\r?\n```\s*$/i, "")
    .trim();

  const lines = stripped.split(/\r?\n/);
  let filenameValue = "";
  const bodyLines = [];

  for (const line of lines) {
    const match = line.match(/^\s*FILENAME\s*:\s*(.+?)\s*$/i);
    if (match) {
      filenameValue = match[1].trim();
    } else {
      bodyLines.push(line);
    }
  }

  let content = bodyLines.join("\n").trim();
  const fmStart = content.indexOf("---");
  if (fmStart > 0) {
    content = content.slice(fmStart).trim();
  }

  if (!content.startsWith("---")) {
    throw new Error("Gemini 응답에 올바른 frontmatter 형식이 없습니다.");
  }

  const sanitizedBase = filenameValue
    .replace(/\.md$/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  let baseName;
  if (/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/.test(sanitizedBase)) {
    baseName = sanitizedBase;
  } else if (sanitizedBase) {
    const keywordOnly = sanitizedBase.replace(/^\d{4}-\d{2}-\d{2}-?/, "");
    baseName = keywordOnly ? `${today}-${keywordOnly}` : `${today}-local-info`;
  } else {
    baseName = `${today}-local-info`;
  }

  return {
    fileName: `${baseName}.md`,
    content: `${content}\n`,
  };
}

function resolveUniqueFilePath(fileName) {
  const baseName = fileName.replace(/\.md$/i, "");
  let candidate = path.join(POSTS_DIR, `${baseName}.md`);
  let counter = 2;

  while (fs.existsSync(candidate)) {
    candidate = path.join(POSTS_DIR, `${baseName}-${counter}.md`);
    counter += 1;
  }

  return candidate;
}

async function generatePostWithGemini(apiKey, item, today) {
  const prompt = [
    "아래 공공서비스 정보를 바탕으로 블로그 글을 작성해줘.",
    "",
    `정보: ${JSON.stringify(item, null, 2)}`,
    `오늘 날짜: ${today}`,
    "",
    "아래 형식으로 출력해줘. 반드시 이 형식만 출력하고 다른 텍스트는 없이:",
    "---",
    "title: (친근하고 흥미로운 제목)",
    "date: (오늘 날짜 YYYY-MM-DD)",
    "summary: (한 줄 요약)",
    "category: 정보",
    "tags: [태그1, 태그2, 태그3]",
    "---",
    "",
    "(본문: 800자 이상, 친근한 블로그 톤, 추천 이유 3가지 포함, 신청 방법 안내)",
    "",
    "마지막 줄에 FILENAME: YYYY-MM-DD-keyword 형식으로 파일명도 출력해줘. 키워드는 영문으로.",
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

  return parseGeminiPostResponse(text, today);
}

async function main() {
  const geminiApiKey = process.env.GEMINI_API_KEY;
  if (!geminiApiKey) {
    throw new Error("환경변수 GEMINI_API_KEY가 설정되어 있지 않습니다.");
  }

  const latestItem = loadLatestItem();
  const itemName =
    typeof latestItem?.name === "string" ? latestItem.name.trim() : "";

  if (hasExistingPostForName(itemName)) {
    console.log("이미 작성된 글입니다");
    return;
  }

  const today = getTodayDateString();
  const { fileName, content } = await generatePostWithGemini(
    geminiApiKey,
    latestItem,
    today
  );

  if (!fs.existsSync(POSTS_DIR)) {
    fs.mkdirSync(POSTS_DIR, { recursive: true });
  }

  const targetPath = resolveUniqueFilePath(fileName);
  fs.writeFileSync(targetPath, content, "utf-8");

  console.log(`블로그 글 생성 완료: ${path.basename(targetPath)}`);
}

main().catch((error) => {
  console.error(
    "블로그 글 생성 중 오류가 발생했습니다 (기존 파일 유지):",
    error instanceof Error ? error.message : error
  );
  process.exitCode = 1;
});
