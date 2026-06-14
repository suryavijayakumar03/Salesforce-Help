const fs = require("fs");
const path = require("path");

const root = process.cwd();
const input = path.resolve(root, process.argv[2] || "AI-for-Revenue-Operations-Complete-Playbook.md");
const output = path.resolve(root, process.argv[3] || "AI-for-Revenue-Operations-Complete-Playbook.print.html");

const md = fs.readFileSync(input, "utf8").replace(/\r\n/g, "\n");
const editionLabel = /Global-Premium/i.test(input)
  ? "Global Premium Edition"
  : /Commercial/i.test(input)
    ? "Commercial Edition"
    : "Professional Edition";

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(value) {
  let out = escapeHtml(value);
  out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  return out;
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseTable(lines, start) {
  const header = lines[start];
  const divider = lines[start + 1] || "";
  if (!header.includes("|") || !/^\s*\|?\s*:?-{3,}/.test(divider)) return null;

  const rows = [];
  let i = start;
  while (i < lines.length && lines[i].includes("|") && lines[i].trim() !== "") {
    rows.push(lines[i]);
    i++;
  }

  function cells(row) {
    let trimmed = row.trim();
    if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
    if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
    return trimmed.split("|").map((cell) => inline(cell.trim()));
  }

  const headCells = cells(rows[0]);
  const bodyRows = rows.slice(2).map(cells);
  const wideClass = headCells.length > 5 ? " wide-table" : "";
  const html = [
    `<div class="table-wrap${wideClass}"><table>`,
    "<thead><tr>",
    ...headCells.map((cell) => `<th>${cell}</th>`),
    "</tr></thead><tbody>",
    ...bodyRows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`),
    "</tbody></table></div>",
  ].join("");

  return { html, next: i };
}

function convert(markdown) {
  const lines = markdown.split("\n");
  const chunks = [];
  const toc = [];
  let i = 0;
  let inCode = false;
  let codeLines = [];
  let paragraph = [];
  let list = null;

  function flushParagraph() {
    if (!paragraph.length) return;
    chunks.push(`<p>${inline(paragraph.join(" "))}</p>`);
    paragraph = [];
  }

  function flushList() {
    if (!list) return;
    chunks.push(`<${list.type}>${list.items.join("")}</${list.type}>`);
    list = null;
  }

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      if (inCode) {
        chunks.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        codeLines = [];
        inCode = false;
      } else {
        flushParagraph();
        flushList();
        inCode = true;
      }
      i++;
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      i++;
      continue;
    }

    const table = parseTable(lines, i);
    if (table) {
      flushParagraph();
      flushList();
      chunks.push(table.html);
      i = table.next;
      continue;
    }

    if (/^\s*---+\s*$/.test(line)) {
      flushParagraph();
      flushList();
      chunks.push("<hr>");
      i++;
      continue;
    }

    const heading = /^(#{1,6})\s+(.+)$/.exec(line);
    if (heading) {
      flushParagraph();
      flushList();
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = slugify(text);
      if (level <= 2) toc.push({ level, text, id });
      const klass = level === 1 && /^Part /.test(text) ? ' class="part-title"' : "";
      chunks.push(`<h${level}${klass} id="${id}">${inline(text)}</h${level}>`);
      i++;
      continue;
    }

    const bullet = /^\s*[-*]\s+(.+)$/.exec(line);
    const checked = /^\s*-\s+\[( |x|X)\]\s+(.+)$/.exec(line);
    const numbered = /^\s*\d+\.\s+(.+)$/.exec(line);
    if (checked || bullet || numbered) {
      flushParagraph();
      const type = numbered ? "ol" : "ul";
      if (!list || list.type !== type) flushList();
      if (!list) list = { type, items: [] };
      const text = checked ? `${checked[1].trim() ? "☑" : "☐"} ${checked[2]}` : (bullet ? bullet[1] : numbered[1]);
      list.items.push(`<li>${inline(text)}</li>`);
      i++;
      continue;
    }

    if (line.trim() === "") {
      flushParagraph();
      flushList();
      i++;
      continue;
    }

    paragraph.push(line.trim());
    i++;
  }

  flushParagraph();
  flushList();

  const tocHtml = toc
    .filter((item) => item.text !== "AI for Revenue Operations")
    .map((item) => `<a class="toc-level-${item.level}" href="#${item.id}">${inline(item.text)}</a>`)
    .join("");

  return { body: chunks.join("\n"), tocHtml };
}

const { body, tocHtml } = convert(md);

const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>AI for Revenue Operations - ${editionLabel}</title>
  <style>
    @page { size: Letter; margin: 0.62in 0.55in 0.72in; }
    * { box-sizing: border-box; }
    html { color: #1f2937; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif; font-size: 10.7pt; line-height: 1.5; }
    body { margin: 0; background: #fff; }
    h1, h2, h3, h4 { color: #14213d; font-weight: 800; letter-spacing: 0; line-height: 1.15; margin: 1.2em 0 0.45em; page-break-after: avoid; }
    h1 { font-size: 28pt; border-bottom: 4px solid #2f80ed; padding-bottom: 10px; margin-top: 0.2in; page-break-before: always; }
    h1:first-of-type { page-break-before: avoid; }
    h2 { font-size: 18pt; border-bottom: 1px solid #d9dee8; padding-bottom: 6px; }
    h3 { font-size: 12.8pt; color: #2b2d42; text-transform: uppercase; letter-spacing: 0.04em; margin-top: 1.05em; }
    h4 { font-size: 11pt; }
    p { margin: 0 0 0.68em; }
    ul, ol { margin: 0 0 0.85em 1.15em; padding-left: 0.6em; }
    li { margin: 0.18em 0; }
    strong { color: #14213d; }
    code { font-family: "SFMono-Regular", Menlo, Consolas, monospace; font-size: 8.3pt; background: #f4f6f8; color: #14213d; padding: 1px 4px; border-radius: 3px; }
    pre { white-space: pre-wrap; font-family: "SFMono-Regular", Menlo, Consolas, monospace; font-size: 7.7pt; line-height: 1.28; background: #f8f9fa; color: #14213d; border: 1px solid #d9dee8; border-left: 4px solid #2f80ed; border-radius: 7px; padding: 12px; margin: 0.9em 0 1.05em; page-break-inside: avoid; }
    pre code { background: transparent; padding: 0; border-radius: 0; font-size: inherit; }
    hr { border: 0; height: 1px; background: #d9dee8; margin: 1.35em 0; }
    .part-title { background: #14213d; color: white; border: 0; border-radius: 8px; padding: 0.48in 0.34in; margin-top: 0.1in; }
    .table-wrap { margin: 0.85em 0 1em; page-break-inside: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 7.5pt; line-height: 1.25; }
    th { background: #14213d; color: white; font-weight: 800; text-align: left; }
    th, td { border: 1px solid #d9dee8; padding: 5px 6px; vertical-align: top; }
    tr:nth-child(even) td { background: #f8f9fa; }
    .wide-table table { font-size: 6.2pt; line-height: 1.18; }
    .wide-table th, .wide-table td { padding: 4px; }
    .cover { min-height: 9.1in; background: linear-gradient(135deg, #14213d 0%, #21345f 56%, #2f80ed 100%); color: white; padding: 0.65in; display: flex; flex-direction: column; justify-content: space-between; page-break-after: always; }
    .cover .eyebrow { text-transform: uppercase; letter-spacing: 0.14em; font-size: 10pt; opacity: 0.86; font-weight: 700; }
    .cover h1 { color: white; border: 0; font-size: 46pt; line-height: 0.98; margin: 0.3in 0 0.18in; padding: 0; page-break-before: avoid; }
    .cover h2 { color: white; border: 0; font-size: 20pt; line-height: 1.25; padding: 0; max-width: 6.6in; font-weight: 650; }
    .cover .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-top: 0.35in; }
    .cover .tile { border: 1px solid rgba(255,255,255,0.26); border-radius: 8px; padding: 14px; background: rgba(255,255,255,0.08); }
    .cover .tile strong { color: white; display: block; margin-bottom: 4px; }
    .toc { page-break-after: always; }
    .toc h1 { page-break-before: avoid; }
    .toc a { display: block; color: #14213d; text-decoration: none; border-bottom: 1px solid #edf0f5; padding: 6px 0; }
    .toc-level-1 { font-weight: 800; margin-top: 8px; }
    .toc-level-2 { padding-left: 18px !important; font-size: 9.6pt; }
    blockquote { margin: 1em 0; padding: 0.2em 1em; border-left: 4px solid #2f80ed; background: #f8f9fa; }
    @media print {
      a { color: inherit; }
      h2, h3, pre, table { page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <section class="cover">
    <div>
      <div class="eyebrow">Premium Revenue Operations Playbook | ${editionLabel}</div>
      <h1>AI for Revenue Operations</h1>
      <h2>The Complete Salesforce, Certinia PSA & Gainsight Playbook</h2>
    </div>
    <div class="meta">
      <div class="tile"><strong>Built For</strong>RevOps, Salesforce Admins, Certinia PSA Admins, Gainsight Admins, CS Ops, Business Systems, and SaaS leaders.</div>
      <div class="tile"><strong>Inside</strong>Frameworks, dashboards, KPIs, SOPs, AI prompts, automation blueprints, Notion systems, and launch assets.</div>
      <div class="tile"><strong>Operating Model</strong>Salesforce + Certinia PSA + Gainsight + AI + Automation + Executive Governance.</div>
      <div class="tile"><strong>Commercial Format</strong>Designed as a polished digital product for online sale and professional implementation.</div>
    </div>
  </section>
  <section class="toc">
    <h1>Table of Contents</h1>
    ${tocHtml}
  </section>
  <main>
    ${body}
  </main>
</body>
</html>`;

fs.writeFileSync(output, html);
console.log(output);
