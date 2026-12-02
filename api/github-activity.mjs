const calendarUrl = "https://github.com/users/kenechukwuosele/contributions";
const windowDays = 182;

export default async function handler(_request, response) {
  try {
    const result = await fetch(calendarUrl, {
      headers: { Accept: "text/html" },
      signal: AbortSignal.timeout(7000)
    });
    if (!result.ok) throw new Error("GitHub calendar unavailable");
    const html = await result.text();
    const days = new Map();

    for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
      const date = tag.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
      const level = tag.match(/\bdata-level="([0-4])"/)?.[1];
      if (date && level !== undefined) days.set(date, level);
    }

    const recent = [...days.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(-windowDays);
    if (recent.length !== windowDays) throw new Error("Incomplete GitHub calendar");

    response.setHeader("Cache-Control", "no-cache");
    response.setHeader("Vercel-CDN-Cache-Control", "max-age=3600, stale-while-revalidate=300");
    response.status(200).json({
      levels: recent.map(([, level]) => level).join(""),
      from: recent[0][0],
      to: recent.at(-1)[0]
    });
  } catch {
    response.setHeader("Cache-Control", "no-store");
    response.status(503).json({ error: "GitHub activity is temporarily unavailable." });
  }
}
