import type { ReactNode } from "react";

function inline(text: string): ReactNode[] {
  const pattern = /(!?\[[^\]]*\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const value = match[0];
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));
    if (value.startsWith("![")) {
      const [, alt, src] = value.match(/^!\[([^\]]*)\]\(([^)]+)\)$/)!;
      nodes.push(<img key={index} src={src} alt={alt} loading="lazy" className="my-6 h-auto max-w-full rounded-xl" />);
    } else if (value.startsWith("[")) {
      const [, label, href] = value.match(/^\[([^\]]+)\]\(([^)]+)\)$/)!;
      nodes.push(<a key={index} href={href} className="text-[#344f79] underline underline-offset-2" target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>{label}</a>);
    } else if (value.startsWith("**")) nodes.push(<strong key={index}>{value.slice(2, -2)}</strong>);
    else if (value.startsWith("*")) nodes.push(<em key={index}>{value.slice(1, -1)}</em>);
    else nodes.push(<code key={index} className="rounded bg-[#eeefed] px-1.5 py-0.5 font-mono text-[0.9em]">{value.slice(1, -1)}</code>);
    last = index + value.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export default function ArticleMarkdown({ source }: { source: string }) {
  const lines = source.replace(/\r/g, "").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    if (line === "---") { blocks.push(<hr key={i} className="my-8 border-[#e4e4e1]" />); i++; continue; }
    if (line.startsWith("```")) {
      const code: string[] = []; i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) code.push(lines[i++]);
      i++;
      blocks.push(<pre key={i} className="my-6 overflow-x-auto rounded-xl bg-[#24272d] p-4 text-[14px] leading-6 text-white"><code>{code.join("\n")}</code></pre>);
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length; const text = inline(heading[2]);
      const cls = level <= 2 ? "mb-5 mt-14 text-[24px] font-medium leading-8" : "mb-3 mt-8 text-[19px] font-medium leading-7";
      blocks.push(level === 2 ? <h2 key={i} className={cls}>{text}</h2> : <h3 key={i} className={cls}>{text}</h3>); i++; continue;
    }
    if (line.startsWith("> ")) { blocks.push(<blockquote key={i} className="my-5 border-l-2 border-[#c8c9c5] pl-4 text-[#5f6775]">{inline(line.slice(2))}</blockquote>); i++; continue; }
    if (/^\|.*\|$/.test(line) && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
      const cells = (s: string) => s.trim().replace(/^\||\|$/g, "").split("|").map(v => v.trim());
      const headers = cells(line); i += 2; const rows: string[][] = [];
      while (i < lines.length && /^\|.*\|$/.test(lines[i].trim())) rows.push(cells(lines[i++]));
      blocks.push(<div key={i} className="my-6 overflow-x-auto"><table className="w-full border-collapse text-left text-[14px]"><thead><tr>{headers.map((cell, n) => <th key={n} className="border-b border-[#d9d9d5] p-2 font-semibold">{inline(cell)}</th>)}</tr></thead><tbody>{rows.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c} className="border-b border-[#e7e7e4] p-2 align-top">{inline(cell)}</td>)}</tr>)}</tbody></table></div>); continue;
    }
    const ordered = line.match(/^\d+\.\s+/); const bullet = /^[-*+]\s+/.test(line);
    if (ordered || bullet) {
      const items: string[] = []; const isOrdered = !!ordered;
      while (i < lines.length && (isOrdered ? /^\d+\.\s+/.test(lines[i].trim()) : /^[-*+]\s+/.test(lines[i].trim()))) items.push(lines[i++].trim().replace(isOrdered ? /^\d+\.\s+/ : /^[-*+]\s+/, ""));
      const List = isOrdered ? "ol" : "ul";
      blocks.push(<List key={i} className={`my-5 space-y-2 pl-6 ${isOrdered ? "list-decimal" : "list-disc"}`}>{items.map((item, n) => <li key={n}>{inline(item)}</li>)}</List>); continue;
    }
    const paragraph = [line]; i++;
    while (i < lines.length && lines[i].trim() && !/^(#{1,6}\s|---$|```|> |[-*+]\s|\d+\.\s)/.test(lines[i].trim())) paragraph.push(lines[i++].trim());
    blocks.push(<p key={i} className="my-5">{inline(paragraph.join(" "))}</p>);
  }
  return <div className="article-content">{blocks}</div>;
}
