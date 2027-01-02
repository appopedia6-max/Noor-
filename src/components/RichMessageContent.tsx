import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function detectUrduScript(text: string): boolean {
  const arabicChars = (text.match(/[\u0600-\u06FF]/g) || []).length;
  const latinChars = (text.match(/[A-Za-z]/g) || []).length;
  return arabicChars > latinChars && arabicChars > 20;
}

const CodeBlock: React.FC<{ language: string; code: string }> = ({ language, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard
      ?.writeText(code)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      })
      .catch(() => {});
  };

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-[#DCE4DE] bg-[#131C18] text-[#E6ECE9] dark:border-[#263630] dark:bg-[#0B110F]">
      <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2 text-[11px] font-medium text-[#9DB0A8]">
        <span>{language || 'text'}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[#CFE0D9] hover:bg-white/10 cursor-pointer"
        >
          {copied ? <Check className="h-3 w-3 text-[#6CC0B1]" /> : <Copy className="h-3 w-3" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3 font-mono text-[12.5px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
};

interface RichMessageContentProps {
  content: string;
}

/**
 * Pure, distraction-free ChatGPT-style Markdown renderer.
 * Strips any legacy [[IMAGE:...]] markers so the chat stays clean with zero repeated images.
 * Supports headings, bold/italic, inline code, fenced code blocks, tables, lists, blockquotes, and RTL Urdu.
 */
export const RichMessageContent: React.FC<RichMessageContentProps> = ({ content }) => {
  // Strip any legacy [[IMAGE:...]] markers completely (including incomplete trailing ones while streaming)
  const sanitized = content
    .replace(/`?\[\[IMAGE:[^\]]*\]\]`?/gi, '')
    .replace(/`?\[\[IMAGE:[^\n]*$/gim, '');

  const isUrdu = detectUrduScript(sanitized);
  const rawLines = sanitized.split('\n');

  const renderInline = (text: string, keyPrefix: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={`${keyPrefix}-${idx}`} className="font-semibold text-[#131D19] dark:text-[#F4F8F6]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={`${keyPrefix}-${idx}`}
            className="rounded bg-[#ECF1EE] px-1.5 py-0.5 font-mono text-[12.5px] text-[#1D6A5F] dark:bg-[#1B2823] dark:text-[#78C9BA]"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return (
          <em key={`${keyPrefix}-${idx}`} className="italic text-[#273731] dark:text-[#D5E1DC]">
            {part.slice(1, -1)}
          </em>
        );
      }
      return <React.Fragment key={`${keyPrefix}-${idx}`}>{part}</React.Fragment>;
    });
  };

  const parseTableRow = (line: string): string[] =>
    line
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((cell) => cell.trim());

  const isTableDivider = (line: string): boolean => {
    const cells = parseTableRow(line);
    return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
  };

  const elements: React.ReactNode[] = [];

  for (let i = 0; i < rawLines.length; i++) {
    const rawLine = rawLines[i];
    const line = rawLine.trim();

    // Fenced code blocks
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const codeLines: string[] = [];
      let j = i + 1;
      while (j < rawLines.length && !rawLines[j].trim().startsWith('```')) {
        codeLines.push(rawLines[j]);
        j++;
      }
      elements.push(<CodeBlock key={`code-${i}`} language={lang} code={codeLines.join('\n')} />);
      i = j;
      continue;
    }

    // Markdown tables
    if (
      line.includes('|') &&
      i + 1 < rawLines.length &&
      rawLines[i + 1].trim().includes('|') &&
      isTableDivider(rawLines[i + 1])
    ) {
      const headers = parseTableRow(line);
      const bodyRows: string[][] = [];
      let j = i + 2;
      while (j < rawLines.length) {
        const nextLine = rawLines[j].trim();
        if (!nextLine || !nextLine.includes('|')) break;
        bodyRows.push(parseTableRow(nextLine));
        j++;
      }
      elements.push(
        <div
          key={`tbl-${i}`}
          className="my-4 overflow-x-auto rounded-xl border border-[#DCE4DE] bg-[#FFFFFF] dark:border-[#24322D] dark:bg-[#121A17]"
        >
          <table className="w-full min-w-[420px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E3E9E5] bg-[#F4F6F3] dark:border-[#23322C] dark:bg-[#18221E]">
                {headers.map((h, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-3.5 py-2.5 font-semibold text-[#182520] dark:text-[#EAF0EC]"
                  >
                    {renderInline(h, `th-${i}-${hIdx}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bodyRows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="border-b border-[#EDF1EE] last:border-b-0 dark:border-[#1E2B26]"
                >
                  {headers.map((_, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-3.5 py-2.5 align-top text-[#2A3933] dark:text-[#D3DDD9]"
                    >
                      {renderInline(row[cIdx] ?? '', `td-${i}-${rIdx}-${cIdx}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      i = j - 1;
      continue;
    }

    if (!line) {
      elements.push(<div key={`sp-${i}`} className="h-1" />);
      continue;
    }

    if (line === '---' || line === '***') {
      elements.push(<hr key={`hr-${i}`} className="my-5 border-[#E2E7E3] dark:border-[#22302B]" />);
      continue;
    }

    if (line.startsWith('# ')) {
      elements.push(
        <h2
          key={`h1-${i}`}
          className="mt-6 mb-2 font-display text-2xl font-semibold tracking-tight text-[#14201B] text-balance sm:text-[1.7rem] dark:text-[#F0F5F2]"
        >
          {renderInline(line.slice(2), `h1-${i}`)}
        </h2>
      );
      continue;
    }

    if (line.startsWith('## ')) {
      elements.push(
        <h3
          key={`h2-${i}`}
          className="mt-6 mb-1.5 font-display text-xl font-semibold text-[#17231E] text-balance dark:text-[#ECF2EE]"
        >
          {renderInline(line.slice(3), `h2-${i}`)}
        </h3>
      );
      continue;
    }

    if (line.startsWith('### ')) {
      elements.push(
        <h4
          key={`h3-${i}`}
          className="mt-4 mb-1 text-[15.5px] font-semibold text-[#1D6A5F] dark:text-[#74C5B6]"
        >
          {renderInline(line.slice(4), `h3-${i}`)}
        </h4>
      );
      continue;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      elements.push(
        <div key={`ul-${i}`} className="flex items-start gap-2.5 pl-1">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D6A5F]/75 dark:bg-[#65BBA9]/80" />
          <p className="min-w-0 flex-1">{renderInline(line.slice(2), `ul-${i}`)}</p>
        </div>
      );
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const match = line.match(/^(\d+\.)\s+(.*)$/);
      if (match) {
        elements.push(
          <div key={`ol-${i}`} className="flex items-start gap-2.5 pl-1">
            <span className="shrink-0 font-semibold text-[#1D6A5F] tabular-nums dark:text-[#65BBA9]">
              {match[1]}
            </span>
            <p className="min-w-0 flex-1">{renderInline(match[2], `ol-${i}`)}</p>
          </div>
        );
        continue;
      }
    }

    if (line.startsWith('> ')) {
      elements.push(
        <blockquote
          key={`bq-${i}`}
          className="my-4 rounded-xl border border-[#E5DEC9] bg-[#FAF6EC] px-5 py-3.5 font-serif text-[16px] italic leading-relaxed text-[#43361C] dark:border-[#3A3220] dark:bg-[#1E1A12] dark:text-[#E7DAC0]"
        >
          {renderInline(line.slice(2), `bq-${i}`)}
        </blockquote>
      );
      continue;
    }

    elements.push(<p key={`p-${i}`}>{renderInline(line, `p-${i}`)}</p>);
  }

  return (
    <div
      dir={isUrdu ? 'rtl' : 'ltr'}
      className={`space-y-3 break-words text-[#23312B] dark:text-[#D9E2DE] ${
        isUrdu ? 'font-urdu text-[17px] leading-[2.15]' : 'text-[15.5px] leading-[1.82]'
      }`}
    >
      {elements}
    </div>
  );
};
